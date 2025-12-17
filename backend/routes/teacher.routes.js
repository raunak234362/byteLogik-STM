import express from 'express';
import { getTeachers, createTeacher, updateTeacher, deleteTeacher } from '../controllers/teacherController.js';

const router = express.Router();

router.get('/', getTeachers);
router.post('/', createTeacher);
router.patch('/update/:id', updateTeacher);
router.delete('/:id', deleteTeacher);

export default router;
