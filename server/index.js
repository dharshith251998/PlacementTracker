const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/PlacementTracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Student Placement Schema
const studentPlacementSchema = new mongoose.Schema({
  company: { type: String, required: true },
  companyLocation: { type: String, required: true },
  studentName: { type: String, required: true },
  email: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  branch: { type: String, required: true },
  section: { type: String, required: true },
  college: { type: String, required: true },
  placementType: { type: String, enum: ['FTE', 'Internship'], required: true },
  placementDate: { type: Date, required: true }
}, {
  timestamps: true
});

const StudentPlacement = mongoose.model('StudentPlacement', studentPlacementSchema);

// API Routes
// GET all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await StudentPlacement.find().sort({ placementDate: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single student by ID
app.get('/api/students/:id', async (req, res) => {
  try {
    const student = await StudentPlacement.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new student
app.post('/api/students', async (req, res) => {
  try {
    const student = new StudentPlacement(req.body);
    const newStudent = await student.save();
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update student
app.put('/api/students/:id', async (req, res) => {
  try {
    const student = await StudentPlacement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE student
app.delete('/api/students/:id', async (req, res) => {
  try {
    const student = await StudentPlacement.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Serve static files from React app
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('../client/build'));
  
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '..', 'client', 'build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
