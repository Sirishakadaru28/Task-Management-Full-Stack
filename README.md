# Task Management Full-Stack Application

A full-stack Task Management web application that enables users to create, view, update, complete, and delete tasks using a responsive frontend integrated with a Spring Boot REST API and MySQL database.

## Features

- Create and manage tasks
- View all available tasks
- Mark tasks as completed
- Delete tasks
- RESTful API integration
- Persistent task storage using MySQL
- Responsive and user-friendly interface
- Full CRUD functionality

## Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- REST API
- Maven

### Database
- MySQL

## Project Structure

    Task-Management-Full-Stack-App/
    │
    ├── task-frontend/
    │   ├── index.html
    │   ├── style.css
    │   └── app.js
    │
    ├── task-management-backend/
    │   ├── pom.xml
    │   ├── README.md
    │   └── src/
    │       └── main/
    │           ├── java/
    │           │   └── com/taskmanager/
    │           │       ├── TaskManagerApplication.java
    │           │       ├── controller/
    │           │       │   └── TaskController.java
    │           │       ├── model/
    │           │       │   └── Task.java
    │           │       └── repository/
    │           │           └── TaskRepository.java
    │           │
    │           └── resources/
    │               └── application.properties
    │
    ├── README.md
    └── LICENSE

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Retrieve all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/{id}` | Update a task or its status |
| DELETE | `/tasks/{id}` | Delete a task |

## How to Run the Project

### 1. Configure MySQL

Make sure MySQL Server is running.

Open:

    task-management-backend/src/main/resources/application.properties

Configure your local MySQL username and password.

Do not commit your real database password to GitHub.

### 2. Run the Backend

Open the `task-management-backend` folder in IntelliJ IDEA or another Java IDE.

Run:

    TaskManagerApplication.java

The Spring Boot backend will start on:

    http://localhost:8080

### 3. Run the Frontend

Open:

    task-frontend/index.html

in your browser.

The frontend communicates with the backend using:

    http://localhost:8080/tasks

## CRUD Operations

The application supports:

- **Create** — Add new tasks
- **Read** — Display existing tasks
- **Update** — Mark or update tasks
- **Delete** — Remove tasks

## Learning Outcomes

This project demonstrates practical implementation of:

- Full-stack web development
- Java backend development
- Spring Boot REST APIs
- CRUD operations
- Spring Data JPA and Hibernate
- MySQL database integration
- Frontend-to-backend communication using JavaScript Fetch API

## Author

**Sirisha Kadaru**

## License

This project is licensed under the MIT License.
