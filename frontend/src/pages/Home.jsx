import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/10 to-purple-600/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="w-full mx-auto text-center">
            <h1 className="text-5xl sm:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              Welcome to <span className=" bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">Student-Teacher Management</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-700 max-w-3xl mx-auto mb-10 leading-relaxed">
              The all-in-one modern platform that streamlines student management, teacher workflows, course organization, and enrollments with elegance and ease.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link
                to="/students"
                className="btn-primary px-10 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              >
                Get Started Free
              </Link>
            
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">Powerful Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-b from-teal-50 to-white">
              <div className="w-20 h-20 mx-auto mb-6 bg-teal-600 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-800">Student Management</h3>
              <p className="text-slate-600">Track attendance, grades, and profiles effortlessly.</p>
            </div>

            <div className="text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-b from-teal-50 to-white">
              <div className="w-20 h-20 mx-auto mb-6 bg-teal-600 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM6 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-800">Teacher & Staff Tools</h3>
              <p className="text-slate-600">Manage schedules, assignments, and performance reviews.</p>
            </div>

            <div className="text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-b from-teal-50 to-white">
              <div className="w-20 h-20 mx-auto mb-6 bg-teal-600 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-slate-800">Course & Enrollment</h3>
              <p className="text-slate-600">Create courses, handle registrations, and track progress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Why EduManager?</h2>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto mb-16">
            Join thousands of educational institutions trusting EduManager for its intuitive interface, robust security, and seamless integration.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white p-10 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-semibold mb-4 text-teal-600">100% Secure</h3>
              <p className="text-slate-600">Enterprise-grade encryption and compliance with education standards.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-semibold mb-4 text-teal-600">24/7 Support</h3>
              <p className="text-slate-600">Dedicated team available anytime to help you succeed.</p>
            </div>
          </div>
        </div>
      </section>


      {/* CTA Footer */}
      <section className="bg-teal-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Institution?</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">Start with EduManager today and experience the future of education management.</p>
          <Link
            to="/students"
            className="bg-white text-teal-600 px-12 py-5 text-lg font-semibold rounded-full shadow-2xl hover:bg-teal-100 transition-all duration-300"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;