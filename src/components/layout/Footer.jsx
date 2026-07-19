import React from "react";
import { Link } from "react-router-dom";
import {
    FaGithub,
    FaLinkedin,
    FaInstagram,
    FaYoutube,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">

                {/* Main Footer */}
                <div className="footer-grid">

                    {/* Company */}
                    <div className="footer-section">
                        <h2 className="footer-logo">LearnHub</h2>

                        <p className="footer-description">
                            Empowering students with industry-ready courses, expert
                            instructors, and hands-on projects to help them build successful
                            careers in technology.
                        </p>

                        <div className="social-links">
                            <a href="https://github.com" target="_blank" rel="noreferrer">
                                <FaGithub />
                            </a>

                            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                                <FaLinkedin />
                            </a>

                            <a href="https://instagram.com" target="_blank" rel="noreferrer">
                                <FaInstagram />
                            </a>

                            <a href="https://youtube.com" target="_blank" rel="noreferrer">
                                <FaYoutube />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h3>Quick Links</h3>

                        <Link to="/">Home</Link>
                        <Link to="/courses">Courses</Link>
                        <Link to="/about">About Us</Link>
                        <Link to="/contact">Contact</Link>
                    </div>

                    {/* Resources */}
                    <div className="footer-section">
                        <h3>Resources</h3>

                        <Link to="/faq">FAQ</Link>
                        <Link to="/privacy">Privacy Policy</Link>
                        <Link to="/terms">Terms & Conditions</Link>
                        <Link to="/help">Help Center</Link>
                    </div>

                    {/* Contact */}
                    <div className="footer-section">
                        <h3>Contact</h3>

                        <div className="contact-item">
                            <FaEnvelope />
                            <span>support@learnhub.com</span>
                        </div>

                        <div className="contact-item">
                            <FaPhoneAlt />
                            <span>+91 98765 43210</span>
                        </div>

                        <div className="contact-item">
                            <FaMapMarkerAlt />
                            <span>Ahmedabad, Gujarat, India</span>
                        </div>
                    </div>
                </div>

                {/* Newsletter */}

                <div className="newsletter">

                    <h2>Stay Updated</h2>

                    <p>
                        Subscribe to receive the latest courses, learning resources and
                        educational updates.
                    </p>

                    <form className="newsletter-form">
                        <input
                            type="email"
                            placeholder="Enter your email"
                        />

                        <button type="submit">
                            Subscribe
                        </button>
                    </form>

                </div>

                <hr />

                {/* Bottom */}

                <div className="footer-bottom">

                    <p>
                        © {new Date().getFullYear()} LearnHub. All Rights Reserved.
                    </p>

                    <div className="footer-bottom-links">
                        <Link to="/privacy">Privacy</Link>
                        <Link to="/terms">Terms</Link>
                        <Link to="/contact">Support</Link>
                    </div>

                </div>

            </div>
        </footer>
    );
};

export default Footer;