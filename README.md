# Bookstore API

RESTful Bookstore API built with Express and TypeScript using an n-layered architecture.

## Features

- CRUD operations for books
- Filter books by genre
- Calculate the total discounted price for all books in a genre
- Input validation and centralised error handling
- Unit tests

## Architecture

The application follows a layered design:

- Domain: entity and repository contracts
- Application: business logic and use-case orchestration
- Infrastructure: in-memory repository implementation
- Presentation: routes, controllers, request validation, and middleware
- Shared: reusable error types

## Tech Stack

- Node.js
- Express
- TypeScript
- Jest

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run in development mode

```bash
npm run dev
```

The API starts on port `3000` by default.

### 3. Build for production

```bash
npm run build
```

### 4. Run the compiled app

```bash
npm start
```

### 5. Run tests

```bash
npm test
```

## API Endpoints

### Health

- `GET /health`

### Books

- `POST /books`
- `GET /books`
- `GET /books?genre=Fiction`
- `GET /books/:id`
- `PUT /books/:id`
- `DELETE /books/:id`
- `GET /books/discounted-price?genre=Fiction&discount=10`

## Request and Response Examples

### Create a book

Request:

```http
POST /books
Content-Type: application/json

{
  "title": "1984",
  "author": "George Orwell",
  "genre": "Fiction",
  "price": 75,
  "publishedYear": 1949,
  "inStock": true
}
```

```shell
curl -X POST http://localhost:3000/books -H "Content-Type: application/json" -d '{"title":"1984","author":"George Orwell","genre":"Fiction","price":75, "publishedYear": 1949, "inStock": true}'
```

Response:

```json
{
  "id": 1,
  "title": "1984",
  "author": "George Orwell",
  "genre": "Fiction",
  "price": 75,
  "publishedYear": 1949,
  "inStock": true
}
```

### Read a book's information

### *Get all books*
Request:

```http
GET /books
```

```shell
curl http://localhost:3000/books
```

Response:
```json
[
  {
    "id":1,
    "title":"1984",
    "author":"George Orwell",
    "genre":"Fiction",
    "price":75,
    "publishedYear": 1949,
    "inStock": true
  }
]
```


### *List books by genre*

Request:

```http
GET /books?genre=Fiction
```

```shell
curl "http://localhost:3000/books?genre=Fiction"
```

Response:
```json
[
  {
    "id":1,
    "title":"1984",
    "author":"George Orwell",
    "genre":"Fiction",
    "price":75,
    "publishedYear": 1949,
    "inStock": true
  }
]
```

### *Get a book by ID*

Request:

```http
GET /books/1
```

```shell
curl http://localhost:3000/books/1
```

Response:
```json
{
  "id":1,
  "title":"1984",
  "author":"George Orwell",
  "genre":"Fiction",
  "price":75,
  "publishedYear": 1949,
  "inStock": true
}
```



### Edit a book

Request:

```http
PUT /books/1
Content-Type: application/json

{
  "price": 70,
  "inStock": false
}
```

```shell
curl -X PUT http://localhost:3000/books/1 -H "Content-Type: application/json" -d '{"price":70,"inStock":false}'
```

Response:

```json
{
  "id": 1,
  "title": "1984",
  "author": "George Orwell",
  "genre": "Fiction",
  "price": 70,
  "publishedYear": 1949,
  "inStock": false
}
```

### Delete a book

Request:

```http
DELETE /books/1
```

```shell
curl -X DELETE http://localhost:3000/books/1
```


### Calculate discounted price by genre

Request:

```http
GET /books/discounted-price?genre=Fiction&discount=10
```

```shell
curl "http://localhost:3000/books/discounted-price?genre=Fiction&discount=10"
```

Response:

```json
{
  "genre": "Fiction",
  "discount_percentage": 10,
  "total_discounted_price": 112.5
}
```

## Validation Rules

- `id` must be a positive integer
- `title`, `author`, and `genre` must be non-empty strings
- `price` must be a non-negative number
- `publishedYear` must be an integer when provided
- `inStock` must be a boolean when provided
- `discount` must be a number between `0` and `100`

## Error Responses

Validation and application errors return JSON in this format:

```json
{
  "message": "Human-readable error message"
}
```

Common examples:

### Invalid request payload

Status: `400 Bad Request`

```json
{
  "message": "title must be a non-empty string."
}
```

### Resource not found

Status: `404 Not Found`

```json
{
  "message": "Book with id 999 not found."
}
```

### Unknown route

Status: `404 Not Found`

```json
{
  "message": "Route not found."
}
```

### Unexpected server error

Status: `500 Internal Server Error`

```json
{
  "message": "An unexpected error occurred."
}
```

## Notes

- Data is stored in memory for this assignment, so restarting the server resets the inventory.
- The implementation is intentionally structured so the repository can be replaced later with a database-backed implementation.