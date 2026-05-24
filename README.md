
# Node.js Express JWT RBAC API

Production-ready Node.js + Express.js + MySQL JWT Authentication API with:

- JWT Authentication
- Role Based Access Control (RBAC)
- Permissions
- CRUD APIs
- MySQL
- Sequelize ORM
- Middleware Security

## Roles
- Admin
- Manager
- User

## Features
- Register/Login
- JWT Token Authentication
- Protected Routes
- Role Middleware
- Permission Middleware
- CRUD APIs
- MVC Structure

## Installation

```bash
npm install
```

## Create Database

```sql
CREATE DATABASE node_rbac_api;
```

## Run

```bash
npm start
```

## Default APIs

POST /api/auth/register
POST /api/auth/login

GET /api/users
POST /api/users
PUT /api/users/:id
DELETE /api/users/:id
