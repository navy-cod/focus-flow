

# ***Focus Flow - Student Productivity Application**

## ***Project Overview**

***Focus Flow is a production-ready student productivity application featuring glassmorphism design ("Glacier" aesthetic), real-time group collaboration, task management, exam tracking, and study group coordination with live chat functionality.**

## ***Tech Stack**

| ***Category** | ***Technology** | ***Version** |
| - | - | - |
| ***Frontend Framework** | ***React** | ***18.2.0** |
| ***Build Tool** | ***Vite** | ***5.0.10** |
| ***Styling** | ***Tailwind CSS** | ***3.4.0** |
| ***Animations** | ***Framer Motion** | ***10.16.16** |
| ***Icons** | ***Lucide React** | ***0.303.0** |
| ***State Management** | ***Zustand** | ***4.4.7** |
| ***HTTP Client** | ***Axios** | ***1.6.5** |
| ***Backend Runtime** | ***Node.js** | ***20.x** |
| ***Backend Framework** | ***Express** | ***4.18.2** |
| ***Database ORM** | ***Prisma** | ***5.7.0** |
| ***Database** | ***PostgreSQL** | ***15.x** |
| ***Cache & Session** | ***Redis** | ***7.x** |
| ***Real-time Communication** | ~~***[Socket.io**](https://socket.io/) | ***4.5.4** |
| ***Authentication** | ***JWT** | ***9.0.2** |
| ***Input Validation** | ***Zod** | ***3.22.4** |
| ***Logging** | ***Winston** | ***3.11.0** |

## ***Quick Start**

### ***Prerequisites**

| ***Requirement** | ***Version** | ***Verification Command** |
| - | - | - |
| ***Node.js** | ***20.x or higher** | ***`node --version`** |
| ***PostgreSQL** | ***15.x or higher** | ***`psql --version`** |
| ***Redis** | ***7.x or higher** | ***`redis-server --version`** |
| ***Git** | ***Latest** | ***`git --version`** |

### ***Installation Commands**

***bash**

```
***\# Clone or create project structure**

***mkdir ~/projects/focus-flow && cd ~/projects/focus-flow**


***\# Setup backend**

***mkdir backend && cd backend**

***npm init -y**

***npm install express cors helmet express-rate-limit jsonwebtoken bcrypt cookie-parser prisma @prisma/client socket.io winston zod dotenv**

***npm install -D nodemon**


***\# Setup frontend**

***cd .. && mkdir frontend && cd frontend**

***npm create vite@latest . -- --template react**

***npm install react-router-dom framer-motion lucide-react axios socket.io-client zustand date-fns**

***npm install -D tailwindcss postcss autoprefixer**

***npx tailwindcss init -p**
```

## ***Configuration**

### ***Backend Environment Variables (.env)**

***env**

```
***DATABASE\_URL="postgresql://postgres:YOUR\_PASSWORD@localhost:5432/focusflow"**

***JWT\_SECRET="YOUR\_64\_CHAR\_RANDOM\_STRING"**

***JWT\_REFRESH\_SECRET="YOUR\_64\_CHAR\_RANDOM\_STRING\_2"**

***PORT="3000"**

***NODE\_ENV="development"**

***FRONTEND\_URL="http://localhost:5173"**

***REDIS\_URL="redis://localhost:6379"**
```

### ***Frontend Environment Variables (.env)**

***env**

```
***VITE\_API\_URL=http://localhost:3000/api**
```

### ***Database Setup**

***sql**

```
***-- Connect to PostgreSQL and create database**

***psql -U postgres**

***CREATE DATABASE focusflow;**

***\\q**


***-- Run Prisma migrations**

***cd backend**

***npx prisma generate**

***npx prisma db push**
```

## ***Running the App**

### ***Terminal 1 - Backend**

***bash**

```
***cd backend**

***npm run dev**

***\# Runs on http://localhost:3000**
```

### ***Terminal 2 - Frontend**

***bash**

```
***cd frontend**

***npm run dev**

***\# Runs on http://localhost:5173**
```

### ***Start Redis**

| ***OS** | ***Command** |
| - | - |
| ***Windows** | ***Run `redis-server.exe` from installation folder** |
| ***Mac** | ***`brew services start redis`** |
| ***Linux** | ***`sudo systemctl start redis-server`** |

## ***API Documentation**

### ***Authentication Endpoints**

| ***Method** | ***Endpoint** | ***Description** | ***Auth** |
| - | - | - | - |
| ***POST** | ***`/api/auth/register`** | ***Create new user account** | ***None** |
| ***POST** | ***`/api/auth/login`** | ***Login existing user** | ***None** |
| ***POST** | ***`/api/auth/logout`** | ***Logout current user** | ***None** |
| ***POST** | ***`/api/auth/refresh`** | ***Refresh access token** | ***None** |

### ***Group Endpoints**

| ***Method** | ***Endpoint** | ***Description** | ***Auth** |
| - | - | - | - |
| ***POST** | ***`/api/groups`** | ***Create new study group** | ***Required** |
| ***GET** | ***`/api/groups/my`** | ***Get user's groups** | ***Required** |
| ***GET** | ***`/api/groups/public`** | ***List public groups** | ***Required** |
| ***GET** | ***`/api/groups/:groupId`** | ***Get group details** | ***Required** |
| ***POST** | ***`/api/groups/:groupId/join`** | ***Join a group** | ***Required** |
| ***POST** | ***`/api/groups/:groupId/resources`** | ***Add resource to group** | ***Required** |
| ***POST** | ***`/api/groups/:groupId/milestones`** | ***Add milestone to group** | ***Required** |

### ***Task Endpoints**

| ***Method** | ***Endpoint** | ***Description** | ***Auth** |
| - | - | - | - |
| ***GET** | ***`/api/groups/tasks`** | ***Get user tasks** | ***Required** |
| ***POST** | ***`/api/groups/tasks`** | ***Create task** | ***Required** |
| ***PUT** | ***`/api/groups/tasks/:taskId`** | ***Update task completion** | ***Required** |

### ***Exam Endpoints**

| ***Method** | ***Endpoint** | ***Description** | ***Auth** |
| - | - | - | - |
| ***GET** | ***`/api/groups/exams`** | ***Get user exams** | ***Required** |
| ***POST** | ***`/api/groups/exams`** | ***Create exam entry** | ***Required** |

## ***Troubleshooting**

| ***Issue** | ***Likely Cause** | ***Solution** |
| - | - | - |
| ***`P1001: Can't reach database server`** | ***PostgreSQL not running** | ***Start PostgreSQL: `sudo systemctl start postgresql` (Linux), `brew services start postgresql` (Mac), or run from Windows Services** |
| ***`EADDRINUSE: address already in use :::3000`** | ***Port 3000 occupied** | ***Change `PORT="3001"` in `.env` and update frontend proxy target** |
| ***`ECONNREFUSED 127.0.0.1:6379`** | ***Redis not running** | ***Start Redis server (see Redis start command above)** |
| ***`Invalid credentials` during login** | ***Wrong email/password** | ***Verify credentials or register new account via *`/api/auth/register`*** |
| ***WebSocket connection fails** | ~~***[Socket.io](https://socket.io/) handshake error** | ***Check both servers running, refresh page, verify CORS settings** |
| ***Module not found errors** | ***Missing dependencies** | ***Run *npm install *in both backend and frontend directories** |
| ***White screen after login** | ***JavaScript error** | ***Open browser console (F12), check for API 401 errors, verify token cookies** |

## ***License**

***MIT License - Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files, to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software.**

