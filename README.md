# School Management System

A comprehensive web application for managing school operations including students, teachers, courses, grades, and attendance.

## Features

- **User Authentication**: Secure login and registration with role-based access control
- **Student Management**: View, add, and manage student records
- **Teacher Management**: Manage teacher profiles and information
- **Course Management**: Create and manage courses with teacher assignments
- **Grade Management**: Record and track student grades
- **Attendance Management**: Track student attendance records

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite3
- **Authentication**: JWT with bcryptjs
- **Environment**: dotenv

### Frontend
- **Library**: React 18
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Install root dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
PORT=5000
DATABASE=school.db
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

3. Start the backend server:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will open at `http://localhost:3000`

## Running the Application

Open two terminals:

**Terminal 1 (Backend):**
```bash
npm start
```

**Terminal 2 (Frontend):**
```bash
cd client
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student (Admin)
- `PUT /api/students/:id` - Update student (Admin)
- `DELETE /api/students/:id` - Delete student (Admin)

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get teacher by ID
- `POST /api/teachers` - Create new teacher (Admin)
- `PUT /api/teachers/:id` - Update teacher (Admin)
- `DELETE /api/teachers/:id` - Delete teacher (Admin)

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/class/:className` - Get courses by class
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course (Admin)
- `PUT /api/courses/:id` - Update course (Admin)
- `DELETE /api/courses/:id` - Delete course (Admin)

### Grades
- `GET /api/grades` - Get all grades
- `GET /api/grades/student/:studentId` - Get grades for a student
- `GET /api/grades/course/:courseId` - Get grades for a course
- `POST /api/grades` - Record/update grade (Teacher/Admin)
- `DELETE /api/grades/:id` - Delete grade (Admin)

### Attendance
- `GET /api/attendance` - Get all attendance records
- `GET /api/attendance/student/:studentId` - Get attendance for a student
- `GET /api/attendance/course/:courseId` - Get attendance for a course
- `POST /api/attendance` - Record attendance (Teacher/Admin)
- `PUT /api/attendance/:id` - Update attendance (Teacher/Admin)
- `DELETE /api/attendance/:id` - Delete attendance (Admin)

## User Roles & Permissions

### Admin
- Full access to all features
- Can manage students, teachers, courses
- Can view and delete grades and attendance

### Teacher
- Can view students and courses
- Can record and view grades
- Can record and update attendance

### Student
- Can view own information
- Can view own grades
- Can view own attendance records

## Database Schema

### Users
- id, email, password_hash, name, role, created_at, updated_at

### Students
- id, user_id, roll_number, class, date_of_birth, phone, address, parent_name, parent_phone, created_at, updated_at

### Teachers
- id, user_id, employee_id, specialization, qualification, phone, address, hire_date, created_at, updated_at

### Courses
- id, code, name, description, class, teacher_id, credits, created_at, updated_at

### Grades
- id, student_id, course_id, semester, marks_obtained, total_marks, grade, created_at, updated_at

### Attendance
- id, student_id, course_id, attendance_date, status, remarks, created_at

## Security Features

- Password hashing with bcryptjs (10 salt rounds)
- JWT-based authentication (24-hour expiration)
- Role-based access control (RBAC)
- CORS enabled for secure cross-origin requests
- Protected routes requiring valid JWT tokens

## Default Test Credentials

To test the application, create accounts with:
- **Email**: user@school.com
- **Password**: password123
- **Role**: admin/teacher/student

## Future Enhancements

- [ ] Email notifications for grades and attendance
- [ ] Advanced reporting and analytics dashboard
- [ ] Parent portal for student progress tracking
- [ ] Mobile application (React Native)
- [ ] Real-time notifications (WebSocket)
- [ ] Document management system
- [ ] Fee management module
- [ ] Hostel management module
- [ ] Online assignment submission
- [ ] Student performance analytics

## Troubleshooting

### Database Issues
- Delete `school.db` to reset the database
- Ensure `sqlite3` is properly installed

### Port Already in Use
- Change PORT in `.env` file
- Or kill process using the port

### CORS Errors
- Ensure frontend proxy is set in `client/package.json`
- Check backend CORS configuration

## License

MIT

## Author

School Management System Development Team