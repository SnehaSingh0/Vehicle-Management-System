# Vehicle Management System

A simple Vehicle Management System built using HTML, CSS, JavaScript, Node.js and Express.js. The application allows users to manage vehicle records through a web interface and REST APIs.

## Features

- Add new vehicle records.
- View all registered vehicles.
- Search and retrieve vehicle details.
- Update existing vehicle information.
- Delete vehicle records.
- Store vehicle data in a JSON file.
- REST API integration using Express.js.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js

**Data Storage**
- JSON file (`vehicles.json`)

## Project Structure

```text
Vehicle Management System/
│
├── .gitignore
├── README.md
│
└── server/
    ├── public/
    │   ├── index.html
    │   ├── style.css
    │   └── script.js
    │
    ├── server.js
    ├── vehicles.json
    ├── package.json
    └── package-lock.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/SnehaSingh0/Vehicle-Management-System.git
```

### 2. Navigate to the project folder

```bash
cd Vehicle-Management-System/server
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server.js
```

### 5. Open the application

Open your browser and visit:

```text
http://localhost:5000
```

## REST API

The backend provides REST API endpoints to perform vehicle management operations.

| HTTP Method | Operation |
|---|---|
| GET | Retrieve vehicle records |
| POST | Add a vehicle |
| PUT | Update vehicle information |
| DELETE | Delete a vehicle |

The API uses JSON for request and response data.

## Learning Objectives

This project demonstrates:

- Frontend development using HTML, CSS and JavaScript.
- Backend development using Node.js.
- REST API development using Express.js.
- HTTP methods and status codes.
- JSON data handling.
- Client-server communication.

## Author

**Sneha Singh**

GitHub: [SnehaSingh0](https://github.com/SnehaSingh0)
