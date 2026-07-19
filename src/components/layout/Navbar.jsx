import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiMoon, FiSun, FiShoppingCart } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { darkMode, setDarkMode } = useTheme();
    const { cart } = useCart();

    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <Link to="/" className="brand">
                    <span className="brand-mark">L</span>
                    <span>LearnHub</span>
                </Link>

                <nav className="nav-links" aria-label="Primary Navigation">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/courses">Courses</NavLink>
                    <NavLink to="/cart">Cart</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                    {user ? <NavLink to="/profile">Profile</NavLink> : <NavLink to="/login">Login</NavLink>}
                </nav>

                <div className="navbar-actions">
                    <button className="icon-btn" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">
                        {darkMode ? <FiSun /> : <FiMoon />}
                    </button>
                    <Link to="/cart" className="icon-btn" aria-label="Cart">
                        <FiShoppingCart />
                        {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
                    </Link>
                    {user ? (
                        <button className="btn btn-primary" onClick={logout}>Logout</button>
                    ) : (
                        <Link className="btn btn-primary" to="/register">Join Now</Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;