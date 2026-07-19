import React from 'react';
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

const NotFoundPage = () => {
    return (
        <div className="not-found-page">
            <div className="card not-found-card">
                <h1>404</h1>
                <h2>Page not found</h2>
                <p>The page you’re looking for doesn’t exist or has moved.</p>
                <Link className="btn btn-primary" to="/">Back Home</Link>
            </div>
        </div>
    );
};

export default NotFoundPage;