# Jobs.ge Clone - Job Board Platform

A comprehensive job board application with company registration, job posting, user applications, and admin management.

## Features

### User Roles
- **Default User**: Browse jobs, upload CV, apply for positions
- **Company**: Register, post jobs, manage applications, receive notifications
- **Admin**: Approve companies, verify job postings, manage platform

### Key Features
1. **Authentication & Authorization** - JWT-based with role-based access control
2. **Job Management** - Post vacancies (pending approval), edit, delete
3. **Job Search** - Filter by category, location, salary range, search text
4. **Applications** - Users apply with PDF CVs, companies review applications
5. **Email Notifications** - Companies notified when users apply
6. **File Storage** - AWS S3 integration for CV uploads
7. **Admin Panel** - Dashboard for managing companies and vacancies

## Tech Stack

### Backend
- **Framework**: NestJS with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT
- **Email**: Nodemailer
- **File Storage**: AWS S3
- **Validation**: class-validator

### Frontend
- **Framework**: React with TypeScript
- **State Management**: Redux Toolkit
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Routing**: React Router v6

## Project Structure

```
finals/
├── backend/           # NestJS backend application
│   ├── src/
│   ├── .env.example
│   └── package.json
├── frontend/          # React frontend application
│   ├── src/
│   └── package.json
└── docker-compose.yml # Docker setup for MongoDB
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB
- AWS S3 bucket (for file uploads)

### Installation

#### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run start:dev
```

#### Frontend
```bash
cd frontend
npm install
npm start
```

### Environment Variables

See `.env.example` files in backend and frontend directories.

## Setup Instructions

1. Clone the repository
2. Install backend and frontend dependencies
3. Configure environment variables
4. Start MongoDB service
5. Run backend server (`npm run start:dev`)
6. Run frontend application (`npm start`)

Visit `http://localhost:3000` for the frontend and `http://localhost:3001` for the API.

## API Documentation

API endpoints are organized by feature:
- `/api/auth` - Authentication and registration
- `/api/users` - User profile
- `/api/companies` - Company management
- `/api/jobs` - Job postings
- `/api/applications` - Job applications
- `/api/admin` - Admin operations

## Database Schemas

### User
- Email, password, full name, CV (if uploaded)
- Role: user, company, admin
- Profile completeness tracking

### Company
- Email, password, company name, description, logo, approval status
- Contact information, website
- Created dates tracking

### Job Vacancy
- Title, description, category, location, salary range
- Requirements, benefits
- Status: pending, approved, rejected
- Posted by company
- Creation/update dates

### Application
- User reference, job reference
- CV file path
- Submission date
- Status: submitted, reviewed, rejected, accepted

## Development

### Database Setup
MongoDB is required. Use Docker Compose:
```bash
docker-compose up -d
```

### Database Connection
Configure `MONGODB_URI` in backend `.env`:
```
MONGODB_URI=mongodb://localhost:27017/jobs-platform
```

## Contributing

Follow the existing code structure and naming conventions.

## License

MIT
