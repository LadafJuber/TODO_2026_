# ✅ TaskManager — Full Stack MERN App

A full-stack task management app built with the MERN stack.  
Organize your work with a Kanban-style board — Pending, In Progress, and Done.

🔗 **Live Demo:** [your-app.vercel.app](https://your-app.vercel.app) *(update after deployment)*  
🔗 **Backend API:** [your-api.onrender.com](https://your-api.onrender.com)

---

## Features

- User registration and login with JWT authentication
- Create, update, and delete tasks
- Drag tasks across three status columns: Pending → In Progress → Done
- Protected routes — users only see their own tasks
- Persistent sessions — stay logged in across page refreshes
- Responsive layout — works on desktop and mobile

---

## Tech Stack

**Frontend**
- React 18 (Vite)
- React Router DOM v6
- Axios
- Context API for state management
- Vanilla CSS (no UI library)

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- bcryptjs for password hashing

**Deployment**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## Local Setup

### Prerequisites
- Node.js v18+
- npm v9+
- MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/task-manager.git
cd task-manager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create `frontend/.env.local`:

```
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## API Reference

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login and get token | No |
| GET | `/api/tasks` | Get all tasks for user | Yes |
| POST | `/api/tasks` | Create a new task | Yes |
| PUT | `/api/tasks/:id` | Update a task | Yes |
| DELETE | `/api/tasks/:id` | Delete a task | Yes |

---

## Project Structure