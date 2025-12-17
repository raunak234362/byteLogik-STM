import React, { useState, useEffect } from 'react';
import api from '../services/api';
import CourseList from '../components/CourseList';
import AssignCourse from '../components/AssignCourse';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [formData, setFormData] = useState({ title: '', description: '' });
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchCourses();
        fetchTeachers();
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await api.get('/courses');
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    const fetchTeachers = async () => {
        try {
            const response = await api.get('/teachers');
            setTeachers(response.data);
        } catch (error) {
            console.error('Error fetching teachers:', error);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (editingId) {
                await api.put(`/courses/${editingId}`, formData);
                setEditingId(null);
            } else {
                await api.post('/courses', formData);
            }
            setFormData({ title: '', description: '' });
            fetchCourses();
        } catch (error) {
            console.error('Error saving course:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (course) => {
        setFormData({ title: course.title, description: course.description });
        setEditingId(course._id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            try {
                await api.delete(`/courses/${id}`);
                fetchCourses();
            } catch (error) {
                console.error('Error deleting course:', error);
            }
        }
    };

    const handleCancelEdit = () => {
        setFormData({ title: '', description: '' });
        setEditingId(null);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Courses</h1>
                    <p className="mt-1 text-sm text-slate-500">Manage curriculum and assign teachers.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="card p-6 h-fit">
                    <h2 className="text-lg font-semibold mb-4">{editingId ? 'Edit Course' : 'Add New Course'}</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1">Course Title</label>
                            <input
                                type="text"
                                name="title"
                                id="title"
                                placeholder="e.g. Introduction to React"
                                value={formData.title}
                                onChange={handleChange}
                                className="input-field"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                            <textarea
                                name="description"
                                id="description"
                                rows="3"
                                placeholder="Brief description of the course..."
                                value={formData.description}
                                onChange={handleChange}
                                className="input-field"
                                required
                            />
                        </div>
                        <div className="flex justify-end gap-2">
                            {editingId && (
                                <button type="button" onClick={handleCancelEdit} className="btn-secondary w-full sm:w-auto">
                                    Cancel
                                </button>
                            )}
                            <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
                                {loading ? 'Saving...' : (editingId ? 'Update Course' : 'Add Course')}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="card p-6 h-fit">
                    <h2 className="text-lg font-semibold mb-4">Assign Teacher to Course</h2>
                    <AssignCourse courses={courses} teachers={teachers} refreshCourses={fetchCourses} />
                </div>
            </div>

            <CourseList courses={courses} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
    );
};

export default Courses;
