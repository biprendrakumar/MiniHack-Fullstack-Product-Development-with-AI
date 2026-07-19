import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiChevronLeft, FiHome, FiUsers, FiCheckCircle, FiHelpCircle, FiMenu, FiX } from 'react-icons/fi';
import './Sidebar.css';

const menuItems = [
    { label: 'My Info', icon: FiHome, path: '/' },
    { label: 'My Team', icon: FiUsers, path: '/team' },
    { label: 'Submit Solution', icon: FiCheckCircle, path: '/submission', active: true },
    { label: 'Help', icon: FiHelpCircle, path: '/help' },
];

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button className="mobile-menu-btn" onClick={() => setIsOpen(true)} aria-label="Open menu">
                <FiMenu size={22} />
            </button>

            <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-top">
                    <button className="back-btn" onClick={() => setIsOpen(false)}>
                        <FiChevronLeft size={18} />
                        <span>Back</span>
                    </button>

                    <div className="brand-block">
                        <div className="brand-logo">MH</div>
                        <div>
                            <h2>MiniHack</h2>
                            <p>Fullstack Product Development with AI</p>
                        </div>
                    </div>

                    <div className="brand-subtitle">Where U Elevate</div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map(({ label, icon: Icon, path, active }) => (
                        <NavLink
                            key={label}
                            to={path}
                            className={({ isActive }) => `nav-item ${active || isActive ? 'nav-item-active' : ''}`.trim()}
                            onClick={() => setIsOpen(false)}
                        >
                            <Icon size={18} />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>

                <button className="sidebar-close" onClick={() => setIsOpen(false)} aria-label="Close menu">
                    <FiX size={20} />
                </button>
            </aside>
        </>
    );
};

export default Sidebar;
