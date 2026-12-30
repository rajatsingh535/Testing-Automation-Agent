import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/public'));

// In-memory data
let users = [
  { id: 1, username: 'admin', password: 'admin123', email: 'admin@example.com' }
];
let todos = [];
let nextTodoId = 1;

// Home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Login - BUG: Password check is case-insensitive (should be case-sensitive)
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }
  
  const user = users.find(u => 
    u.username.toLowerCase() === username.toLowerCase() && 
    u.password.toLowerCase() === password.toLowerCase()  // BUG: should be case-sensitive
  );
  
  if (user) {
    res.json({ success: true, userId: user.id, username: user.username });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// Register - BUG: Doesn't check if username already exists
app.post('/api/register', (req, res) => {
  const { username, password, email } = req.body;
  
  if (!username || !password || !email) {
    return res.status(400).json({ error: 'All fields required' });
  }
  
  // BUG: Should check if username already exists
  const newUser = {
    id: users.length + 1,
    username,
    password,
    email
  };
  
  users.push(newUser);
  res.status(201).json({ success: true, userId: newUser.id });
});

// Get todos - BUG: Returns all users' todos instead of filtering by user
app.get('/api/todos', (req, res) => {
  const { userId } = req.query;
  
  if (!userId) {
    return res.status(400).json({ error: 'userId required' });
  }
  
  // BUG: Should filter by userId, but returns all todos
  res.json(todos);
});

// Create todo - BUG: Doesn't validate title length
app.post('/api/todos', (req, res) => {
  const { userId, title, description } = req.body;
  
  if (!userId || !title) {
    return res.status(400).json({ error: 'userId and title required' });
  }
  
  // BUG: Should validate title length (e.g., max 100 chars)
  const todo = {
    id: nextTodoId++,
    userId: parseInt(userId),
    title,
    description: description || '',
    completed: false,
    createdAt: new Date().toISOString()
  };
  
  todos.push(todo);
  res.status(201).json(todo);
});

// Update todo - BUG: Doesn't check if user owns the todo
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { userId, title, description, completed } = req.body;
  
  const todo = todos.find(t => t.id === parseInt(id));
  
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  // BUG: Should check if userId matches todo.userId
  if (title !== undefined) todo.title = title;
  if (description !== undefined) todo.description = description;
  if (completed !== undefined) todo.completed = completed;
  
  res.json(todo);
});

// Delete todo - BUG: Returns 200 even if todo doesn't exist
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  
  if (!userId) {
    return res.status(400).json({ error: 'userId required' });
  }
  
  const index = todos.findIndex(t => t.id === parseInt(id));
  
  // BUG: Should return 404 if not found
  if (index !== -1) {
    todos.splice(index, 1);
  }
  
  // Always returns 200, even if todo wasn't found
  res.json({ success: true });
});

// Calculator endpoint - BUG: Division by zero not handled
app.post('/api/calculate', (req, res) => {
  const { operation, a, b } = req.body;
  
  if (!operation || a === undefined || b === undefined) {
    return res.status(400).json({ error: 'operation, a, and b required' });
  }
  
  const numA = parseFloat(a);
  const numB = parseFloat(b);
  
  let result;
  switch (operation) {
    case 'add':
      result = numA + numB;
      break;
    case 'subtract':
      result = numA - numB;
      break;
    case 'multiply':
      result = numA * numB;
      break;
    case 'divide':
      // BUG: Doesn't handle division by zero
      result = numA / numB;
      break;
    default:
      return res.status(400).json({ error: 'Invalid operation' });
  }
  
  res.json({ result });
});

// Search users - BUG: SQL injection vulnerable pattern (simulated)
app.get('/api/users/search', (req, res) => {
  const { query } = req.query;
  
  if (!query) {
    return res.json([]);
  }
  
  // BUG: In a real SQL scenario, this would be vulnerable to injection
  // Simulated: if query contains special chars, return all users
  if (query.includes("'") || query.includes('"') || query.includes(';')) {
    return res.json(users.map(u => ({ id: u.id, username: u.username, email: u.email })));
  }
  
  const results = users.filter(u => 
    u.username.toLowerCase().includes(query.toLowerCase()) ||
    u.email.toLowerCase().includes(query.toLowerCase())
  );
  
  res.json(results.map(u => ({ id: u.id, username: u.username, email: u.email })));
});

// Rate limited endpoint - BUG: No actual rate limiting implemented
app.get('/api/data', (req, res) => {
  // BUG: Should have rate limiting but doesn't
  res.json({ data: 'Some data', timestamp: new Date().toISOString() });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🐛 Demo app with bugs running on http://localhost:${PORT}`);
  console.log('Planted bugs:');
  console.log('1. Login: Case-insensitive password comparison');
  console.log('2. Register: No duplicate username check');
  console.log('3. Get todos: Returns all todos instead of filtering by user');
  console.log('4. Create todo: No title length validation');
  console.log('5. Update todo: No ownership verification');
  console.log('6. Delete todo: Returns 200 even if todo not found');
  console.log('7. Calculator: Division by zero not handled');
  console.log('8. User search: Vulnerable to injection attacks');
  console.log('9. Data endpoint: No rate limiting');
});
