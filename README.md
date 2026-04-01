# Sports Inventory Management System

A full-stack web application for managing sports equipment in schools.

## Features

- User authentication with role-based access (Admin, Teacher, Student)
- Inventory management (add, edit, delete, search)
- Borrowing system (borrow and return items)
- Real-time status tracking (available, borrowed, damaged)
- Responsive UI with React

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, JWT
- **Frontend**: React, Axios, React Router
- **Database**: MongoDB

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env` file and update `MONGO_URI` and `JWT_SECRET`

4. Start MongoDB (if using local):
   ```bash
   mongod
   ```

5. Seed the database with sample data:
   ```bash
   npm run seed
   ```

6. Start the backend server:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The app will run on `http://localhost:5173`

### Usage

1. Register a new user or use seeded accounts:
   - Admin: admin@example.com / password
   - Teacher: teacher@example.com / password
   - Student: student@example.com / password

2. Login and access the dashboard.

3. Admins and teachers can add/edit/delete inventory items.

4. All users can borrow available items and view their borrowings.

## API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/inventory` - Get all inventory
- `POST /api/inventory` - Add new item (admin/teacher)
- `PUT /api/inventory/:id` - Update item (admin/teacher)
- `DELETE /api/inventory/:id` - Delete item (admin)
- `POST /api/borrowing` - Borrow item
- `PUT /api/borrowing/:id/return` - Return item

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create a Pull Request

## License

MIT License