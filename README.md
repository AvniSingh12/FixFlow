# FixFlow – Task & Issue Management Application

FixFlow is a full-stack task management application built using the MERN stack. It provides a responsive dashboard that allows users to create, view, update, search, filter and delete tasks while tracking their status, priority and category.

## Features

- Create, edit and delete tasks.
- Track task status: Pending, In Progress and Completed.
- Assign priority: Low, Medium and High.
- Organize tasks by category.
- Search tasks by title, description and category.
- Filter tasks by status.
- Dashboard statistics for total, pending, in-progress and completed tasks.
- Responsive interface for desktop and mobile.
- MongoDB persistence using Mongoose.
- Backend input validation and centralized error handling.
- RESTful API architecture.
- Automated backend tests using Node.js test runner and Supertest.
- MongoDB integration testing for real database persistence.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Testing and Development
- Node.js built-in test runner
- Node.js Assert module
- Supertest
- Git and GitHub
- Visual Studio Code
- CodeZero (AI-assisted development)

## Project Structure

```text

FixFlow/
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── tests/
│   │   ├── task.integration.test.js
│   │   └── task.test.js
│   ├── server.js
│   ├── package-lock.json
│   └── package.json
├── screenshots/
│   ├── Mobile Overview 1.png
│   ├── Mobile Overview 2.png
│   ├── Mobile Overview 3.png
│   ├── My Profile.png
│   ├── My Tasks.png
│   └── Overview.png
├── .env.example
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/AvniSingh12/FixFlow.git
cd FixFlow
```

### 2. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

**Important:** Never commit your actual `.env` file or expose database credentials publicly.

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Start the backend server

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/`

### 5. Install frontend dependencies

Open a second terminal from the project root:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local Vite URL displayed in the terminal, normally:

`http://localhost:5173`

## API Documentation

Base URL:

`http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API health status |

### Task Data Fields

- `title`: Required task title, maximum 100 characters.
- `description`: Optional task description, maximum 500 characters.
- `status`: Pending, In Progress or Completed.
- `priority`: Low, Medium or High.
- `category`: Task category.
- `dueDate`: Optional due date.

## Testing

Backend automated tests use Node.js's built-in test runner, Node.js assertions and Supertest.

Run the complete test suite:

```bash
cd server
npm test
```

### Current Test Results

**10 tests passed, 0 failed.**

The test suite includes:

- API health check.
- Retrieving all tasks.
- Creating a task.
- Rejecting an empty task title.
- Updating a task.
- Rejecting an invalid task ID.
- Deleting a task.
- Handling unknown routes.
- Rejecting a non-string task title.
- MongoDB integration test covering task creation, retrieval and deletion.

### Testing Approach

- Nine API tests primarily use mocked Mongoose model operations to test endpoint behaviour and validation.
- One integration test connects to MongoDB Atlas and verifies actual task persistence, retrieval and deletion.

The integration test uses a temporary test record and removes it after execution.

### Frontend Production Build

The React frontend was verified using the Vite production build.

- Build command: `npm run build`
- Result: Successful
- Modules transformed: 17
- Build time: 860 ms

## Validation and Error Handling

- Task title is required.
- Task title is limited to 100 characters.
- Description is limited to 500 characters.
- Task status and priority are restricted to predefined values.
- Invalid task IDs are rejected.
- Missing tasks return HTTP 404.
- Mongoose validation and casting errors are handled centrally.
- Unknown routes return HTTP 404.
- API responses use structured JSON with success and error messages.

## Screenshots

### Dashboard Overview
![FixFlow Dashboard](screenshots/Overview.png)

### My Tasks
![My Tasks](screenshots/My%20Tasks.png)

### My Profile
![My Profile](screenshots/My%20Profile.png)

### Mobile Responsive Views
![Mobile Overview 1](screenshots/Mobile%20Overview%201.png)
![Mobile Overview 2](screenshots/Mobile%20Overview%202.png)
![Mobile Overview 3](screenshots/Mobile%20Overview%203.png)

## Current Limitations

- Authentication and authorization are not implemented.
- Profile information is displayed locally and is not connected to a user account.
- Settings currently include a session-based compact-view preference.
- The frontend currently uses a local API URL.
- Deployment configuration has not yet been implemented.
- Automated API tests primarily use mocked database operations; only the dedicated integration test uses a live MongoDB connection.

## AI-Assisted Development

CodeZero was used as an AI-assisted development and code-review tool during the development of FixFlow.

### Activity 1 — Backend Code Review and Validation

- Used CodeZero to review `server/controllers/taskController.js`.
- Reviewed suggestions for safer search handling and update-payload validation.
- CodeZero helped modify the controller to escape regular-expression special characters in search queries and reject empty or unsupported update payloads.
- Independently reviewed the changes and ran API validation checks.
- Executed the complete backend test suite, including the MongoDB integration test.

**Outcome:** All 10 backend tests passed with 0 failures.

AI-generated suggestions were reviewed, and the resulting changes were independently tested before being retained.

## Author

**Avni Singh**

B.Tech – Computer Science and Engineering (Data Science)

GitHub: [AvniSingh12](https://github.com/AvniSingh12)
