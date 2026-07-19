import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiAward, FiBell, FiTrendingUp } from 'react-icons/fi';
import { courses, certificates, notifications } from '../../data/mockData';
import './DashboardPage.css';

const StudentDashboardPage = () => {
    const enrolledCourses = courses.slice(0, 3);

    return (
        <div className="page container dashboard-page">
            <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="dashboard-hero card">
                <div>
                    <p className="eyebrow">Student Dashboard</p>
                    <h1>Continue building momentum.</h1>
                    <p>Track your progress, assignments, and certificates in one place.</p>
                </div>
            </motion.section>

            <section className="dashboard-grid">
                <div className="card dashboard-card">
                    <h3><FiBookOpen /> My Courses</h3>
                    {enrolledCourses.map((course) => (
                        <div key={course.id} className="stat-item">
                            <div>
                                <strong>{course.title}</strong>
                                <p>{course.progress}% complete</p>
                            </div>
                            <div className="progress-bar"><span style={{ width: `${course.progress}%` }} /></div>
                        </div>
                    ))}
                </div>

                <div className="card dashboard-card">
                    <h3><FiAward /> Certificates</h3>
                    {certificates.map((certificate) => (
                        <div key={certificate.id} className="list-item">
                            <strong>{certificate.title}</strong>
                            <p>{certificate.issued}</p>
                        </div>
                    ))}
                </div>

                <div className="card dashboard-card">
                    <h3><FiBell /> Notifications</h3>
                    {notifications.map((item) => (
                        <div key={item.id} className="list-item">
                            <strong>{item.text}</strong>
                            <p>{item.time}</p>
                        </div>
                    ))}
                </div>

                <div className="card dashboard-card">
                    <h3><FiTrendingUp /> Recent Activity</h3>
                    <p>Completed module 4 of React 19 Masterclass.</p>
                    <p>Submitted assignment for UI/UX Design Systems.</p>
                </div>
            </section>
        </div>
    );
};

export default StudentDashboardPage;