<<<<<<< HEAD
﻿# Contacts CRUD Application
=======
# Contacts CRUD Application
>>>>>>> 2788c6f1e102a6fd701e5e36796fc975575a3413

A server-rendered contacts management application built with Node.js, Express, EJS, and MongoDB.

## Features

- User registration and login
- Password hashing with bcrypt
- Session-based authentication
- Create, view, update, and delete contacts
- Contact pagination
- Request validation with express-validator
- MongoDB persistence with Mongoose
- EJS templates and Bootstrap styling
- Custom 404 and 500 error pages

## Tech stack

- Node.js
- Express 5
- MongoDB and Mongoose
- EJS
- Express Session
- bcrypt
- express-validator
- Bootstrap

## Getting started

### Prerequisites

- Node.js 18 or newer
- MongoDB running locally or an accessible MongoDB instance

### Installation

```bash
git clone <your-repository-url>
cd NodeJsPractice
npm install
```

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URL=mongodb://127.0.0.1:27017/contacts-crud
```

Start the development server:

```bash
npm run dev
```

The application is available at [http://localhost:3000](http://localhost:3000).

## Available routes

| Method | Route | Description |
| --- | --- | --- |
| GET | `/register` | Registration page |
| POST | `/register` | Create a user |
| GET | `/login` | Login page |
| POST | `/login` | Authenticate a user |
| GET | `/` | View contacts |
| GET | `/add-contact` | New contact form |
| POST | `/add-contact` | Create a contact |
| GET | `/show-contact/:id` | View one contact |
| GET | `/update-contact/:id` | Edit a contact |
| POST | `/update-contact/:id` | Update a contact |
| GET | `/delete-contact/:id` | Delete a contact |

Contact listing supports pagination through query parameters, for example:

```
http://localhost:3000/?page=2&limit=10
```

## Project structure

```
config/       Database configuration
controller/   Request handlers and validation
models/       Mongoose schemas
routes/       Express routes
views/        EJS pages and partials
public/       CSS and static assets
index.js      Application entry point
```

## Available scripts

- `npm run dev` starts the app with Nodemon.
- `npm test` is currently a placeholder and does not run automated tests.

## Notes

Keep `.env` private and configure production session secrets and secure cookies before deploying.
