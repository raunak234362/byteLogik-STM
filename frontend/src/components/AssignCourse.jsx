import React, { useState } from 'react';
import api from '../services/api';

const AssignCourse = ({ courses, teachers, refreshCourses }) => {
    const [selectedCourse, setSelectedCourse] = useState('');
    const [selectedTeacher, setSelectedTeacher] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAssign = async (e) => {
        e.preventDefault();
        if (!selectedCourse || !selectedTeacher) return;

        setLoading(true);
        try {
            await api.put('/courses/assign-teacher', {
                courseId: selectedCourse,
                teacherId: selectedTeacher,
            });
            refreshCourses();
            setSelectedCourse('');
            setSelectedTeacher('');
        } catch (error) {
            console.error('Error assigning teacher:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleAssign} className="space-y-4">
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
            <div>
                <label htmlFor="teacherSelect" className="block text-sm font-medium text-slate-700 mb-1">Select Teacher</label>
                <select
                    id="teacherSelect"
                    value={selectedTeacher}
                    onChange={(e) => setSelectedTeacher(e.target.value)}
                    className="input-field"
                    required
                >
                    <option value="">Choose a teacher...</option>
                    {teachers.map((teacher) => (
                        <option key={teacher._id} value={teacher._id}>
                            {teacher.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="flex justify-end">
                <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
                    {loading ? 'Assigning...' : 'Assign Teacher'}
                </button>
            </div>
        </form>
    );
};

export default AssignCourse;
