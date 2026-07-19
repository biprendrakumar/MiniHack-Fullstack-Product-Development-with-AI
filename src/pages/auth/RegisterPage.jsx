import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { mockRegister } from '../../services/authService';
import './AuthPage.css';

const RegisterPage = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        setLoading(true);
        await mockRegister(data);
        setLoading(false);
        navigate('/login');
    };

    return (
        <div className="auth-page">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="auth-card card">
                <h1>Create account</h1>
                <p>Choose your role and start learning.</p>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <label>Name</label>
                    <input className="input" {...register('name', { required: 'Name is required' })} />
                    {errors.name && <span className="error">{errors.name.message}</span>}

                    <label>Email</label>
                    <input className="input" {...register('email', { required: 'Email is required' })} />
                    {errors.email && <span className="error">{errors.email.message}</span>}

                    <label>Role</label>
                    <select className="select" {...register('role')}>
                        <option value="student">Student</option>
                        <option value="instructor">Instructor</option>
                        <option value="admin">Admin</option>
                    </select>

                    <label>Password</label>
                    <input type="password" className="input" {...register('password', { required: 'Password is required', minLength: 6 })} />
                    {errors.password && <span className="error">Password must be at least 6 characters</span>}

                    <button className="btn btn-primary auth-submit" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>
                </form>
                <div className="auth-links">
                    <Link to="/login">Already have an account?</Link>
                </div>
            </motion.div>
        </div>
    );
};

export default RegisterPage;