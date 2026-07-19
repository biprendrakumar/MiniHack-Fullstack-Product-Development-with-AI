import React from 'react';
import { FiBell } from 'react-icons/fi';
import './Header.css';

const Header = () => {
    return (
        <header className="page-header">
            <div>
                <h1>Participant Dashboard</h1>
                <p>Track your progress in the hackathon and take your next step.</p>
            </div>

            <div className="header-actions">
                <button className="notification-btn" aria-label="Notifications">
                    <FiBell size={18} />
                </button>
                <div className="profile-pill">
                    <div className="avatar-circle">BP</div>
                    <div>
                        <p className="profile-label">Hi biprendra</p>
                        <span className="profile-role">Participant</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
