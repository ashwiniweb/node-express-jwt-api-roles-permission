
# API Testing

## Register

POST /api/auth/register

{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "123456",
  "role": "admin"
}

## Login

POST /api/auth/login

{
  "email": "admin@example.com",
  "password": "123456"
}

## Access Protected APIs

Add Header:

Authorization: YOUR_JWT_TOKEN

## Roles

admin
manager
user
