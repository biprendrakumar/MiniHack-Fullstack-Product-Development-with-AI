import React from 'react';
import { motion } from 'framer-motion';
import './ContactPage.css';

const ContactPage = () => {
    return (
        <div className="page container contact-page">
            <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="card contact-card">
                <div>
                    <p className="eyebrow">Contact Us</p>
                    <h1>We’re here to help.</h1>
                    <p>Reach out for support, partnerships, or course inquiries.</p>
                </div>
                <form className="contact-form">
                    <input className="input" placeholder="Your name" />
                    <input className="input" placeholder="Your email" />
                    <textarea className="textarea" rows="5" placeholder="How can we help?" />
                    <button className="btn btn-primary">Send Message</button>
                </form>
            </motion.section>
        </div>
    );
};

export default ContactPage;