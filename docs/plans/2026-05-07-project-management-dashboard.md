# Project Management Dashboard Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a premium, simple-to-use project management dashboard with full CRUD for projects and tasks, team collaboration, and a sleek UI.

**Architecture:** 
- **Monorepo-lite**: `server/` for Express backend and `client/` for React frontend.
- **Backend**: REST API with JWT authentication, MongoDB (Mongoose), and service-layer pattern.
- **Frontend**: React (Vite), Redux Toolkit for state, RTK Query for data fetching, and Vanilla CSS with modern aesthetics.

**Tech Stack:** 
- Node.js, Express, MongoDB (Mongoose)
- React, Vite, Redux Toolkit, RTK Query
- Cloudinary (Media), Razorpay (Payments/Billing), Nodemailer (Email)
- JWT (Auth)

---

### Task 1: Project Setup & Environment Configuration

**Files:**
- Create: `server/.env`
- Create: `client/.env`
- Create: `package.json` (Root)
- Create: `server/package.json`
- Create: `client/package.json`

**Step 1: Initialize root package.json**
**Step 2: Setup Server directory and .env**
**Step 3: Setup Client directory (Vite) and .env**
**Step 4: Commit**

### Task 2: Backend - Database Models & Auth Middleware

**Files:**
- Create: `server/models/User.js`
- Create: `server/models/Project.js`
- Create: `server/models/Task.js`
- Create: `server/middleware/auth.js`

**Step 1: Define User Schema (Name, Email, Password, Role)**
**Step 2: Define Project Schema (Title, Description, Owner, Members, Tasks)**
**Step 3: Define Task Schema (Title, Description, Project, Assignee, Status, Priority, Deadline)**
**Step 4: Implement JWT Auth Middleware**
**Step 5: Commit**

### Task 3: Backend - Auth & User Routes

**Files:**
- Create: `server/controllers/authController.js`
- Create: `server/routes/authRoutes.js`
- Modify: `server/index.js` (to include routes)

**Step 1: Implement Register (with Email verification setup)**
**Step 2: Implement Login**
**Step 3: Implement Get Current User (Me)**
**Step 4: Commit**

### Task 4: Backend - Project & Task CRUD

**Files:**
- Create: `server/controllers/projectController.js`
- Create: `server/routes/projectRoutes.js`
- Create: `server/controllers/taskController.js`
- Create: `server/routes/taskRoutes.js`

**Step 1: Implement Project Create/List/Update/Delete**
**Step 2: Implement Task Create/List/Update/Delete within Projects**
**Step 3: Implement Task Status/Priority updates**
**Step 4: Commit**

### Task 5: Frontend - Redux Toolkit & RTK Query Setup

**Files:**
- Create: `client/src/store/index.js`
- Create: `client/src/services/api.js`
- Create: `client/src/features/authSlice.js`

**Step 1: Setup Redux Store**
**Step 2: Setup RTK Query API service (base query with auth headers)**
**Step 3: Setup Auth Slice for local session management**
**Step 4: Commit**

### Task 6: Frontend - Design System & Layout

**Files:**
- Create: `client/src/index.css` (Premium Tokens)
- Create: `client/src/components/Layout/Sidebar.jsx`
- Create: `client/src/components/Layout/Navbar.jsx`
- Create: `client/src/components/Layout/DashboardLayout.jsx`

**Step 1: Define CSS Variables (Gradients, Glassmorphism, Dark Colors)**
**Step 2: Create Navigation components**
**Step 3: Create responsive Layout wrapper**
**Step 4: Commit**

### Task 7: Frontend - Auth Pages (Login/Signup)

**Files:**
- Create: `client/src/pages/Auth/Login.jsx`
- Create: `client/src/pages/Auth/Signup.jsx`

**Step 1: Build Login page with premium design**
**Step 2: Build Signup page**
**Step 3: Connect to Auth API**
**Step 4: Commit**

### Task 8: Frontend - Dashboard Overview

**Files:**
- Create: `client/src/pages/Dashboard/Overview.jsx`
- Create: `client/src/components/Dashboard/StatCard.jsx`
- Create: `client/src/components/Dashboard/ProjectList.jsx`

**Step 1: Build Bento-style Stat Cards**
**Step 2: Build Project Overview list**
**Step 3: Implement basic animations**
**Step 4: Commit**

### Task 9: Frontend - Project Management & Tasks

**Files:**
- Create: `client/src/pages/Projects/ProjectDetails.jsx`
- Create: `client/src/components/Tasks/KanbanBoard.jsx`
- Create: `client/src/components/Tasks/TaskCard.jsx`

**Step 1: Build Project Details page**
**Step 2: Implement Kanban board for tasks**
**Step 3: Implement Task creation/editing modals**
**Step 4: Commit**

### Task 10: Final Polish & Deployment Prep

**Files:**
- Modify: `README.md`
- Create: `server/seed.js` (Optional demo data)

**Step 1: Review UX/UI for "Wow" factor**
**Step 2: Ensure error handling is robust**
**Step 3: Final documentation**
**Step 4: Commit**
