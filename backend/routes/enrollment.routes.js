import express from 'express';
import { getEnrollments, enrollStudent } from '../controllers/enrollmentController.js';

const router = express.Router();

router.get('/', getEnrollments);
router.post('/', enrollStudent);

export default router;
