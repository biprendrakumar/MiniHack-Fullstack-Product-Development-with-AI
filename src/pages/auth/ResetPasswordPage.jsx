import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './AuthPage.css';

const ResetPasswordPage = () => {
    return (
        <div className="auth-page">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="auth-card card">
                <h1>Set a new password</h1>
                <p>Choose a strong password for your account.</p>
                <form>
                    <label>New Password</label>
                    <input type="password" className="input" />
                    <label>Confirm Password</label>
                    <input type="password" className="input" />
                    <button className="btn btn-primary auth-submit">Update Password</button>
                </form>
                <div className="auth-links">
                    <Link to="/login">Go back</Link>
                </div>
            </motion.div>
        </div>
    );
};

export default ResetPasswordPage;