# ⚛ SAQSM Academy — Official Website

A full-stack web application for **SAQSM Academy**, Pakistan's leading
computational materials science research and training academy.

Built with **React.js**, **Node.js**, **Express**, and **MongoDB**.

---

## 🌐 Live Demo

| Service    | URL                          |
|------------|------------------------------|
| Frontend   | Coming Soon (Vercel)         |
| Backend    | Coming Soon (Render)         |

---

## ✨ Features

- 🎨 Beautiful responsive UI with dark theme
- 🔐 Secure cookie-based admin authentication
- 📰 Dynamic news & announcements system
- 📚 Research publications management
- 👥 Team members management
- ⚙️ Full admin panel with CRUD operations
- 🗄️ MongoDB Atlas cloud database
- 🏗️ MVC architecture (backend)

---

## 🛠️ Tech Stack

### Frontend
| Technology     | Purpose                    |
|----------------|----------------------------|
| React.js       | UI Framework               |
| Vite           | Build Tool                 |
| React Router   | Client-side Routing        |
| Axios          | HTTP Requests              |
| CSS3           | Custom Styling             |

### Backend
| Technology     | Purpose                    |
|----------------|----------------------------|
| Node.js        | Runtime Environment        |
| Express.js     | Web Framework              |
| MongoDB        | Database                   |
| Mongoose       | ODM (Object Data Modeling) |
| Cookie-Parser  | Cookie Management          |
| CORS           | Cross-Origin Requests      |
| Dotenv         | Environment Variables      |

---

## 📁 Project Structure
saqsm-academy/
├── client/                     # React Frontend
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── home/           # Home page components
│       │   ├── Navbar.jsx
│       │   └── Footer.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── About.jsx
│       │   ├── Academics.jsx
│       │   ├── LearningHub.jsx
│       │   ├── Research.jsx
│       │   ├── OurTeam.jsx
│       │   ├── News.jsx
│       │   ├── Contact.jsx
│       │   └── AdminPanel.jsx
│       ├── services/
│       │   └── api.js          # API calls
│       ├── App.jsx
│       └── main.jsx
│
└── server/                     # Node.js Backend
├── config/
│   └── db.js               # MongoDB connection
├── controllers/
│   ├── authController.js
│   ├── newsController.js
│   ├── publicationController.js
│   └── teamController.js
├── middleware/
│   └── auth.js             # Cookie auth middleware
├── models/
│   ├── News.js
│   ├── Publication.js
│   └── TeamMember.js
├── routes/
│   ├── authRoutes.js
│   ├── newsRoutes.js
│   ├── publicationRoutes.js
│   └── teamRoutes.js
└── server.js

---

### Admin Panel Features
- 📰 Add / Edit / Delete News
- 📚 Add / Edit / Delete Publications
- 👥 Add / Edit / Delete Team Members

---

## 🌍 Pages

| Page         | Route          | Description                    |
|--------------|----------------|--------------------------------|
| Home         | `/`            | Landing page with hero section |
| About        | `/about`       | Vision, founder, virtual lab   |
| Academics    | `/academics`   | Research areas and software    |
| Learning Hub | `/learning-hub`| Professional courses           |
| Research     | `/research`    | Publications and portfolio     |
| Our Team     | `/our-team`    | Core team and scholars         |
| News         | `/news`        | Announcements and updates      |
| Contact      | `/contact`     | Contact form and info          |
| Admin Panel  | `/admin`       | Protected admin dashboard      |

---

## 📡 API Endpoints

### Auth
| Method | Endpoint           | Access  | Description      |
|--------|--------------------|---------|------------------|
| POST   | `/api/auth/login`  | Public  | Admin login      |
| POST   | `/api/auth/logout` | Public  | Admin logout     |
| GET    | `/api/auth/check`  | Public  | Check auth status|

### News
| Method | Endpoint         | Access    | Description     |
|--------|------------------|-----------|-----------------|
| GET    | `/api/news`      | Public    | Get all news    |
| GET    | `/api/news/:id`  | Public    | Get single news |
| POST   | `/api/news`      | Protected | Create news     |
| PUT    | `/api/news/:id`  | Protected | Update news     |
| DELETE | `/api/news/:id`  | Protected | Delete news     |

### Publications
| Method | Endpoint                  | Access    | Description          |
|--------|---------------------------|-----------|----------------------|
| GET    | `/api/publications`       | Public    | Get all publications |
| GET    | `/api/publications/:id`   | Public    | Get single pub       |
| POST   | `/api/publications`       | Protected | Create publication   |
| PUT    | `/api/publications/:id`   | Protected | Update publication   |
| DELETE | `/api/publications/:id`   | Protected | Delete publication   |

### Team
| Method | Endpoint         | Access    | Description        |
|--------|------------------|-----------|--------------------|
| GET    | `/api/team`      | Public    | Get all members    |
| GET    | `/api/team/:id`  | Public    | Get single member  |
| POST   | `/api/team`      | Protected | Create member      |
| PUT    | `/api/team/:id`  | Protected | Update member      |
| DELETE | `/api/team/:id`  | Protected | Delete member      |

---

## 👨‍💻 Developer

**Amir Hassan**
- 📧 amirhassan.devv@gmail.com


---

## 📄 License

This project is private and proprietary.
© 2026 SAQSM Academy. All rights reserved.