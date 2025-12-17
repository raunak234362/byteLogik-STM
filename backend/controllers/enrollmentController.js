import Enrollment from '../models/Enrollment.js';

export const getEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('student', 'name email')
      .populate({
        path: 'course',
        select: 'title assignedTeacher',
        populate: {
          path: 'assignedTeacher',
          select: 'name'
        }
      });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const enrollStudent = async (req, res) => {
  const { studentId, courseId } = req.body;
  try {
    const enrollment = new Enrollment({ student: studentId, course: courseId });
    const newEnrollment = await enrollment.save();
    res.status(201).json(newEnrollment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
