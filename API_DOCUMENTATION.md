# School Management System - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All endpoints (except `/auth/register` and `/auth/login`) require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@school.com",
  "password": "password123",
  "name": "John Doe",
  "role": "student"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "message": "User registered successfully"
}
```

**Response (400):**
```json
{
  "error": "Email already exists"
}
```

---

### Login User
**POST** `/auth/login`

Authenticate user and receive JWT token.

**Request Body:**
```json
{
  "email": "user@school.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": "550e8400-e29b-41d4-a716-446655440000",
  "role": "student",
  "name": "John Doe"
}
```

**Response (401):**
```json
{
  "error": "Invalid email or password"
}
```

---

## Student Endpoints

### Get All Students
**GET** `/students`

Retrieve list of all students.

**Response (200):**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "user_id": "650e8400-e29b-41d4-a716-446655440001",
    "roll_number": "STU001",
    "class": "10A",
    "date_of_birth": "2008-05-15",
    "phone": "1234567890",
    "address": "123 Main St",
    "parent_name": "Jane Doe",
    "parent_phone": "0987654321",
    "name": "John Doe",
    "email": "john@school.com",
    "created_at": "2026-09-10T10:00:00.000Z",
    "updated_at": "2026-09-10T10:00:00.000Z"
  }
]
```

---

### Get Student by ID
**GET** `/students/:id`

Retrieve a specific student by ID.

**Response (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "user_id": "650e8400-e29b-41d4-a716-446655440001",
  "roll_number": "STU001",
  "class": "10A",
  "name": "John Doe",
  "email": "john@school.com"
}
```

**Response (404):**
```json
{
  "error": "Student not found"
}
```

---

### Create Student
**POST** `/students`

Create a new student record. **Admin only**.

**Request Body:**
```json
{
  "user_id": "650e8400-e29b-41d4-a716-446655440001",
  "roll_number": "STU001",
  "class": "10A",
  "date_of_birth": "2008-05-15",
  "phone": "1234567890",
  "address": "123 Main St",
  "parent_name": "Jane Doe",
  "parent_phone": "0987654321"
}
```

**Response (201):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "message": "Student created successfully"
}
```

---

### Update Student
**PUT** `/students/:id`

Update student information. **Admin only**.

**Request Body:**
```json
{
  "roll_number": "STU001",
  "class": "10B",
  "phone": "1234567890"
}
```

**Response (200):**
```json
{
  "message": "Student updated successfully"
}
```

---

### Delete Student
**DELETE** `/students/:id`

Delete a student record. **Admin only**.

**Response (200):**
```json
{
  "message": "Student deleted successfully"
}
```

---

## Teacher Endpoints

### Get All Teachers
**GET** `/teachers`

Retrieve list of all teachers.

**Response (200):**
```json
[
  {
    "id": "750e8400-e29b-41d4-a716-446655440000",
    "user_id": "850e8400-e29b-41d4-a716-446655440001",
    "employee_id": "EMP001",
    "specialization": "Mathematics",
    "qualification": "M.Sc",
    "phone": "1234567890",
    "address": "456 Oak St",
    "hire_date": "2020-01-15",
    "name": "Dr. Smith",
    "email": "smith@school.com"
  }
]
```

---

### Get Teacher by ID
**GET** `/teachers/:id`

**Response (200):**
```json
{
  "id": "750e8400-e29b-41d4-a716-446655440000",
  "employee_id": "EMP001",
  "specialization": "Mathematics",
  "qualification": "M.Sc",
  "name": "Dr. Smith",
  "email": "smith@school.com"
}
```

---

### Create Teacher
**POST** `/teachers`

Create a new teacher record. **Admin only**.

**Request Body:**
```json
{
  "user_id": "850e8400-e29b-41d4-a716-446655440001",
  "employee_id": "EMP001",
  "specialization": "Mathematics",
  "qualification": "M.Sc",
  "phone": "1234567890",
  "address": "456 Oak St",
  "hire_date": "2020-01-15"
}
```

**Response (201):**
```json
{
  "id": "750e8400-e29b-41d4-a716-446655440000",
  "message": "Teacher created successfully"
}
```

---

### Update Teacher
**PUT** `/teachers/:id`

Update teacher information. **Admin only**.

**Response (200):**
```json
{
  "message": "Teacher updated successfully"
}
```

---

### Delete Teacher
**DELETE** `/teachers/:id`

**Response (200):**
```json
{
  "message": "Teacher deleted successfully"
}
```

---

## Course Endpoints

### Get All Courses
**GET** `/courses`

Retrieve all courses.

**Response (200):**
```json
[
  {
    "id": "950e8400-e29b-41d4-a716-446655440000",
    "code": "MATH101",
    "name": "Algebra I",
    "description": "Introduction to Algebra",
    "class": "10A",
    "teacher_id": "750e8400-e29b-41d4-a716-446655440000",
    "credits": 3,
    "teacher_name": "Dr. Smith",
    "created_at": "2026-09-10T10:00:00.000Z"
  }
]
```

---

### Get Courses by Class
**GET** `/courses/class/:className`

Get courses for a specific class.

**Response (200):**
```json
[
  {
    "id": "950e8400-e29b-41d4-a716-446655440000",
    "code": "MATH101",
    "name": "Algebra I",
    "class": "10A",
    "teacher_name": "Dr. Smith",
    "credits": 3
  }
]
```

---

### Get Course by ID
**GET** `/courses/:id`

**Response (200):**
```json
{
  "id": "950e8400-e29b-41d4-a716-446655440000",
  "code": "MATH101",
  "name": "Algebra I",
  "class": "10A"
}
```

---

### Create Course
**POST** `/courses`

Create a new course. **Admin only**.

**Request Body:**
```json
{
  "code": "MATH101",
  "name": "Algebra I",
  "description": "Introduction to Algebra",
  "class": "10A",
  "teacher_id": "750e8400-e29b-41d4-a716-446655440000",
  "credits": 3
}
```

**Response (201):**
```json
{
  "id": "950e8400-e29b-41d4-a716-446655440000",
  "message": "Course created successfully"
}
```

---

### Update Course
**PUT** `/courses/:id`

**Request Body:**
```json
{
  "name": "Algebra I Advanced",
  "teacher_id": "750e8400-e29b-41d4-a716-446655440000",
  "credits": 4
}
```

**Response (200):**
```json
{
  "message": "Course updated successfully"
}
```

---

### Delete Course
**DELETE** `/courses/:id`

**Response (200):**
```json
{
  "message": "Course deleted successfully"
}
```

---

## Grade Endpoints

### Get All Grades
**GET** `/grades`

Retrieve all grades with student and course information.

**Response (200):**
```json
[
  {
    "id": "a50e8400-e29b-41d4-a716-446655440000",
    "student_id": "550e8400-e29b-41d4-a716-446655440000",
    "course_id": "950e8400-e29b-41d4-a716-446655440000",
    "semester": 1,
    "marks_obtained": 85,
    "total_marks": 100,
    "grade": "A",
    "student_name": "John Doe",
    "roll_number": "STU001",
    "course_name": "Algebra I"
  }
]
```

---

### Get Grades for Student
**GET** `/grades/student/:studentId`

Get all grades for a specific student.

**Response (200):**
```json
[
  {
    "id": "a50e8400-e29b-41d4-a716-446655440000",
    "student_id": "550e8400-e29b-41d4-a716-446655440000",
    "course_id": "950e8400-e29b-41d4-a716-446655440000",
    "semester": 1,
    "marks_obtained": 85,
    "grade": "A",
    "course_name": "Algebra I",
    "code": "MATH101"
  }
]
```

---

### Get Grades for Course
**GET** `/grades/course/:courseId`

Get all grades for a specific course.

**Response (200):**
```json
[
  {
    "id": "a50e8400-e29b-41d4-a716-446655440000",
    "student_id": "550e8400-e29b-41d4-a716-446655440000",
    "course_id": "950e8400-e29b-41d4-a716-446655440000",
    "marks_obtained": 85,
    "grade": "A",
    "student_name": "John Doe",
    "roll_number": "STU001"
  }
]
```

---

### Record Grade
**POST** `/grades`

Record a new grade for a student. **Teacher/Admin only**.

**Request Body:**
```json
{
  "student_id": "550e8400-e29b-41d4-a716-446655440000",
  "course_id": "950e8400-e29b-41d4-a716-446655440000",
  "semester": 1,
  "marks_obtained": 85,
  "total_marks": 100
}
```

**Response (201):**
```json
{
  "id": "a50e8400-e29b-41d4-a716-446655440000",
  "grade": "A",
  "message": "Grade recorded successfully"
}
```

---

### Delete Grade
**DELETE** `/grades/:id`

**Admin only**.

**Response (200):**
```json
{
  "message": "Grade deleted successfully"
}
```

---

## Attendance Endpoints

### Get All Attendance
**GET** `/attendance`

Retrieve all attendance records.

**Response (200):**
```json
[
  {
    "id": "b50e8400-e29b-41d4-a716-446655440000",
    "student_id": "550e8400-e29b-41d4-a716-446655440000",
    "course_id": "950e8400-e29b-41d4-a716-446655440000",
    "attendance_date": "2026-09-10",
    "status": "present",
    "remarks": "On time",
    "student_name": "John Doe",
    "roll_number": "STU001",
    "course_name": "Algebra I"
  }
]
```

---

### Get Attendance for Student
**GET** `/attendance/student/:studentId`

**Response (200):**
```json
[
  {
    "id": "b50e8400-e29b-41d4-a716-446655440000",
    "student_id": "550e8400-e29b-41d4-a716-446655440000",
    "attendance_date": "2026-09-10",
    "status": "present",
    "course_name": "Algebra I",
    "code": "MATH101"
  }
]
```

---

### Get Attendance for Course
**GET** `/attendance/course/:courseId`

**Response (200):**
```json
[
  {
    "student_name": "John Doe",
    "roll_number": "STU001",
    "attendance_date": "2026-09-10",
    "status": "present"
  }
]
```

---

### Record Attendance
**POST** `/attendance`

Record attendance for a student. **Teacher/Admin only**.

**Request Body:**
```json
{
  "student_id": "550e8400-e29b-41d4-a716-446655440000",
  "course_id": "950e8400-e29b-41d4-a716-446655440000",
  "attendance_date": "2026-09-10",
  "status": "present",
  "remarks": "On time"
}
```

Valid status values: `present`, `absent`, `late`

**Response (201):**
```json
{
  "id": "b50e8400-e29b-41d4-a716-446655440000",
  "message": "Attendance recorded successfully"
}
```

---

### Update Attendance
**PUT** `/attendance/:id`

Update attendance record. **Teacher/Admin only**.

**Request Body:**
```json
{
  "status": "absent",
  "remarks": "Medical leave"
}
```

**Response (200):**
```json
{
  "message": "Attendance updated successfully"
}
```

---

### Delete Attendance
**DELETE** `/attendance/:id`

**Admin only**.

**Response (200):**
```json
{
  "message": "Attendance deleted successfully"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided"
}
```

### 403 Forbidden
```json
{
  "error": "Unauthorized access"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error message"
}
```

---

## Grade Calculation

Grades are automatically calculated based on marks obtained:

- **90-100:** A+
- **80-89:** A
- **70-79:** B
- **60-69:** C
- **50-59:** D
- **Below 50:** F

---

## Authentication Token

JWT tokens expire after 24 hours. Obtain a new token by logging in again.

Token payload includes:
```json
{
  "userId": "user_id",
  "role": "student/teacher/admin",
  "email": "user@school.com",
  "iat": timestamp,
  "exp": timestamp
}
```

---

**Last Updated:** 2026-09-10
