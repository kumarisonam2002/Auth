# 🔐 Full-Stack Auth Demo
## React + Axios  ←→  Express + MongoDB

A beginner-friendly project showing how frontend and backend connect.

---

## 📁 Folder Structure

```
auth-app/
├── backend/
│   ├── models/
│   │   └── User.js       ← MongoDB schema (shape of User data)
│   ├── server.js         ← Express server with /signup and /login routes
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── main.jsx      ← Entry point (mounts React app)
    │   ├── App.jsx       ← Root component (switches between pages)
    │   ├── Signup.jsx    ← Signup form + axios POST to /signup
    │   └── Login.jsx     ← Login form  + axios POST to /login
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ▶️ How to Run

### Step 1 — Make sure MongoDB is running locally
```bash
mongod
```
> MongoDB must be installed and running on your machine (port 27017)

---

### Step 2 — Start the Backend
```bash
cd backend
npm install
node server.js
```
You should see:
```
✅ MongoDB connected
🚀 Server running at http://localhost:5000
```

---

### Step 3 — Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Open → http://localhost:5173

---

## 🔄 How Data Flows (The Big Picture)

```
User fills form in React
        ↓
Axios sends POST request  →  http://localhost:5000/signup
        ↓
Express receives the request in server.js
        ↓
Mongoose saves/checks data in MongoDB
        ↓
Express sends back JSON  { success: true, message: "..." }
        ↓
React shows the message to the user
```

---

## 📝 Key Concepts for Students

| Concept | Where to look |
|---|---|
| Express routes (POST) | `backend/server.js` |
| MongoDB schema | `backend/models/User.js` |
| Axios POST request | `frontend/src/Signup.jsx` |
| useState hook | `frontend/src/Signup.jsx` |
| Switching pages | `frontend/src/App.jsx` |
| CORS (why it's needed) | `backend/server.js` line 9 |

---

## ⚠️ Note for Students
This project stores passwords as plain text — that's fine for learning!
In a real app, always use **bcrypt** to hash passwords before saving.
