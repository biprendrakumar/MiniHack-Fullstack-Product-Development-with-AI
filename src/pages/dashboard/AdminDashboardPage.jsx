import React from 'react';
import { motion } from 'framer-motion';
import { FiBarChart2, FiBookOpen, FiUsers, FiSettings } from 'react-icons/fi';
import './DashboardPage.css';

const AdminDashboardPage = () => {
    return (
        <div className="page container dashboard-page">
            <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="dashboard-hero card">
                <div>
                    <p className="eyebrow">Admin Dashboard</p>
                    <h1>Lead platform operations with confidence.</h1>
                    <p>Monitor growth, manage users and content, and guide strategy.</p>
                </div>
            </motion.section>

            <section className="dashboard-grid">
                <div className="card dashboard-card">
                    <h3><FiUsers /> Manage Users</h3>
                    <p>Review learners, educators, and administrators in one place.</p>
                </div>
                <div className="card dashboard-card">
                    <h3><FiBookOpen /> Manage Courses</h3>
                    <p>Approve, curate, and maintain the platform content library.</p>
                </div>
                <div className="card dashboard-card">
                    <h3><FiBarChart2 /> Analytics</h3>
                    <p>Observe revenue, enrollments, and engagement trends at a glance.</p>
                </div>
                <div className="card dashboard-card">
                    <h3><FiSettings /> Settings</h3>
                    <p>Adjust platform policies and operational preferences.</p>
                </div>
            </section>
        </div>
    );
};

export default AdminDashboardPage;