import React, { useState, useEffect } from 'react';
import api from '../services/api';
import EnrollStudent from '../components/EnrollStudent';

const Enrollments = () => {
    const [enrollments, setEnrollments] = useState([]);
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetchEnrollments();
        fetchStudents();
        fetchCourses();
    }, []);

    const fetchEnrollments = async () => {
        try {
            const response = await api.get('/enrollments');
            setEnrollments(response.data);
        } catch (error) {
            console.error('Error fetching enrollments:', error);
        }
    };

    const fetchStudents = async () => {
        try {
            const response = await api.get('/students');
            setStudents(response.data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await api.get('/courses');
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Enrollments</h1>
                    <p className="mt-1 text-sm text-slate-500">Manage student course registrations.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <div className="card p-6 sticky top-24">
                        <h2 className="text-lg font-semibold mb-4">Enroll Student</h2>
                        <EnrollStudent students={students} courses={courses} refreshEnrollments={fetchEnrollments} />
                    </div>
                </div>

                <div className="lg:col-span-2">
                    <div className="card">
                        <div className="px-6 py-4 border-b border-slate-200">
                            <h3 className="text-lg font-medium text-slate-900">Enrolled Students</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th scope="col" className="table-header px-6 py-3 text-left">Student Name</th>
                                        <th scope="col" className="table-header px-6 py-3 text-left">Course Title</th>
                                        <th scope="col" className="table-header px-6 py-3 text-left">Assigned Teacher</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    {enrollments.length === 0 ? (
                                        <tr>
                                            <td colSpan="3" className="px-6 py-12 text-center text-slate-500">
                                                No enrollments found. Enroll a student to get started.
                                            </td>
                                        </tr>
                                    ) : (
                                        enrollments.map((enrollment) => (
                                            <tr key={enrollment._id} className="hover:bg-slate-50 transition-colors duration-150">
                                                <td className="table-cell font-medium text-slate-900">{enrollment.student?.name}</td>
                                                <td className="table-cell text-slate-500">{enrollment.course?.title}</td>
                                                <td className="table-cell">
                                                    {enrollment.course?.assignedTeacher ? (
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                                                            {enrollment.course.assignedTeacher.name}
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                            Unassigned
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Enrollments;
