import React from 'react';

const CourseList = ({ courses, onEdit, onDelete }) => {
    return (
        <div className="card">
            <div className="px-6 py-4 border-b border-slate-200">
                <h3 className="text-lg font-medium text-slate-900">All Courses</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th scope="col" className="table-header px-6 py-3 text-left">Title</th>
                            <th scope="col" className="table-header px-6 py-3 text-left">Description</th>
                            <th scope="col" className="table-header px-6 py-3 text-left">Assigned Teacher</th>
                            <th scope="col" className="table-header px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {courses.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                                    No courses found. Add one to get started.
                                </td>
                            </tr>
                        ) : (
                            courses.map((course) => (
                                <tr key={course._id} className="hover:bg-slate-50 transition-colors duration-150">
                                    <td className="table-cell font-medium text-slate-900">{course.title}</td>
                                    <td className="table-cell text-slate-500 max-w-xs truncate">{course.description}</td>
                                    <td className="table-cell">
                                        {course.assignedTeacher ? (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                {course.assignedTeacher.name}
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                Unassigned
                                            </span>
                                        )}
                                    </td>
                                    <td className="table-cell text-right text-sm font-medium space-x-2">
                                        <button
                                            onClick={() => onEdit(course)}
                                            className="text-teal-600 hover:text-teal-900"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => onDelete(course._id)}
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

export default CourseList;
