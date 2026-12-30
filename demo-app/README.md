# Demo Todo App (With Planted Bugs)

A simple todo app with intentionally planted bugs for testing the Testing Automation Agent.

## Running the Demo App

```bash
cd demo-app
npm install
npm start
```

The app will be available at http://localhost:4000

## Default Credentials

- Username: `admin`
- Password: `admin123`

## Planted Bugs

This app contains the following intentional bugs for testing:

1. **Login - Case Insensitive Password**: Password comparison is case-insensitive (should be case-sensitive)
   - Try: username=`admin`, password=`ADMIN123` - this will work but shouldn't

2. **Register - No Duplicate Check**: Doesn't check if username already exists
   - Create multiple accounts with the same username

3. **Get Todos - No User Filter**: Returns all users' todos instead of filtering by userId
   - Create todos as different users and see all of them

4. **Create Todo - No Length Validation**: No validation on title length
   - Create a todo with a very long title (e.g., 1000+ characters)

5. **Update Todo - No Ownership Check**: Any user can update any todo
   - User A can update User B's todos

6. **Delete Todo - Wrong Status Code**: Returns 200 even when todo doesn't exist
   - Try deleting a non-existent todo ID

7. **Calculator - Division by Zero**: Doesn't handle division by zero
   - POST /api/calculate with operation=divide, a=10, b=0

8. **User Search - Injection Vulnerable**: Simulated SQL injection vulnerability
   - GET /api/users/search?query=' OR '1'='1

9. **Data Endpoint - No Rate Limiting**: No rate limiting implemented
   - Repeatedly call GET /api/data

## API Endpoints

- POST /api/login - Login
- POST /api/register - Register
- GET /api/todos?userId=X - Get todos
- POST /api/todos - Create todo
- PUT /api/todos/:id - Update todo
- DELETE /api/todos/:id - Delete todo
- POST /api/calculate - Calculator
- GET /api/users/search?query=X - Search users
- GET /api/data - Get data (should be rate limited)
