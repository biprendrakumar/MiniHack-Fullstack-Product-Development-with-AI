import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { mockLogin } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import './AuthPage.css';

const LoginPage = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { login } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        setLoading(true);
        const user = await mockLogin(data.email, data.password);
        login(user);
        setLoading(false);
        navigate('/dashboard/student');
    };

    return (
        <div className="auth-page">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="auth-card card">
                <h1>Welcome back</h1>
                <p>Sign in to continue your learning journey.</p>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <label>Email</label>
                    <input className="input" {...register('email', { required: 'Email is required' })} />
                    {errors.email && <span className="error">{errors.email.message}</span>}

                    <label>Password</label>
                    <input type="password" className="input" {...register('password', { required: 'Password is required' })} />
                    {errors.password && <span className="error">{errors.password.message}</span>}

                    <button className="btn btn-primary auth-submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
                </form>
                <div className="auth-links">
                    <Link to="/forgot-password">Forgot password?</Link>
                    <Link to="/register">Create account</Link>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginPage;