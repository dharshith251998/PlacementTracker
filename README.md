# Placement Tracker Application

A full-stack web application for managing student placement details with React frontend and Node.js backend.

## Features

- ✅ Add new student placement records
- ✅ View all student records in a table format
- ✅ Edit existing student records
- ✅ Delete student records
- ✅ View detailed information for each student
- ✅ Responsive design with Tailwind CSS
- ✅ Form validation
- ✅ Real-time API integration

## Database Schema

**Database Name:** PlacementTracker

**Table Name:** StudentPlacementDetails

| Field | Type | Required |
|-------|------|----------|
| Company | String | ✅ |
| CompanyLocation | String | ✅ |
| StudentName | String | ✅ |
| Email | String | ✅ |
| PhoneNumber | String | ✅ |
| Branch | String | ✅ |
| Section | String | ✅ |
| College | String | ✅ |
| PlacementType | String (FTE/Internship) | ✅ |
| PlacementDate | Date | ✅ |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `http://localhost:3000/api/students` | Get all student records |
| GET | `http://localhost:3000/api/students/:id` | Get single student record |
| POST | `http://localhost:3000/api/students` | Create new student record |
| PUT | `http://localhost:3000/api/students/:id` | Update student record |
| DELETE | `http://localhost:3000/api/students/:id` | Delete student record |

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (installed and running)
- npm or yarn

## Installation & Setup

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 2. Start MongoDB

Make sure MongoDB is running on your system:
```bash
# On Windows (if installed as service)
net start MongoDB

# Or start manually
mongod
```

### 3. Run the Application

#### Option 1: Development Mode (Recommended)

```bash
# This will start both frontend and backend concurrently
npm run dev
```

#### Option 2: Manual Start

```bash
# Terminal 1 - Start Backend Server
npm run server

# Terminal 2 - Start Frontend
npm run client
```

### 4. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000

## Project Structure

```
PlacementTracker/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── StudentForm.js
│   │   │   ├── StudentList.js
│   │   │   └── StudentDetail.js
│   │   ├── App.js          # Main App component
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Global styles
│   └── package.json
├── server/                 # Node.js backend
│   └── index.js           # Express server and API routes
├── .env                   # Environment variables
├── package.json           # Root dependencies
└── README.md
```

## Usage

1. **Adding a Student:**
   - Click the "Add Student" button
   - Fill in all required fields
   - Click "Save" to submit

2. **Viewing Student Details:**
   - Click the eye icon (👁️) in the actions column
   - Details will appear in the right panel

3. **Editing a Student:**
   - Click the edit icon (✏️) in the actions column
   - Modify the form fields
   - Click "Update" to save changes

4. **Deleting a Student:**
   - Click the delete icon (🗑️) in the actions column
   - Confirm the deletion in the popup

## Technology Stack

### Frontend
- React 18
- Axios (for API calls)
- Tailwind CSS (for styling)
- React Router (if needed for future navigation)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS
- dotenv

## Development Notes

- The backend API runs on port 5000
- The React development server runs on port 3000
- MongoDB connection string: `mongodb://localhost:27017/PlacementTracker`
- The frontend is configured to proxy API requests to the backend

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check if the connection string is correct
   - Verify MongoDB is accessible on localhost:27017

2. **Port Already in Use**
   - Change the PORT in `.env` file
   - Or kill the process using the port

3. **CORS Issues**
   - Ensure the backend CORS middleware is properly configured
   - Check that the frontend proxy is set correctly

4. **Dependencies Installation Issues**
   - Try deleting `node_modules` and `package-lock.json`
   - Run `npm install` again

### API Testing

You can test the API endpoints using tools like Postman or curl:

```bash
# Get all students
curl http://localhost:5000/api/students

# Create a new student
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "company": "Tech Corp",
    "companyLocation": "Bangalore",
    "studentName": "John Doe",
    "email": "john@example.com",
    "phoneNumber": "1234567890",
    "branch": "Computer Science",
    "section": "A",
    "college": "Engineering College",
    "placementType": "FTE",
    "placementDate": "2024-01-15"
  }'
```

## Future Enhancements

- [ ] Add search and filter functionality
- [ ] Export data to CSV/Excel
- [ ] Add authentication and authorization
- [ ] Implement pagination for large datasets
- [ ] Add charts and analytics dashboard
- [ ] Email notifications for new placements
- [ ] File upload for resumes/documents
