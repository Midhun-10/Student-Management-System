# Student Management System — React Frontend

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   Copy `.env.example` to `.env` (already done):
   ```
   VITE_API_BASE_URL=http://localhost:3000
   ```
   Change the URL if your backend runs on a different port.

3. **Run the frontend**
   ```bash
   npm run dev
   ```
   Opens at → http://localhost:5173

4. **Start your backend** in a separate terminal:
   ```bash
   cd ../server
   npm run dev
   ```

## Login credentials
- **Email:** `admin@gmail.com`
- **Password:** `admin` *(plain-text password whose bcrypt hash is stored in server/.env)*

## Features
- JWT login with localStorage token persistence
- Protected routes (redirect to /login if not authenticated)
- View all students with live search
- Add / Edit / Delete students
- Success & error feedback on all actions
- Responsive layout

## Project Structure
```
src/
├── components/
│   ├── Loader.jsx          # Spinner component
│   ├── Navbar.jsx          # Top navigation bar
│   └── ProtectedRoute.jsx  # Auth guard for routes
├── context/
│   └── AuthContext.jsx     # JWT auth state + login/logout
├── pages/
│   ├── LoginPage.jsx       # /login
│   ├── StudentsPage.jsx    # /students
│   ├── AddStudentPage.jsx  # /students/add
│   └── EditStudentPage.jsx # /students/edit/:id
├── router/
│   └── AppRouter.jsx       # React Router config
├── services/
│   └── api.js              # Axios instance + all API calls
├── App.jsx
├── main.jsx
└── index.css
```

## API Endpoints Used
| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | /api/login            | Admin login        |
| GET    | /api/students         | Get all students   |
| POST   | /api/students         | Add student        |
| GET    | /api/students/:id     | Get student by ID  |
| PUT    | /api/students/:id     | Update student     |
| DELETE | /api/students/:id     | Delete student     |
