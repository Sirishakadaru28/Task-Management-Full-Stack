# Task Management Backend

Spring Boot REST API backend for the Task Management Application.

## Technologies
- Java 17
- Spring Boot
- Spring Data JPA / Hibernate
- MySQL
- Maven
- REST API

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/tasks` | Retrieve all tasks |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/{id}` | Update a task/status |
| DELETE | `/tasks/{id}` | Delete a task |

## Setup

1. Install Java 17 and MySQL.
2. Open `src/main/resources/application.properties`.
3. Replace `YOUR_MYSQL_PASSWORD` with your local MySQL password.
4. Start MySQL.
5. Run the Spring Boot application.
6. The API runs at `http://localhost:8080/tasks`.

The database `task_manager` and the `tasks` table are created/updated automatically through Hibernate configuration.

## Frontend Compatibility

This API matches the frontend `app.js`, which calls `http://localhost:8080/tasks`.
