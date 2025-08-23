# Portfolio Website

A modern portfolio website built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- Modern and responsive design using Material-UI
- Smooth animations with Framer Motion
- Contact form with backend integration
- Project showcase with filtering options
- About section with skills display
- MongoDB database integration
- RESTful API backend

## Prerequisites

- Node.js (v14 or higher)
- MongoDB installed and running locally
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install all dependencies (frontend and backend):
```bash
npm run install:all
```

Or install them separately:
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

4. Create a `.env` file in the backend directory:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

## Running the Application

### Option 1: Run both frontend and backend simultaneously
```bash
npm run dev
```

### Option 2: Run them separately
1. Start the backend server:
```bash
npm run dev:backend
```

2. In a new terminal, start the frontend development server:
```bash
npm run dev:frontend
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
portfolio/
  ├── frontend/           # React frontend application
  │   ├── public/         # Static assets
  │   ├── src/            # React source code
  │   │   ├── components/ # Reusable components
  │   │   ├── pages/      # Page components
  │   │   ├── App.js      # Main App component
  │   │   └── index.js    # Entry point
  │   ├── package.json    # Frontend dependencies
  │   └── .gitignore      # Frontend-specific ignores
  ├── backend/            # Node.js backend server
  │   ├── server.js       # Express server
  │   └── package.json    # Backend dependencies
  ├── package.json        # Root project configuration
  ├── .gitignore          # Root project ignores
  └── README.md           # Project documentation
```

## Technologies Used

- Frontend:
  - React.js
  - Material-UI
  - Framer Motion
  - React Router
  - Axios

- Backend:
  - Node.js
  - Express.js
  - MongoDB
  - Mongoose
  - Cors
  - Morgan

## Contributing

Feel free to submit issues and enhancement requests.
