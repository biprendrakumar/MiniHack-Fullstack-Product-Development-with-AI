import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div>
                    <h3>LearnHub</h3>
                    <p>Elevating modern education with practical, inspiring learning experiences.</p>
                </div>
                <div>
                    <h4>Explore</h4>
                    <Link to="/courses">Courses</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>
                <div>
                    <h4>Support</h4>
                    <a href="mailto:support@learnhub.com">support@learnhub.com</a>
                    <a href="tel:+18001234567">+1 (800) 123-4567</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;