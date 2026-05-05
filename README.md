# Student Attendance System

A full-stack web application for managing student attendance using React.js, Node.js, Express.js, and MongoDB.

## Features

- **Real-time Updates**: Instantly update attendance status without page refresh
- **CRUD Operations**: Create, Read, Update, and Delete attendance records
- **Filtering**: Filter attendance records by status (Present, Absent, Late)
- **Responsive Design**: Works on desktop and mobile devices
- **REST API**: Clean API endpoints for attendance management

## Technology Stack

### Frontend
- React.js 18
- Axios for HTTP requests
- Vite for development
- CSS3 for styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS for cross-origin requests

## Project Structure

```
fsd_tut_2/
├── src/
│   ├── components/
│   │   ├── AttendanceList.jsx
│   │   └── AttendanceList.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── seed.js
├── package.json
├── vite.config.js
└── index.html
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed and running)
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

3. Create a `.env` file with the following content:
   ```
   MONGODB_URI=mongodb://localhost:27017/attendance
   PORT=5000
   ```

4. Seed the database with sample data:
   ```bash
   node seed.js
   ```

5. Start the backend server:
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The backend will be running on `http://localhost:5000`

### Frontend Setup

1. Navigate to the root directory:
   ```bash
   cd ..
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be running on `http://localhost:5173`

## API Endpoints

### GET /api/attendance
Fetch all attendance records

**Response:**
```json
[
  {
    "_id": "64a1b2c3d4e5f6789012345",
    "studentId": "STU001",
    "name": "John Smith",
    "status": "present",
    "date": "2023-07-01T10:30:00.000Z"
  }
]
```

### PUT /api/attendance/:id
Update attendance status

**Request Body:**
```json
{
  "status": "absent"
}
```

**Response:**
```json
{
  "_id": "64a1b2c3d4e5f6789012345",
  "studentId": "STU001",
  "name": "John Smith",
  "status": "absent",
  "date": "2023-07-01T10:30:00.000Z"
}
```

### DELETE /api/attendance/:id
Delete an attendance record

**Response:**
```json
{
  "message": "Attendance record deleted successfully"
}
```

### POST /api/attendance
Create a new attendance record (bonus feature)

**Request Body:**
```json
{
  "studentId": "STU009",
  "name": "New Student",
  "status": "present"
}
```

## Usage

1. **View Attendance**: The main page displays all attendance records in a table format
2. **Filter Records**: Use the filter buttons to view records by status
3. **Update Status**: Use the dropdown to change a student's attendance status
4. **Delete Records**: Click the delete button to remove incorrect records
5. **Real-time Updates**: All changes are reflected immediately without page refresh

## Database Schema

### Attendance Model
```javascript
{
  studentId: String (required),
  name: String (required),
  date: Date (default: current date),
  status: String (enum: ['present', 'absent', 'late'], default: 'present')
}
```

## Sample Data

The seed script creates 8 sample students with various attendance statuses:
- John Smith (STU001) - Present
- Emily Johnson (STU002) - Absent
- Michael Brown (STU003) - Late
- And more...

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running on your system
   - Check the connection string in `.env` file

2. **CORS Error**
   - Backend includes CORS middleware, but if you encounter issues, check the server configuration

3. **Frontend Not Loading**
   - Ensure both frontend and backend are running
   - Check that the API URL in `App.jsx` matches your backend port

### Development Tips

- Use `npm run dev` in the backend for auto-reload during development
- The frontend hot-reloads automatically when you make changes
- Check browser console for any JavaScript errors
- Use browser DevTools to inspect network requests

## Future Enhancements

- Add authentication and authorization
- Implement date range filtering
- Add bulk attendance update features
- Create attendance reports and analytics
- Add email notifications for absent students
- Implement attendance statistics dashboard
