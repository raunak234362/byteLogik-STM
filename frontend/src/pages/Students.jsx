import React, { useState, useEffect } from 'react';
import api from '../services/api';
import StudentList from '../components/StudentList';

const Students = () => {
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', rollNumber: '' });
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await api.get('/students');
            setStudents(response.data);
        } catch (error) {
            console.error('Error fetching students:', error);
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
                await api.put(`/students/${editingId}`, formData);
                setEditingId(null);
            } else {
                await api.post('/students', formData);
            }
            setFormData({ name: '', email: '', rollNumber: '' });
            fetchStudents();
        } catch (error) {
            console.error('Error saving student:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (student) => {
        setFormData({ name: student.name, email: student.email, rollNumber: student.rollNumber });
        setEditingId(student._id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await api.delete(`/students/${id}`);
                fetchStudents();
            } catch (error) {
                console.error('Error deleting student:', error);
            }
        }
    };

    const handleCancelEdit = () => {
        setFormData({ name: '', email: '', rollNumber: '' });
        setEditingId(null);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Students</h1>
                    <p className="mt-1 text-sm text-slate-500">Manage student records and details.</p>
                </div>
            </div>

            <div className="card p-6">
                <h2 className="text-lg font-semibold mb-4">{editingId ? 'Edit Student' : 'Add New Student'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder="e.g. John Doe"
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
                            placeholder="e.g. john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="input-field"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="rollNumber" className="block text-sm font-medium text-slate-700 mb-1">Roll Number</label>
                        <input
                            type="text"
                            name="rollNumber"
                            id="rollNumber"
                            placeholder="e.g. CS-2023-001"
                            value={formData.rollNumber}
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
                            {loading ? 'Saving...' : (editingId ? 'Update Student' : 'Add Student')}
                        </button>
                    </div>
                </form>
            </div>

            <StudentList students={students} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
    );
};

export default Students;
