import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Student from '../models/Student.js';
import Teacher from '../models/Teacher.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await Student.deleteMany({});
    await Teacher.deleteMany({});
    await Course.deleteMany({});
    await Enrollment.deleteMany({});
    console.log('Data cleared');

    // Create Teachers
    const teachers = await Teacher.insertMany([
      { name: 'Dr. Alice Smith', email: 'alice@univ.edu', department: 'Computer Science' },
      { name: 'Prof. Bob Jones', email: 'bob@univ.edu', department: 'Mathematics' },
      { name: 'Dr. Carol White', email: 'carol@univ.edu', department: 'Physics' },
      { name: 'Prof. David Brown', email: 'david@univ.edu', department: 'History' },
      { name: 'Dr. Eve Davis', email: 'eve@univ.edu', department: 'Chemistry' },
    ]);
    console.log('Teachers seeded');

    // Create Students
    const students = await Student.insertMany([
      { name: 'John Doe', email: 'john@student.edu', rollNumber: 'CS001' },
      { name: 'Jane Roe', email: 'jane@student.edu', rollNumber: 'CS002' },
      { name: 'Mike Ross', email: 'mike@student.edu', rollNumber: 'CS003' },
      { name: 'Rachel Green', email: 'rachel@student.edu', rollNumber: 'CS004' },
      { name: 'Ross Geller', email: 'ross@student.edu', rollNumber: 'CS005' },
      { name: 'Monica Geller', email: 'monica@student.edu', rollNumber: 'CS006' },
      { name: 'Chandler Bing', email: 'chandler@student.edu', rollNumber: 'CS007' },
      { name: 'Joey Tribbiani', email: 'joey@student.edu', rollNumber: 'CS008' },
      { name: 'Phoebe Buffay', email: 'phoebe@student.edu', rollNumber: 'CS009' },
      { name: 'Gunther', email: 'gunther@student.edu', rollNumber: 'CS010' },
    ]);
    console.log('Students seeded');

    // Create Courses
    const courses = await Course.insertMany([
      { title: 'Intro to CS', description: 'Basics of Computer Science', assignedTeacher: teachers[0]._id },
      { title: 'Calculus I', description: 'Differential Calculus', assignedTeacher: teachers[1]._id },
      { title: 'Quantum Physics', description: 'Introduction to Quantum Mechanics', assignedTeacher: teachers[2]._id },
      { title: 'World History', description: 'History of the World', assignedTeacher: teachers[3]._id },
      { title: 'Organic Chemistry', description: 'Carbon-based compounds', assignedTeacher: teachers[4]._id },
    ]);
    console.log('Courses seeded');

    console.log('Data seeding completed');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
