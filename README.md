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
- Responsive interface for desktop and mobile devices.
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
- MongoDB Atlas
- Mongoose

### Testing and Development
- Node.js built-in test runner
- Node.js Assert module
- Supertest
- Git and GitHub
- Visual Studio Code
- CodeZero with GitHub Copilot CLI

## Project Structure

```text
FixFlow/
│
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
│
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
│
├── screenshots/
│   ├── Mobile Overview 1.png
│   ├── Mobile Overview 2.png
│   ├── Mobile Overview 3.png
│   ├── My Profile.png
│   ├── My Tasks.png
│   └── Overview.png
│
├── .env.example
├── .gitignore
└── README.md
```

*Note: Environment files containing actual credentials, installed dependencies, Git metadata and generated build output are excluded from this structure.*

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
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

### Query Parameters

The GET endpoint supports the following optional query parameters:

| Parameter | Description |
|---|---|
| `status` | Filter tasks by status |
| `priority` | Filter tasks by priority |
| `category` | Filter tasks by category |
| `search` | Search task titles and descriptions |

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

Default values are provided for status, priority and category by the Mongoose schema.

## Testing

Backend automated tests use Node.js's built-in test runner, Node.js assertions and Supertest.

### Run the complete test suite

From the server directory:

```bash
npm test
```

### Current Test Results

**14 tests passed, 0 failed.**

The test suite covers:

- API health check.
- Retrieving all tasks.
- Searching with regular-expression special characters.
- Creating a task.
- Rejecting an empty task title.
- Rejecting a non-string task title.
- Updating an existing task.
- Rejecting empty update bodies.
- Rejecting missing update bodies.
- Rejecting unsupported update fields.
- Rejecting invalid task IDs.
- Deleting a task.
- Handling unknown routes.
- MongoDB integration testing.

### Testing Approach

- Thirteen API tests primarily use mocked Mongoose model operations to verify endpoint behaviour, validation, search handling and error responses.
- One MongoDB integration test connects to MongoDB Atlas and verifies actual task creation, retrieval, updating and deletion.
- The integration test uses a temporary test record and removes it after execution.

The MongoDB integration test requires a valid database connection configured through the root `.env` file.

### Frontend Production Build

The React frontend was verified using the Vite production build.

- Build command: `npm run build`
- Result: Successful
- Modules transformed: 17

## Validation and Error Handling

- Task title is required.
- Task title is limited to 100 characters.
- Description is limited to 500 characters.
- Task status and priority are restricted to predefined values.
- Empty and unsupported update payloads are rejected.
- Search input is escaped before being used in regular expressions.
- Invalid task IDs are rejected.
- Missing tasks return HTTP 404.
- Mongoose validation and casting errors are handled centrally.
- Unknown routes return HTTP 404.
- API responses use structured JSON with success and error messages.
- Frontend API response handling checks HTTP status and safely parses response bodies.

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
- The frontend form does not currently expose the optional due-date field.
- Deployment configuration has not yet been implemented.
- Automated API tests primarily use mocked database operations; only the dedicated integration test uses a live MongoDB connection.

## AI-Assisted Development

CodeZero, using GitHub Copilot CLI, was used as an AI-assisted development and code-review tool during FixFlow development. Proposed changes were reviewed and independently verified before being retained.

### Activity 1 — Backend Code Review and Validation

- Used CodeZero to inspect `server/controllers/taskController.js`.
- Reviewed recommendations for safer search handling and update-payload validation.
- Applied regular-expression escaping for search queries.
- Added validation to reject empty or unsupported update payloads.
- Independently ran the backend test suite and MongoDB integration test.

**Outcome:** Backend search handling and update validation were improved. The expanded backend test suite subsequently passed all 14 tests.

### Activity 2 — Frontend API Response Handling

- Used CodeZero to review API response handling in `client/src/App.jsx`.
- Added a shared `readApiResponse()` helper to read and parse API responses safely.
- Applied the helper to GET, POST, PUT and DELETE requests.
- Independently verified the frontend production build.
- Manually tested task creation, editing, status updates, searching, filtering and deletion.

**Outcome:** The production build succeeded, and all manually tested task-management workflows worked correctly.

### Activity 3 — Automated Regression Testing

- Used CodeZero to identify missing test coverage in the backend controller.
- Added tests for regular-expression special characters in search queries.
- Added tests for empty, missing and unsupported update payloads.
- Strengthened assertions for valid task updates and Mongoose update options.
- Extended the MongoDB integration test to verify that updated task values persist in the database.
- Reviewed the test changes and independently ran the complete backend test suite.

**Outcome:** The expanded backend test suite passed all 14 tests with zero failures, including the MongoDB integration test.

### Independent Verification

AI-generated suggestions were reviewed before application. Build results, automated tests, database integration and user-facing functionality were independently checked rather than assuming generated code was correct.

## Author

**Avni Singh**

B.Tech – Computer Science and Engineering (Data Science)

GitHub: [AvniSingh12](https://github.com/AvniSingh12)

Project Repository: [FixFlow](https://github.com/AvniSingh12/FixFlow)