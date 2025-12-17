import React, { useState } from 'react';

const StudentList = ({ students, onEdit, onDelete }) => {
    return (
        <div className="card">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th scope="col" className="table-header px-6 py-3 text-left">Name</th>
                            <th scope="col" className="table-header px-6 py-3 text-left">Email</th>
                            <th scope="col" className="table-header px-6 py-3 text-left">Roll Number</th>
                            <th scope="col" className="table-header px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {students.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                                    No students found. Add one to get started.
                                </td>
                            </tr>
                        ) : (
                            students?.map((student) => (
                                <tr key={student._id} className="hover:bg-slate-50 transition-colors duration-150">
                                    <td className="table-cell font-medium text-slate-900">{student.name}</td>
                                    <td className="table-cell text-slate-500">{student.email}</td>
                                    <td className="table-cell">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {student.rollNumber}
                                        </span>
                                    </td>
                                    <td className="table-cell text-right text-sm font-medium space-x-2">
                                        <button
                                            onClick={() => onEdit(student)}
                                            className="text-teal-600 hover:text-teal-900"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => onDelete(student._id)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;
