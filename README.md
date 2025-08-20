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

2. Install frontend dependencies:
```bash
npm install
```

3. Install backend dependencies:
```bash
cd backend
npm install
```

4. Create a `.env` file in the backend directory:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
```

## Running the Application

1. Start the backend server:
```bash
cd backend
npm run dev
```

2. In a new terminal, start the frontend development server:
```bash
cd ..
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Project Structure

```
portfolio/
  ├── backend/
  │   ├── server.js
  │   └── package.json
  ├── public/
  ├── src/
  │   ├── components/
  │   │   └── Navbar.js
  │   ├── pages/
  │   │   ├── Home.js
  │   │   ├── About.js
  │   │   ├── Projects.js
  │   │   └── Contact.js
  │   ├── App.js
  │   └── index.js
  ├── package.json
  └── README.md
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
