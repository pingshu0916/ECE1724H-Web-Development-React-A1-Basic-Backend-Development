# Assignment 1: Basic Backend Development

## Overview
This project is a RESTful API for managing academic papers. It allows users to create, retrieve, update, and delete paper metadata using Express.js with SQLite as the database. The API supports input validation and error handling for efficient data retrieval.

## Features
- RESTful API implementation with Express.js
- SQLite database for data storage
- CRUD operations for managing paper records
- Input validation middleware
- Error handling for invalid requests

## Installation
- Node.js (>= 14.x recommended)
- npm (>= 6.x recommended)

## Project Structure
```
project-root/
│── src/
│   ├── server.js        # Main server file
│   ├── routes.js        # API routes
│   ├── database.js      # SQLite database setup
│   ├── middleware.js    # Validation and error handling middleware
│── tests/
│   ├── sample.test.js      # API test cases
│── package.json         # Project dependencies and scripts
│── README.md            # Project documentation
```

## Setup
1. Install dependencies:
   ```sh
   npm install
   ```
2. Initialize the database:
   ```sh
   node database.js
   ```
3. Start the server on local:
   ```sh
   npm run dev
   ```
   The API will be available at `http://localhost:3000/api`.

## API Endpoints

### 1. Create a Paper
**POST** `/api/papers`
- Request Body:
  ```json
  {
    "title": "Example Paper",
    "authors": "John Doe, Jane Smith",
    "published_in": "ICSE 2024",
    "year": 2024
  }
  ```
- Response:
  ```json
  {
    "id": 1,
    "title": "Example Paper",
    "authors": "John Doe, Jane Smith",
    "published_in": "ICSE 2024",
    "year": 2024,
    "created_at": "2025-01-19T10:30:00.000Z",
    "updated_at": "2025-01-19T10:30:00.000Z"
  }
  ```

### 2. Retrieve Papers
**GET** `/api/papers`
- Query Parameters:
  - `year` (integer, optional)
  - `published_in` (string, optional, case-insensitive match)
  - `limit` (integer, default: 10, max: 100)
  - `offset` (integer, default: 0)
- Response:
  ```json
  [
    {
      "id": 1,
      "title": "Example Paper",
      "authors": "John Doe, Jane Smith",
      "published_in": "ICSE 2024",
      "year": 2024,
      "created_at": "2025-01-19T10:30:00.000Z",
      "updated_at": "2025-01-19T10:30:00.000Z"
    }
  ]
  ```

### 3. Retrieve a Paper by ID
**GET** `/api/papers/:id`
- Response:
  ```json
  {
    "id": 1,
    "title": "Example Paper",
    "authors": "John Doe, Jane Smith",
    "published_in": "ICSE 2024",
    "year": 2024,
    "created_at": "2025-01-19T10:30:00.000Z",
    "updated_at": "2025-01-19T10:30:00.000Z"
  }
  ```

### 4. Update a Paper
**PUT** `/api/papers/:id`
- Request Body (same structure as POST request)
- Response:
  ```json
  {
    "id": 1,
    "title": "Updated Paper Title",
    "authors": "John Doe, Jane Smith",
    "published_in": "IEEE TSE",
    "year": 2024,
    "created_at": "2025-01-19T10:30:00.000Z",
    "updated_at": "2025-01-20T11:00:00.000Z"
  }
  ```

### 5. Delete a Paper
**DELETE** `/api/papers/:id`
- Response:
  ```http
  204 No Content
  ```

## Running Tests
To run the test suite, use:
```sh
npm test -- tests/sample.test.js
```
This will execute automated tests using Jest and Supertest to validate API functionality, input validation, and error handling.