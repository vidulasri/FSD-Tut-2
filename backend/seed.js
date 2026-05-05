const mongoose = require('mongoose');

// Define the same schema as in server.js
const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'late'],
    default: 'present'
  }
});

const Attendance = mongoose.model('Attendance', attendanceSchema);

// Sample data
const sampleData = [
  {
    studentId: '24CSR299',
    name: 'Sridhar',
    status: 'present',
    date: new Date()
  },
  {
    studentId: '24CSR300',
    name: 'Sriharish',
    status: 'absent',
    date: new Date()
  },
  {
    studentId: '24CSR301',
    name: 'Sriman Kumar',
    status: 'late',
    date: new Date()
  },
  {
    studentId: '24CSR302',
    name: 'Sriram',
    status: 'present',
    date: new Date()
  },
  {
    studentId: '24CSR303',
    name: 'Subash Acharya',
    status: 'present',
    date: new Date()
  },
  {
    studentId: '24CSR304',
    name: 'Sugan',
    status: 'late',
    date: new Date()
  },
  {
    studentId: '24CSR305',
    name: 'Suganesh ',
    status: 'absent',
    date: new Date()
  },
  {
    studentId: '24CSR306',
    name: 'Suhas',
    status: 'present',
    date: new Date()
  }
];

// Seed function
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/attendance');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Attendance.deleteMany({});
    console.log('Cleared existing attendance data');

    // Insert sample data
    await Attendance.insertMany(sampleData);
    console.log('Sample attendance data inserted successfully');

    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();
