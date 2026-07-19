import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiClock, FiBookOpen, FiStar, FiCheckCircle } from 'react-icons/fi';
import { getCourseById } from '../../services/courseService';
import { useCart } from '../../context/CartContext';
import './CourseDetailPage.css';

const CourseDetailPage = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [course, setCourse] = useState(null);

    useEffect(() => {
        getCourseById(id).then((data) => setCourse(data));
    }, [id]);

    if (!course) return <div className="container page"><p>Loading course...</p></div>;

    return (
        <div className="page container course-detail-page">
            <section className="detail-hero card">
                <img src={course.image} alt={course.title} />
                <div className="detail-hero-copy">
                    <p className="eyebrow">{course.category}</p>
                    <h1>{course.title}</h1>
                    <p>{course.description}</p>
                    <div className="detail-meta">
                        <span><FiClock /> {course.duration}</span>
                        <span><FiBookOpen /> {course.lessons} lessons</span>
                        <span><FiStar /> {course.rating}</span>
                    </div>
                    <div className="detail-actions">
                        <button className="btn btn-primary" onClick={() => addToCart(course)}>Enroll Now</button>
                        <Link className="btn btn-secondary" to="/courses">Back to Courses</Link>
                    </div>
                </div>
            </section>

            <section className="detail-grid">
                <div className="card detail-card">
                    <h3>Course Description</h3>
                    <p>Explore structured lessons, practical projects, and a clear learning path designed to help you improve quickly.</p>
                    <h3>Requirements</h3>
                    <ul>
                        <li><FiCheckCircle /> Basic familiarity with the subject area</li>
                        <li><FiCheckCircle /> A commitment to practice and complete projects</li>
                    </ul>
                </div>
                <div className="card detail-card">
                    <h3>Instructor</h3>
                    <p>{course.instructor}</p>
                    <h3>Curriculum</h3>
                    <p>Module 1: Foundation • Module 2: Build • Module 3: Polish • Module 4: Launch</p>
                </div>
            </section>
        </div>
    );
};

export default CourseDetailPage;