import React from 'react';
import { FiCheckCircle, FiCircle } from 'react-icons/fi';
import './ActivityCard.css';

const timeline = [
    { title: 'Participate', completed: true },
    { title: 'Create / Join Team', completed: true },
    { title: 'Phase 1 : Solution Submission', completed: false },
];

const ActivityCard = () => {
    return (
        <section className="activity-card">
            <div className="card-header">
                <h3>Activity</h3>
            </div>

            <div className="timeline">
                {timeline.map((item, index) => (
                    <div key={item.title} className="timeline-item">
                        <div className={`timeline-dot ${item.completed ? 'completed' : 'pending'}`}>
                            {item.completed ? <FiCheckCircle size={16} /> : <FiCircle size={16} />}
                        </div>
                        {index < timeline.length - 1 && <div className="timeline-line" />}
                        <div className="timeline-content">
                            <p>{item.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="timeline-footer">
                <div>
                    <span className="footer-label">Starts</span>
                    <p>19/07/2026</p>
                    <p>11:00 AM IST</p>
                </div>
                <div>
                    <span className="footer-label">Ends</span>
                    <p>19/07/2026</p>
                    <p>09:00 PM IST</p>
                </div>
            </div>
        </section>
    );
};

export default ActivityCard;
