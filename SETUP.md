# School Management System - Setup Guide

## Quick Start

### Step 1: Install Dependencies

**Backend Dependencies:**
```bash
npm install
```

**Frontend Dependencies:**
```bash
cd client
npm install
cd ..
```

### Step 2: Configure Environment

Create or update the `.env` file in the root directory:

```env
PORT=5000
DATABASE=school.db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### Step 3: Start the Application

**Option A: Run Both in Separate Terminals**

Terminal 1 (Backend):
```bash
npm start
```

Terminal 2 (Frontend):
```bash
cd client
npm start
```

**Option B: Use npm concurrently (requires setup)**

Add to package.json:
```json
"dev": "concurrently \"npm start\" \"cd client && npm start\""
```

Then run:
```bash
npm install --save-dev concurrently
npm run dev
```

### Step 4: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Testing the Application

### Test Login Credentials

1. **Register a new account:**
   - Go to http://localhost:3000/register
   - Fill in the form with:
     - Full Name: Any name
     - Email: test@example.com
     - Password: password123
     - Role: admin/teacher/student
   - Click Register

2. **Login:**
   - Go to http://localhost:3000/login
   - Use the credentials from registration

### Permissions by Role

- **Admin:** Full access to all features
- **Teacher:** Can view students, record grades, manage attendance
- **Student:** Can view own information and grades

## Project Structure

```
.
├── server.js                          # Express server entry point
├── package.json                       # Backend dependencies
├── .env                              # Environment variables
├── .gitignore                        # Git ignore rules
├── README.md                         # Main documentation
├── SETUP.md                          # This file
│
├── server/
│   ├── database.js                   # SQLite setup & helpers
│   ├── middleware/
│   │   └── auth.js                   # JWT authentication
│   └── routes/
│       ├── auth.js                   # /api/auth endpoints
│       ├── students.js               # /api/students endpoints
│       ├── teachers.js               # /api/teachers endpoints
│       ├── courses.js                # /api/courses endpoints
│       ├── grades.js                 # /api/grades endpoints
│       └── attendance.js             # /api/attendance endpoints
│
└── client/
    ├── package.json                  # Frontend dependencies
    ├── public/
    │   └── index.html                # HTML template
    └── src/
        ├── App.js                    # Main React component
        ├── App.css                   # Global styles
        ├── index.js                  # React DOM render
        ├── index.css                 # Base styles
        ├── pages/
        │   ├── Login.js              # Login page
        │   ├── Register.js           # Registration page
        │   ├── Dashboard.js          # Dashboard home
        │   ├── StudentManagement.js  # Student management
        │   ├── TeacherManagement.js  # Teacher management
        │   ├── CourseManagement.js   # Course management
        │   ├── GradeManagement.js    # Grade recording
        │   └── AttendanceManagement.js # Attendance tracking
        └── components/
            └── Navbar.js             # Navigation component
```

## Database Schema

The SQLite database includes these tables:

### users
```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'teacher', 'student')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### students
```sql
CREATE TABLE students (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL,
  roll_number TEXT UNIQUE NOT NULL,
  class TEXT NOT NULL,
  date_of_birth DATE,
  phone TEXT,
  address TEXT,
  parent_name TEXT,
  parent_phone TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
)
```

### teachers
```sql
CREATE TABLE teachers (
  id TEXT PRIMARY KEY,
  user_id TEXT UNIQUE NOT NULL,
  employee_id TEXT UNIQUE NOT NULL,
  specialization TEXT,
  qualification TEXT,
  phone TEXT,
  address TEXT,
  hire_date DATE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
)
```

### courses
```sql
CREATE TABLE courses (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  class TEXT NOT NULL,
  teacher_id TEXT,
  credits INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (teacher_id) REFERENCES teachers(id)
)
```

### grades
```sql
CREATE TABLE grades (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  course_id TEXT NOT NULL,
  semester INTEGER,
  marks_obtained REAL,
  total_marks REAL DEFAULT 100,
  grade TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id) REFERENCES courses(id),
  UNIQUE (student_id, course_id, semester)
)
```

### attendance
```sql
CREATE TABLE attendance (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL,
  course_id TEXT NOT NULL,
  attendance_date DATE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late')),
  remarks TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
)
```

## Common Issues & Solutions

### Issue: "Port 5000 already in use"
**Solution:** Change the PORT in `.env` file to an available port (e.g., 5001)

### Issue: "Cannot find module"
**Solution:** 
```bash
npm install
cd client && npm install && cd ..
```

### Issue: "Database locked"
**Solution:** Delete `school.db` and restart the server

### Issue: "CORS errors"
**Solution:** Ensure the frontend proxy in `client/package.json` matches the backend URL:
```json
"proxy": "http://localhost:5000"
```

### Issue: Authentication failing
**Solution:** Check that JWT_SECRET is set in `.env` and is consistent

## API Testing with cURL

### Register a user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@school.com","password":"password123","name":"John Doe","role":"admin"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@school.com","password":"password123"}'
```

### Get students (requires token from login)
```bash
curl -H "Authorization: Bearer <token_from_login>" \
  http://localhost:5000/api/students
```

## Development Tips

1. **Hot Reload:** Both frontend and backend support hot reload during development
2. **Database:** SQLite stores data in `school.db` file in the root directory
3. **Logs:** Check browser console and terminal for errors
4. **Reset Database:** Delete `school.db` to start fresh

## Production Deployment

Before deploying:

1. Update `.env`:
   - Set `NODE_ENV=production`
   - Generate a strong `JWT_SECRET`
   - Use a secure database path

2. Build frontend:
   ```bash
   cd client
   npm run build
   cd ..
   ```

3. Serve static files from Express:
   ```javascript
   app.use(express.static('client/build'));
   ```

4. Use process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name "school-system"
   ```

## Support & Documentation

- See `README.md` for full API documentation
- Check individual files for code comments
- Review database schema above for data structure

---

**Last Updated:** 2026-09-10
