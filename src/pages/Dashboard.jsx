import React from 'react';
import Sidebar from '../components/Sidebar/Sidebar';
import Header from '../components/Header/Header';
import SubmissionForm from '../components/SubmissionForm/SubmissionForm';
import ActivityCard from '../components/ActivityCard/ActivityCard';
import './Dashboard.css';

const Dashboard = () => {
    return (
        <div className="dashboard-shell">
            <Sidebar />

            <main className="dashboard-main">
                <Header />

                <div className="dashboard-grid">
                    <section className="main-column">
                        <SubmissionForm />
                    </section>

                    <aside className="side-column">
                        <ActivityCard />
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
