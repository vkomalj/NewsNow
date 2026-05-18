# NewsNow

NewsNow is a full-stack web application with a modern React frontend and a Node.js/Express backend.

## Project Structure

This repository is a monorepo containing two main directories:

- `NewsNow_FE/` - The frontend application
- `NewsNow_BE/` - The backend API server

## 💻 Tech Stack

### Frontend (`NewsNow_FE`)
- **Framework:** React 19 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS + PostCSS
- **Icons:** Lucide React

### Backend (`NewsNow_BE`)
- **Runtime:** Node.js
- **Framework:** Express
- **Language:** TypeScript
- **Database ORM:** Prisma
- **Utilities:** RSS Parser, bcrypt, jsonwebtoken, axios
- **API Documentation:** Swagger (swagger-jsdoc, swagger-ui-express)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- Database (PostgreSQL/MySQL/SQLite as configured in your Prisma schema)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd NewsNow_BE
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file with necessary environment variables (e.g., `DATABASE_URL`, `JWT_SECRET`).
4. Generate Prisma client (if applicable):
   ```bash
   npx prisma generate
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
   The backend should now be running (typically on `http://localhost:5000`).

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd NewsNow_FE
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Ensure your frontend `.env` is configured correctly (e.g., `VITE_API_URL=http://localhost:5000`).
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will be accessible in your browser.

## 📜 Scripts Overview

### Frontend
- `npm run dev`: Starts the Vite development server.
- `npm run build`: Compiles TypeScript and builds for production.
- `npm run lint`: Runs ESLint.
- `npm run preview`: Previews the production build locally.

### Backend
- `npm run dev`: Starts the server in development mode using `ts-node-dev`.
- `npm run build`: Compiles TypeScript code to JavaScript.
- `npm start`: Starts the production server from the `dist` directory.

## 🤝 Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request
