import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './AuthPage.css';

const ForgotPasswordPage = () => {
    return (
        <div className="auth-page">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="auth-card card">
                <h1>Reset your password</h1>
                <p>Enter your email and we will send recovery steps.</p>
                <form>
                    <label>Email</label>
                    <input className="input" placeholder="you@example.com" />
                    <button className="btn btn-primary auth-submit">Send Reset Link</button>
                </form>
                <div className="auth-links">
                    <Link to="/login">Back to sign in</Link>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPasswordPage;