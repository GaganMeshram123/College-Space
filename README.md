# CollegeSpace — Full-stack starter

A student resource-sharing platform built with React + Vite + Tailwind CSS and Node.js + Express + MongoDB.

## Included
- Responsive dashboard layout with sidebar and light/dark theme
- Login and registration
- Resource listing, search, semester/category filters
- Upload PDF/DOC/DOCX files
- Resource details and download links
- My uploads and bookmarks
- JWT authentication and protected API routes
- MongoDB/Mongoose models and basic validation
- Local file storage for development

## Requirements
- Node.js 20+ (recommended)
- MongoDB local installation OR a MongoDB Atlas connection string
- npm

## 1. Backend setup

Open a terminal:

```bash
cd backend
npm install
```

Create `backend/.env` by copying `.env.example`, then set:

```env
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Start backend:

```bash
npm run dev
```

API runs at `http://localhost:5000`.
Health check: `http://localhost:5000/api/health`

## 2. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env` from `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Open `http://localhost:5173`.

## 3. First use
1. Register an account.
2. Log in.
3. Upload a study resource.
4. Explore resources, bookmark, and download them.

The first registered account is a normal student. For now, admin role assignment should be done manually in MongoDB by changing that user's `role` to `admin`.
