import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'text-teal-600 bg-teal-50' : 'text-slate-600 hover:text-teal-600 hover:bg-slate-50';
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-violet-600">
                                Student-Teacher Management
                            </span>
                        </Link>
                    </div>
                    <div className="hidden sm:flex sm:items-center sm:space-x-2">
                        <Link to="/students" className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${isActive('/students')}`}>
                            Students
                        </Link>
                        <Link to="/teachers" className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${isActive('/teachers')}`}>
                            Teachers
                        </Link>
                        <Link to="/courses" className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${isActive('/courses')}`}>
                            Courses
                        </Link>
                        <Link to="/enrollments" className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${isActive('/enrollments')}`}>
                            Enrollments
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
