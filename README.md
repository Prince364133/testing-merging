# ProManage - Project Management Dashboard

A premium project management dashboard built with MongoDB, Node.js, and React.

## Features
- **User Auth**: Secure login and registration with JWT.
- **Projects**: Create, manage, and track project status.
- **Tasks**: Kanban-style task management (Coming soon).
- **Dashboard**: Bento-style overview of stats.
- **Premium UI**: Glassmorphism, dark mode, and smooth animations.

## Tech Stack
- **Frontend**: React, Vite, Redux Toolkit, RTK Query, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT.

## Setup

### Prerequisites
- Node.js & pnpm
- MongoDB Atlas account (or local MongoDB)

### Environment Variables
#### Server (`server/.env`)
- `MONGO_URI`: Your MongoDB connection string.
- `JWT_SECRET`: A secret key for JWT.
- `PORT`: Server port (default 6001).
- `CLIENT_URLS`: Comma-separated list of allowed frontend origins.

#### Client (`client/.env`)
- `VITE_API_URL`: Backend API URL (default `http://localhost:6001/api`).

### Running Locally

1. **Install Dependencies**:
   ```bash
   # In root
   pnpm install
   # In server
   cd server && pnpm install
   # In client
   cd client && pnpm install
   ```

2. **Start Server**:
   ```bash
   cd server
   pnpm run dev
   ```

3. **Start Client**:
   ```bash
   cd client
   pnpm run dev
   ```

## Design Aesthetics
- **Dark Mode**: Sleek slate-dark background.
- **Glassmorphism**: Translucent cards with backdrop blur.
- **Gradients**: Indigo to Pink primary accents.
- **Typography**: Outfit font for a modern feel.
