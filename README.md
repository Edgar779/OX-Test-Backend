OX GROUP NestJS Backend Test Task
Description

This is a minimal NestJS backend project using Prisma ORM, JWT authentication, DTO validation, and integration with external OX API.
It supports user login with OTP, company registration, and fetching products.

Setup

Clone the repository

git clone <your-repo-url>
cd ox-test-backend


Install dependencies

npm install


Create .env file

Create a .env file in the project root with at least:

DATABASE_URL="file:./prisma/dev.db"
JWT_SECRET="your_super_secret_key_here"


The DATABASE_URL points to your local SQLite database.
The JWT_SECRET is used to sign and verify JWT tokens. Keep it secret and never commit .env to GitHub.

Run Prisma migrations and generate client

npx prisma migrate dev --name init
npx prisma generate

Run the project
Development mode
npm run start:dev

Production mode
npm run start:prod

API Endpoints
Endpoint	Method	Description
/auth/login	POST	Login with email, generates OTP
/auth/verify	POST	Verify OTP, returns JWT token
/register-company	POST	Register company (requires token & subdomain in body)
/companies/:id	DELETE	Delete company (admin only)
/products	GET	Fetch products from OX API (manager only)
Swagger Documentation

The project provides Swagger UI for easy API testing:

http://localhost:3000/api
