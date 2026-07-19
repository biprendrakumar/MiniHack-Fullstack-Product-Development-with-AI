import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiBarChart2, FiUploadCloud, FiUsers } from 'react-icons/fi';
import './DashboardPage.css';

const InstructorDashboardPage = () => {
    return (
        <div className="page container dashboard-page">
            <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="dashboard-hero card">
                <div>
                    <p className="eyebrow">Instructor Dashboard</p>
                    <h1>Manage your teaching experience like a pro.</h1>
                    <p>Create courses, grow enrollments, and track student engagement.</p>
                </div>
            </motion.section>

            <section className="dashboard-grid">
                <div className="card dashboard-card">
                    <h3><FiBookOpen /> Manage Courses</h3>
                    <p>Create new lessons and publish updates to your learners.</p>
                </div>
                <div className="card dashboard-card">
                    <h3><FiBarChart2 /> Student Analytics</h3>
                    <p>Measure completion, engagement, and feedback with clear summaries.</p>
                </div>
                <div className="card dashboard-card">
                    <h3><FiUploadCloud /> Upload Videos</h3>
                    <p>Publish course content in a structured and accessible way.</p>
                </div>
                <div className="card dashboard-card">
                    <h3><FiUsers /> Enrollments</h3>
                    <p>Track the reach of your courses and identify top-performing topics.</p>
                </div>
            </section>
        </div>
    );
};

export default InstructorDashboardPage;