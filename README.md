
# 🐌 Snail Races

<img width="1883" height="911" alt="Captura de pantalla de 2026-12-04 17-28-04" src="https://github.com/user-attachments/assets/ed4c56e1-2dbd-43a2-aba5-6db99a4ba7da" />

A web application inspired by snail racing and betting games, where users can experience the excitement of virtual snail races.

<img width="1882" height="933" alt="Captura de pantalla de 2026-12-04 17-31-01" src="https://github.com/user-attachments/assets/8f53a772-a07c-4cb7-b307-4d1fb74d9d31" />

Built with **React, TypeScript, Express, and LocalStorage**, this project combines frontend and backend technologies to create an interactive racing and betting experience.

## 🚀 Tech Stack

### Frontend
- **React 19** – User interface development.
- **TypeScript** – Static typing and maintainable code.
- **Vite** – Development server and build tool.
- **Tailwind CSS** – Styling and responsive design.
- **Zustand** – State management.
- **React Router** – Client-side navigation.
- **Recharts** – Data visualization.

### Backend
- **Node.js** – JavaScript runtime.
- **Express 5** – Backend framework.
- **TypeScript** – Type-safe backend development.
- **JWT** – Authentication.
- **Bcrypt** – Password hashing.
- **Zod** – Data validation.
- **Stripe** – Payment integration.
- **Swagger** – API documentation.

## 📁 Project Structure

```text
snail_races/
│
├── backend/          # Express and TypeScript API
│   ├── src/
│   └── package.json
│
├── frontend/         # React application
│   ├── src/
│   └── package.json
│
├── .env.example      # Environment configuration template
├── .gitignore
├── LICENSE
└── README.md
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (included with Node.js)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Zyz7/snail_races.git
```

Navigate to the project directory:

```bash
cd snail_races
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure your environment variables using the root `.env.example` file. Add the required values before starting the server.

Start the development server:

```bash
npm run dev
```

### 3. Configure the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd snail_races/frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The terminal will display the local URL where the frontend is available.

## 🛠️ Available Scripts

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the application for production. |
| `npm run lint` | Runs Oxlint. |
| `npm run preview` | Previews the production build. |

### Backend

| Command | Description |
|---|---|
| `npm run dev` | Starts the backend development server. |
| `npm start` | Starts the backend server. |
| `npm test` | Runs the test suite. |

## 🧪 Backend Testing

The backend uses Vitest as its testing framework and Supertest to test HTTP requests and API endpoints.

The testing environment is configured through vitest.config.ts, using Node.js as the execution environment.

### 🚀 Running Tests

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Run the test suite:

```bash
npm test
```

### 📋 Available Testing Commands

| Command | Description |
|---|---|
| `npm test` | Runs the test suite using Vitest. |
| `npm run test:verbose` | Runs all tests with detailed output.|
| `npm run test:coverage` | Runs tests and generates a code coverage report. |

To generate a code coverage report, execute:

```bash
npm run test:coverage
```

This command uses @vitest/coverage-v8 to measure code coverage.

The coverage report helps identify which parts of the backend are covered by tests and which areas may require additional testing.

## 🎯 Project Goals

Snail Races explores the development of a full-stack web application using modern JavaScript and TypeScript technologies.

The project focuses on:

- Building an interactive frontend with React.
- Developing a REST API with Express.
- Managing application state.
- Working with persistent browser storage.
- Implementing backend authentication and validation.
- Integrating external services.

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for more information.
