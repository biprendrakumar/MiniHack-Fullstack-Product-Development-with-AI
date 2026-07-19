import React from 'react';
import { motion } from 'framer-motion';
import { FiCamera, FiAward, FiCheckCircle } from 'react-icons/fi';
import { certificates } from '../data/mockData';
import './ProfilePage.css';

const ProfilePage = () => {
    return (
        <div className="page container profile-page">
            <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="profile-hero card">
                <div className="profile-avatar">
                    <FiCamera />
                </div>
                <div>
                    <p className="eyebrow">Profile</p>
                    <h1>Ava Martin</h1>
                    <p>Student • Product Designer • Learning enthusiast</p>
                </div>
            </motion.section>

            <section className="profile-grid">
                <div className="card profile-card">
                    <h3>Personal Information</h3>
                    <p>Email: ava@example.com</p>
                    <p>Location: Austin, TX</p>
                    <p>Joined: January 2024</p>
                </div>
                <div className="card profile-card">
                    <h3><FiAward /> Certificates</h3>
                    {certificates.map((certificate) => (
                        <div key={certificate.id} className="list-item">
                            <strong>{certificate.title}</strong>
                            <p>{certificate.issued}</p>
                        </div>
                    ))}
                </div>
                <div className="card profile-card">
                    <h3><FiCheckCircle /> Achievements</h3>
                    <p>Completed 12 learning streaks</p>
                    <p>Earned 2 expert badges</p>
                </div>
            </section>
        </div>
    );
};

export default ProfilePage;