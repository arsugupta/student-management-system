# 🎓 StudentHub – Student Management System

A full-stack Student Management System built using **React, Node.js, Express.js, and MongoDB**. StudentHub provides a simple and user-friendly interface to manage student records with real-time database operations.

## 📸 Project Screenshots

### Dashboard
![StudentHub Dashboard](screenshots/dashboard.png)

### Student Registration & Directory
![StudentHub Student Directory](screenshots/student-directory.png)

## ✨ Features

- Add new student records
- View all registered students
- Update existing student details
- Delete student records
- Search students by name, email, course, or phone
- Filter students by course
- Dashboard statistics:
  - Total registered students
  - Different courses
  - Average student age
- Form validation
- Success and error notifications
- MongoDB database integration
- Responsive user interface

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| React Hot Toast | Notifications |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
student-management-system/
│
├── backend/
│   ├── node_modules/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── StudentForm.jsx
│   │   │   └── StudentList.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   ├── dashboard.png
│   └── student-directory.png
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/arsugupta/student-management-system.git
```

```bash
cd student-management-system
```

### 2. Start MongoDB

Make sure MongoDB is installed and running locally.

The application uses:

```text
mongodb://127.0.0.1:27017
```

Database name:

```text
student_management
```

### 3. Setup Backend

Open a terminal:

```bash
cd backend
npm install
```

Start the backend server:

```bash
node server.js
```

Backend runs at:

```text
http://localhost:5000
```

### 4. Setup Frontend

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔗 API Endpoints

Base URL: `http://localhost:5000/api/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## 🗄️ Database

- Database: `student_management`
- Collection: `students`
- Database: MongoDB

Student records are stored in MongoDB and retrieved through the Express REST API.

## 🚀 Future Improvements

- User authentication
- Admin dashboard
- Pagination
- Advanced student filtering
- Cloud deployment

## 👨‍💻 Author

**Arsu Gupta**

GitHub: [@arsugupta](https://github.com/arsugupta)

---

⭐ If you find this project useful, consider giving it a star!

**Built with ❤️ using React, Node.js, Express.js & MongoDB.**