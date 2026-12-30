import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.NODE_ENV === 'production' ? false : ['http://localhost:3000'],
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);

// Database connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Schemas
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const projectSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  description: String,
  type: { type: String, enum: ['url', 'repo', 'api'], required: true },
  target: { type: String, required: true }, // URL, repo URL, or OpenAPI spec URL
  requirements: String, // Plain English requirements
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const testPlanSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  tests: [{
    id: String,
    title: String,
    description: String,
    type: { type: String, enum: ['unit', 'api', 'e2e'] },
    priority: { type: String, enum: ['critical', 'high', 'medium', 'low'] },
    category: { type: String, enum: ['positive', 'negative', 'edge', 'boundary'] },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }
  }],
  status: { type: String, enum: ['draft', 'review', 'approved'], default: 'draft' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const testCaseSchema = new mongoose.Schema({
  testPlanId: { type: mongoose.Schema.Types.ObjectId, ref: 'TestPlan', required: true },
  testId: String, // References tests[].id in TestPlan
  code: String,
  language: String,
  filePath: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const runSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  testPlanId: { type: mongoose.Schema.Types.ObjectId, ref: 'TestPlan', required: true },
  status: { type: String, enum: ['queued', 'running', 'completed', 'failed'], default: 'queued' },
  selectedTests: [String], // Test IDs to run, or empty for all
  startedAt: Date,
  completedAt: Date,
  summary: {
    total: { type: Number, default: 0 },
    passed: { type: Number, default: 0 },
    failed: { type: Number, default: 0 },
    skipped: { type: Number, default: 0 }
  },
  createdAt: { type: Date, default: Date.now }
});

const resultSchema = new mongoose.Schema({
  runId: { type: mongoose.Schema.Types.ObjectId, ref: 'Run', required: true },
  testId: String,
  status: { type: String, enum: ['passed', 'failed', 'skipped'] },
  duration: Number,
  error: String,
  logs: [String],
  artifacts: {
    screenshot: String,
    video: String,
    trace: String
  },
  analysis: {
    category: { type: String, enum: ['app_bug', 'test_bug', 'flaky', 'environment'] },
    confidence: Number,
    reasoning: String,
    suggestedFix: String
  },
  createdAt: { type: Date, default: Date.now }
});

const bugSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  resultId: { type: mongoose.Schema.Types.ObjectId, ref: 'Result' },
  title: String,
  description: String,
  severity: { type: String, enum: ['critical', 'high', 'medium', 'low'] },
  stepsToReproduce: [String],
  expectedBehavior: String,
  actualBehavior: String,
  evidence: {
    screenshot: String,
    video: String,
    logs: [String]
  },
  status: { type: String, enum: ['open', 'investigating', 'fixed', 'wontfix'], default: 'open' },
  githubIssueUrl: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Project = mongoose.model('Project', projectSchema);
const TestPlan = mongoose.model('TestPlan', testPlanSchema);
const TestCase = mongoose.model('TestCase', testCaseSchema);
const Run = mongoose.model('Run', runSchema);
const Result = mongoose.model('Result', resultSchema);
const Bug = mongoose.model('Bug', bugSchema);

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Auth
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashedPassword, name });
    await user.save();

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Projects
app.get('/api/projects', authenticateToken, async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user.id });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/projects', authenticateToken, async (req, res) => {
  try {
    const { name, description, type, target, requirements } = req.body;

    if (!name || !type || !target) {
      return res.status(400).json({ error: 'Name, type, and target are required' });
    }

    if (!['url', 'repo', 'api'].includes(type)) {
      return res.status(400).json({ error: 'Type must be url, repo, or api' });
    }

    const project = new Project({
      userId: req.user.id,
      name,
      description,
      type,
      target,
      requirements
    });

    await project.save();
    res.status(201).json(project);
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.put('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const { name, description, requirements } = req.body;
    
    const project = await Project.findOne({ _id: req.params.id, userId: req.user.id });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (name) project.name = name;
    if (description !== undefined) project.description = description;
    if (requirements !== undefined) project.requirements = requirements;
    project.updatedAt = new Date();

    await project.save();
    res.json(project);
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.delete('/api/projects/:id', authenticateToken, async (req, res) => {
  try {
    const project = await Project.findOne({ _id: req.params.id, userId: req.user.id });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Delete related data
    const testPlans = await TestPlan.find({ projectId: project._id });
    const testPlanIds = testPlans.map(tp => tp._id);
    
    await TestCase.deleteMany({ testPlanId: { $in: testPlanIds } });
    await TestPlan.deleteMany({ projectId: project._id });
    
    const runs = await Run.find({ projectId: project._id });
    const runIds = runs.map(r => r._id);
    
    await Result.deleteMany({ runId: { $in: runIds } });
    await Run.deleteMany({ projectId: project._id });
    await Bug.deleteMany({ projectId: project._id });
    
    await Project.deleteOne({ _id: project._id });

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Socket.IO connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Export for testing and other modules
export { app, io, User, Project, TestPlan, TestCase, Run, Result, Bug };

// Start server
const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
