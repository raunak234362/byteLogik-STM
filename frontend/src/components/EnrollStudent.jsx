import React, { useState } from 'react';
import api from '../services/api';

const EnrollStudent = ({ students, courses, refreshEnrollments }) => {
    const [selectedStudent, setSelectedStudent] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleEnroll = async (e) => {
        e.preventDefault();
        if (!selectedStudent || !selectedCourse) return;

        setLoading(true);
        try {
            await api.post('/enrollments', {
                studentId: selectedStudent,
                courseId: selectedCourse,
            });
            setMessage('success');
            refreshEnrollments();
            setSelectedStudent('');
            setSelectedCourse('');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Error enrolling student:', error);
            setMessage('error');
            setTimeout(() => setMessage(''), 3000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleEnroll} className="space-y-4">
            {message === 'success' && (
                <div className="p-3 rounded-lg bg-green-50 text-green-700 text-sm font-medium border border-green-200">
                    Enrollment successful!
                </div>
            )}
            {message === 'error' && (
                <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm font-medium border border-red-200">
                    Error enrolling student. Might be duplicate.
                </div>
            )}

            <div>
                <label htmlFor="studentSelect" className="block text-sm font-medium text-slate-700 mb-1">Select Student</label>
                <select
                    id="studentSelect"
                    value={selectedStudent}
                    onChange={(e) => setSelectedStudent(e.target.value)}
                    className="input-field"
                    required
                >
                    <option value="">Choose a student...</option>
                    {students.map((student) => (
                        <option key={student._id} value={student._id}>
                            {student.name}
                        </option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="courseSelect" className="block text-sm font-medium text-slate-700 mb-1">Select Course</label>
                <select
                    id="courseSelect"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="input-field"
                    required
                >
                    <option value="">Choose a course...</option>
                    {courses.map((course) => (
                        <option key={course._id} value={course._id}>
                            {course.title}
                        </option>
                    ))}
                </select>
            </div>
            <div className="pt-2">
                <button type="submit" disabled={loading} className="btn-primary w-full">
                    {loading ? 'Enrolling...' : 'Enroll Student'}
                </button>
            </div>
        </form>
    );
};

export default EnrollStudent;
