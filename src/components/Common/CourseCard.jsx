import React from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiBookOpen, FiStar } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import './CourseCard.css';

const CourseCard = ({ course }) => {
    const { addToCart } = useCart();

    return (
        <article className="course-card card">
            <img src={course.image} alt={course.title} className="course-image" />
            <div className="course-content">
                <div className="course-meta">
                    <span>{course.category}</span>
                    <span>{course.difficulty}</span>
                </div>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-info">
                    <span><FiClock /> {course.duration}</span>
                    <span><FiBookOpen /> {course.lessons} lessons</span>
                </div>
                <div className="course-footer">
                    <div>
                        <strong>${course.price}</strong>
                        <span><FiStar /> {course.rating}</span>
                    </div>
                    <div className="course-actions">
                        <Link className="btn btn-secondary" to={`/course/${course.id}`}>View</Link>
                        <button className="btn btn-primary" onClick={() => addToCart(course)}>Enroll</button>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default CourseCard;