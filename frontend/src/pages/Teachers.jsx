import React, { useState, useEffect } from 'react';
import api from '../services/api';
import TeacherList from '../components/TeacherList';

const Teachers = () => {
    const [teachers, setTeachers] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', department: '' });
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchTeachers();
    }, []);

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
                await api.patch(`/teachers/update/${editingId}`, formData);
                setEditingId(null);
            } else {
                await api.post('/teachers', formData);
            }
            setFormData({ name: '', email: '', department: '' });
            fetchTeachers();
        } catch (error) {
            console.error('Error saving teacher:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (teacher) => {
        setFormData({ name: teacher.name, email: teacher.email, department: teacher.department });
        setEditingId(teacher._id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this teacher?')) {
            try {
                await api.delete(`/teachers/${id}`);
                fetchTeachers();
            } catch (error) {
                console.error('Error deleting teacher:', error);
            }
        }
    };

    const handleCancelEdit = () => {
        setFormData({ name: '', email: '', department: '' });
        setEditingId(null);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Teachers</h1>
                    <p className="mt-1 text-sm text-slate-500">Manage faculty members and departments.</p>
                </div>
            </div>

            <div className="card p-6">
                <h2 className="text-lg font-semibold mb-4">{editingId ? 'Edit Teacher' : 'Add New Teacher'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder="e.g. Jane Smith"
                            value={formData.name}
                            onChange={handleChange}
                            className="input-field"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder="e.g. jane@university.edu"
                            value={formData.email}
                            onChange={handleChange}
                            className="input-field"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="department" className="block text-sm font-medium text-slate-700 mb-1">Department</label>
                        <input
                            type="text"
                            name="department"
                            id="department"
                            placeholder="e.g. Computer Science"
                            value={formData.department}
                            onChange={handleChange}
                            className="input-field"
                            required
                        />
                    </div>
                    <div className="md:col-span-3 flex justify-end gap-2">
                        {editingId && (
                            <button type="button" onClick={handleCancelEdit} className="btn-secondary">
                                Cancel
                            </button>
                        )}
                        <button type="submit" disabled={loading} className="btn-primary">
                            {loading ? 'Saving...' : (editingId ? 'Update Teacher' : 'Add Teacher')}
                        </button>
                    </div>
                </form>
            </div>

            <TeacherList teachers={teachers} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
    );
};

export default Teachers;
