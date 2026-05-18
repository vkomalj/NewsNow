# NewsNow Backend (NewsNow_BE)

## Overview
This is the backend service for the NewsNow application. It provides the RESTful API to manage users, authentication, news feeds (RSS parsing), and more. The application is built using Node.js, Express, and TypeScript.

## Tech Stack
* **Runtime**: Node.js
* **Framework**: Express.js
* **Language**: TypeScript
* **Authentication**: JSON Web Tokens (JWT) & bcrypt
* **Documentation**: Swagger (OpenAPI)
* **Other Utilities**: `rss-parser`, `axios`, `cors`

## Prerequisites
* Node.js (v18 or higher recommended)
* npm or yarn

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Environment Variables
Ensure your `.env` file in the root directory contains the necessary environment variables.
```env
DATABASE_URL="your_database_connection_url"
# Add other required variables like JWT_SECRET, PORT, etc.
```

### 3. Running the Application
**Development Mode:**
Runs the server with hot-reloading using `ts-node-dev`.
```bash
npm run dev
```

**Production Mode:**
First, build the TypeScript code into JavaScript, then start the server.
```bash
npm run build
npm run start
```

## API Documentation
The API endpoints are documented using Swagger UI. Once the server is running, you can access the interactive documentation by navigating to the designated swagger route (typically `/api-docs`).

## Docker Support
This project contains a `Dockerfile` for easy containerization.
To build the image:
```bash
docker build -t newsnow-be .
```

## Project Structure
* `/src`: Contains the TypeScript source code (routes, controllers, services, utilities).
* `/api`: Additional API-related configurations or serverless functions if applicable.
* `dist/`: Output directory for compiled JavaScript (created after build).
