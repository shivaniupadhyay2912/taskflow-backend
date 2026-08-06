<div align="center">

# 🚀 TaskFlow Backend

### Secure RESTful API for a Task Management Application built with Node.js, Express.js, MongoDB, and JWT

<p>
  <img src="https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Mongoose-ODM-880000?logo=mongoose&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-Authentication-000000?logo=jsonwebtokens" />
</p>

</div>

---

# 📖 About the Project

TaskFlow Backend is a RESTful API built for a task management application. It provides secure user authentication and endpoints for managing tasks using modern backend technologies.

The project follows a modular architecture, making the codebase clean, scalable, and easy to maintain.

---

# ✨ Features

- 🔐 User Registration & Login
- 🔑 JWT Authentication
- 🔒 Protected API Routes
- 👤 User Profile API
- ✅ Task CRUD Operations
- 📂 MongoDB Database Integration
- 🛡️ Password Hashing using bcrypt
- ⚡ RESTful API Architecture
- 📦 Modular Folder Structure

---

# 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Backend Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password Hashing |
| dotenv | Environment Variables |

---

# 📂 Project Structure

```text
taskflow-backend/
│
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── db/
│   └── app.js
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

# 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/shivaniupadhyay2912/taskflow-backend.git
```

### Navigate to Project

```bash
cd taskflow-backend
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Start the Development Server

```bash
npm run dev
```

The backend will start at:

```text
http://localhost:8000
```

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/user/register` | Register a new user |
| POST | `/api/user/login` | Login user |
| GET | `/api/user/me` | Get logged-in user profile |

## Tasks

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

> **Note:** Task endpoints require JWT authentication.

---

# 📚 What I Learned

- Building REST APIs with Express.js
- MongoDB database integration
- Mongoose schema design
- JWT Authentication
- Password hashing with bcrypt
- Middleware implementation
- API testing with Postman
- Environment variable management
- Backend project architecture

---

# 🚀 Future Enhancements

- 📅 Task Categories
- 📌 Task Priorities
- 🔔 Email Notifications
- 📊 Dashboard Analytics
- 📎 File Attachments
- 👥 Team Collaboration
- 🗂️ Task Labels & Filters

---

# 👩‍💻 Author

**Shivani Upadhyay**

- GitHub: https://github.com/shivaniupadhyay2912

---

<div align="center">

### ⭐ If you found this project helpful, consider giving it a Star!

</div>
