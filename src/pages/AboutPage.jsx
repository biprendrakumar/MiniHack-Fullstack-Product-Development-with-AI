import React from 'react';
import { motion } from 'framer-motion';
import './AboutPage.css';

const AboutPage = () => {
    return (
        <div className="page container about-page">
            <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="about-hero card">
                <p className="eyebrow">About LearnHub</p>
                <h1>Built for the next era of education.</h1>
                <p>We connect ambitious learners, expert instructors, and modern organizations with a polished learning experience that feels practical and inspiring.</p>
            </motion.section>

            <section className="about-grid">
                <div className="card about-card">
                    <h3>Mission</h3>
                    <p>Make world-class education accessible, structured, and measurable for every learner.</p>
                </div>
                <div className="card about-card">
                    <h3>Vision</h3>
                    <p>Empower every professional to grow through engaging, outcome-focused learning.</p>
                </div>
                <div className="card about-card">
                    <h3>Features</h3>
                    <p>Smart recommendations, dashboards, progress tracking, and role-based learning journeys.</p>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;