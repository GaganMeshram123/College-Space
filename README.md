# 🎓 CollegeSpace – Your Complete College Study Platform

**CollegeSpace** is a full-stack student resource-sharing platform designed to make academic life easier. It provides a centralized place where students can discover, upload, share, and manage study materials such as lecture notes, assignments, practical files, and previous-year question papers.

The platform also features **CollegeSpace AI**, an AI-powered study assistant integrated with the Google Gemini API to help students explore the platform and find academic resources through conversational interactions.

---

## 🚀 Features

### 1. Student Authentication
- User registration and login.
- Secure password handling.
- JWT-based authentication.
- Protected routes and APIs.

### 2. Study Material Management
- Upload academic resources in PDF, DOC, and DOCX formats.
- Browse study materials semester-wise.
- Organize resources by categories.
- View and download uploaded resources.
- Search and filter available resources.

### 3. Semester-wise Organization
- Organized academic resources across all 8 semesters.
- Category-based resource browsing.
- Easy access to subject-specific study materials.

### 4. 🔖 Bookmarks
- Bookmark useful study materials.
- Save resources for future reference.
- Access bookmarked materials easily.

### 5. 🤖 CollegeSpace AI – AI Study Assistant
- Integrated Google Gemini API.
- Interactive AI-powered chatbot.
- Helps students understand and explore the CollegeSpace platform.
- Answers questions about uploading and finding study materials.
- Provides conversational assistance through a simple chat interface.
- Suggested questions to help students get started.

### 6. Responsive User Interface
- Modern and clean interface.
- Responsive design for different screen sizes.
- Student-friendly navigation.
- Landing page with resource search and platform information.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Tailwind CSS | Styling and responsive UI |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| Multer | File upload handling |
| Google Gemini API | AI chatbot integration |
| Git & GitHub | Version control |

---

## 📸 Screenshots

### Landing Page
The landing page introduces CollegeSpace and provides quick access to academic resources.

### CollegeSpace AI Chatbot
The integrated AI assistant helps students explore the platform and understand how to use its features.

> Add your actual project screenshots here.

---

## 📂 Project Structure

```text
CollegeSpace/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── App.jsx
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run CollegeSpace locally.

### Prerequisites

Make sure you have installed:

- Node.js 20+
- npm
- MongoDB Atlas account or local MongoDB installation
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL

cd CollegeSpace
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLIENT_URL=http://localhost:5173

GEMINI_API_KEY=your_gemini_api_key
```

**Important:** Replace the placeholder values with your actual credentials.

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

---

## 🤖 Gemini API Integration

CollegeSpace integrates Google's Gemini API to provide an AI-powered chatbot experience.

The chatbot is designed to help students:
- Understand how CollegeSpace works.
- Find and explore academic resources.
- Learn how to upload study materials.
- Get assistance navigating the platform.

To enable the chatbot, configure your Gemini API key in the backend environment variables.

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from:

https://aistudio.google.com/apikey

**Security Note:** Never expose your Gemini API key in frontend code or commit your `.env` file to GitHub. Keep API credentials on the backend.

---

## 🔐 Authentication & Security

- JWT-based user authentication.
- Protected backend API routes.
- Password hashing.
- Environment variables for sensitive credentials.
- Server-side API key management.

---

## 🧑‍💻 First-Time Usage

1. Open the CollegeSpace application.
2. Register a new student account.
3. Log in to access the platform.
4. Explore academic resources.
5. Upload your study materials.
6. Bookmark useful resources.
7. Interact with CollegeSpace AI for assistance.

**Admin Access:** The first registered account is a normal student account. Admin privileges can currently be assigned manually by updating the user's `role` field to `admin` in MongoDB.

---

## 🔮 Future Improvements

- Advanced AI-powered academic recommendations.
- AI-based summarization of uploaded study materials.
- Subject-wise discussion forums.
- Student-to-student collaboration.
- Improved resource moderation.
- Advanced search and filtering.
- User ratings and reviews for study materials.

---

## 🎯 Project Objective

The goal of CollegeSpace is to solve the problem of scattered academic resources by providing students with a centralized platform to share knowledge, access study materials, and collaborate with other students.

By combining resource sharing with AI-powered assistance, CollegeSpace aims to make the learning experience more accessible, organized, and efficient.

---

## 👨‍💻 Author

**Gagan Meshram**

B.Tech Computer Engineering

 
---
<img width="1902" height="902" alt="image" src="https://github.com/user-attachments/assets/4f74a6b2-7864-426a-897f-ee4657eb609f" />
<img width="1897" height="905" alt="image" src="https://github.com/user-attachments/assets/fc8e901c-8831-4e01-a36f-2f813bbd39c8" />
<img width="1917" height="911" alt="image" src="https://github.com/user-attachments/assets/39d91b72-2b19-43c8-a3da-1b85b4c8b279" />
<img width="1896" height="907" alt="image" src="https://github.com/user-attachments/assets/5a611acf-b738-41b2-9270-51bf0d32b81c" />
<img width="1887" height="900" alt="image" src="https://github.com/user-attachments/assets/a00d1683-e570-43e8-9f93-86ffb3aace89" />
<img width="1915" height="905" alt="image" src="https://github.com/user-attachments/assets/de24c0c2-a460-4d57-a015-db1992183216" />
<img width="1901" height="907" alt="image" src="https://github.com/user-attachments/assets/54f9495c-1682-4f24-9cad-fae9404a6422" />


⭐ If you find CollegeSpace useful, consider giving this repository a star!
