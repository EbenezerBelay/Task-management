# Task Management Application

A full-stack task management application for creating, viewing, updating, deleting, and searching tasks. The project uses React for the frontend, Node.js and Express for the REST API, and MongoDB for persistent storage.

## Features

- View all tasks in an organized table.
- Add tasks with a title, description, and due date.
- Edit task details.
- Mark tasks as pending or completed.
- Delete tasks from the database.
- Search tasks by title.

## Technologies Used

- React.js
- Functional components
- `useState` and `useEffect`
- Fetch API
- Node.js
- Express.js
- MongoDB
- Mongoose
- Vite

## Project Structure

```text
.
|-- backend
|   |-- models
|   |   `-- Task.js
|   |-- routes
|   |   `-- taskRoutes.js
|   |-- .env.example
|   |-- package.json
|   `-- server.js
|-- front
|   |-- src
|   |   |-- App.css
|   |   |-- App.jsx
|   |   `-- main.jsx
|   |-- index.html
|   `-- package.json
`-- README.md
```

## MongoDB Setup

Create a MongoDB database locally or with MongoDB Atlas. Do not commit real usernames, passwords, or connection strings to GitHub.

1. Copy `backend/.env.example` to `backend/.env`.
2. Add your MongoDB connection string:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/task_manager
PORT=5001
```

For MongoDB Atlas, use a URI like:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/task_manager
```

## Database Schema

Collection: `tasks`

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | String | Yes | Short task heading. |
| `description` | String | Yes | Details about the task. |
| `status` | String | Yes | Either `Pending` or `Completed`. Defaults to `Pending`. |
| `dueDate` | Date | Yes | Deadline for the task. |
| `createdAt` | Date | Auto | Date the task was created. |
| `updatedAt` | Date | Auto | Date the task was last updated. |

There are no relationships with other collections in this version.

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5001`.

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/tasks` | Get all tasks. Supports `?search=title`. |
| `POST` | `/api/tasks` | Create a task. |
| `PUT` | `/api/tasks/:id` | Update a task. |
| `DELETE` | `/api/tasks/:id` | Delete a task. |

## Frontend Setup

```bash
cd front
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

If your backend URL changes, create `front/.env` and set:

```env
VITE_API_URL=http://localhost:5001/api/tasks
```

## Usage

1. Start MongoDB.
2. Start the backend server.
3. Start the frontend development server.
4. Open the frontend in your browser.
5. Use the form to add tasks, the search box to find tasks by title, the edit button to update tasks, the status button to mark completion, and the delete button to remove tasks.

## Screenshots

Add screenshots to a `screenshots` folder before submission. Recommended screenshots:

- Task list view showing pending and completed tasks.
- Add task form.
- Edit task mode.
- Search results.

Example:

```md
![Task list](screenshots/task-list.png)
```

## Short Project Explanation

This application helps users organize their work by keeping tasks in a central list with clear deadlines and completion status. It solves the common problem of tracking what needs to be done, what has been completed, and how to quickly find a specific task.

The main challenge was keeping the interface simple while still supporting full CRUD behavior. This was solved by using one reusable form for both adding and editing tasks, and by keeping backend routes focused around a single `Task` model.

## GitHub Submission

Create a public GitHub repository, push this source code, and include the repository link in your assignment submission. Use meaningful commits such as:

- `Initialize task management project`
- `Add Express task API`
- `Build React task dashboard`
- `Document setup and MongoDB schema`
