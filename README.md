# Backend API - Full Stack Web Application

A RESTful API built with Node.js, Express, and MongoDB for user authentication and dashboard management.

## Features

- User authentication (Login/Register)
- JWT-based authorization
- MongoDB database integration
- RESTful API endpoints
- CORS enabled
- Secure password hashing with bcrypt

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Environment Variables**: dotenv

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- npm or yarn package manager

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| `JWT_SECRET` | Secret key for JWT signing | `your-secret-key-here` |
| `PORT` | Server port number | `5000` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3000` |

## Running Locally

### Development Mode (with auto-restart):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication Routes (`/api/auth`)

#### POST `/api/auth/register`
Register a new user
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### POST `/api/auth/login`
Login existing user
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET `/api/auth/me`
Get current user (requires authentication)
- Headers: `Authorization: Bearer <token>`

### Dashboard Routes (`/api/dashboard`)

All dashboard routes require authentication.

#### GET `/api/dashboard/leads`
Get all leads
- Headers: `Authorization: Bearer <token>`

#### GET `/api/dashboard/tasks`
Get all tasks
- Headers: `Authorization: Bearer <token>`

#### GET `/api/dashboard/users`
Get all users
- Headers: `Authorization: Bearer <token>`

### Health Check

#### GET `/api/health`
Check server status
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## Database Seeding

To seed the database with test users:

```bash
node scripts/seedUsers.js
```

Default test credentials:
- Email: `test@example.com`
- Password: `password123`

## Project Structure

```
backend/
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── models/
│   └── User.js              # User model schema
├── routes/
│   ├── auth.js              # Authentication routes
│   └── dashboard.js         # Dashboard routes
├── scripts/
│   ├── seedUsers.js         # Database seeding script
│   ├── checkUsers.js        # Check database users
│   └── testLogin.js         # Test login functionality
├── .env                     # Environment variables (not in git)
├── .gitignore              # Git ignore file
├── package.json            # Dependencies and scripts
├── server.js               # Main application entry point
└── vercel.json             # Vercel deployment config
```

## Deployment to Vercel

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Deploy
```bash
vercel
```

### 4. Set Environment Variables in Vercel

Via CLI:
```bash
vercel env add MONGODB_URI
vercel env add JWT_SECRET
vercel env add NODE_ENV
vercel env add FRONTEND_URL
```

Or via Vercel Dashboard:
1. Go to your project settings
2. Navigate to Environment Variables
3. Add all required variables

### 5. Deploy to Production
```bash
vercel --prod
```

## Security Notes

- Never commit `.env` file to version control
- Use strong JWT secrets in production
- Keep MongoDB credentials secure
- Use MongoDB Atlas IP whitelist in production
- Enable HTTPS in production
- Set appropriate CORS origins

## Testing

Test the API endpoints using:
- Postman
- cURL
- Thunder Client (VS Code extension)

Example cURL request:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB URI is correct
- Check network access in MongoDB Atlas
- Ensure IP address is whitelisted

### Port Already in Use
```bash
lsof -ti:5000 | xargs kill -9
```

### JWT Token Issues
- Verify JWT_SECRET is set
- Check token expiration (24h default)
- Ensure Bearer token format in headers

## License

ISC

## Author

Full Stack Web Application Team
