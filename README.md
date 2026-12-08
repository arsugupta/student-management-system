# 🎓 StudentHub – Student Management System

A full-stack Student Management System built using **React, Node.js, Express.js, and MongoDB**. StudentHub provides a clean, responsive interface for managing student records with cloud database integration and RESTful APIs.

## 🌐 Live Demo

**Live Website:** [StudentHub](https://student-management-frontend-17qh.onrender.com)

**Backend API:** [StudentHub API](https://student-management-system-u94w.onrender.com)

**GitHub Repository:** [Student Management System](https://github.com/arsugupta/student-management-system)

## 📸 Project Screenshots

### Dashboard
![StudentHub Dashboard](screenshots/dashboard.png)

### Student Registration & Directory
![StudentHub Student Directory](screenshots/student-directory.png)

## ✨ Features

- Add new student records
- View all registered students
- Update existing student details
- Delete student records with confirmation
- Search students by name, email, course, or phone
- Filter students by course
- Dashboard statistics:
  - Total registered students
  - Different courses
  - Average student age
- Form validation
- Success and error notifications
- MongoDB Atlas cloud database integration
- Responsive user interface
- Loading and error states
- Live frontend and backend deployment

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| Vite | Frontend build tool |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| React Hot Toast | Notifications |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Cloud database |
| MongoDB Node.js Driver | Database connectivity |
| Git & GitHub | Version control |
| Render | Deployment |

## 📁 Project Structure

```text
student-management-system/
│
├── backend/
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

## ⚙️ Local Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/arsugupta/student-management-system.git
```

```bash
cd student-management-system
```

### 2. Configure MongoDB Atlas

Create a MongoDB Atlas cluster and database user.

Create a database named:

```text
student_management
```

Create a file named `.env` inside the `backend` folder:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
```

Replace the example value with your own MongoDB Atlas connection string.

**Important:** Never upload your `.env` file or database credentials to GitHub.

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

Backend runs locally at:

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

**Local Base URL:** `http://localhost:5000/api/students`

**Live Base URL:** `https://student-management-system-u94w.onrender.com/api/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## 🗄️ Database

- Database: `student_management`
- Collection: `students`
- Database platform: MongoDB Atlas

Student records are stored in MongoDB Atlas and accessed through the Express REST API.

## 🚀 Deployment

The project is deployed using Render:

- **Frontend:** React application hosted as a static site.
- **Backend:** Node.js and Express REST API hosted as a web service.
- **Database:** MongoDB Atlas cloud database.

## 🔮 Future Improvements

- User authentication and authorization
- Admin dashboard
- Pagination
- Advanced student filtering
- Improved reporting and analytics

## 👨‍💻 Author

**Arsu Gupta**

GitHub: [@arsugupta](https://github.com/arsugupta)

---

⭐ If you find this project useful, consider giving it a star!

**Built with ❤️ using React, Node.js, Express.js & MongoDB.**