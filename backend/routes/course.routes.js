import express from 'express';
import { getCourses, createCourse, updateCourse, deleteCourse, assignTeacher } from '../controllers/courseController.js';

const router = express.Router();

router.get('/', getCourses);
router.post('/', createCourse);
router.put('/assign-teacher', assignTeacher);
router.put('/:id', updateCourse);
router.delete('/:id', deleteCourse);

export default router;
