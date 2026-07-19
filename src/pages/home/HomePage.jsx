import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiUsers, FiTrendingUp, FiPlayCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import CourseCard from '../../components/common/CourseCard';
import { categories, courses, instructors } from '../../data/mockData';
import './HomePage.css';

const HomePage = () => {
    const [featuredCourses, setFeaturedCourses] = useState([]);

    useEffect(() => {
        setFeaturedCourses(courses.slice(0, 3));
    }, []);

    return (
        <div className="page home-page">
            <section className="hero-section">
                <div className="container hero-grid">
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="hero-copy">
                        <p className="eyebrow">Modern learning, reimagined</p>
                        <h1>Unlock your next skill with LearnHub.</h1>
                        <p>Join thousands of learners building real-world expertise through high-impact courses, guided projects, and live mentorship.</p>
                        <div className="hero-actions">
                            <Link className="btn btn-primary" to="/courses">Explore Courses</Link>
                            <Link className="btn btn-secondary" to="/about">Why LearnHub</Link>
                        </div>
                        <div className="stats-row">
                            <div><strong>20k+</strong><span>Students</span></div>
                            <div><strong>150+</strong><span>Courses</span></div>
                            <div><strong>4.9/5</strong><span>Rating</span></div>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="hero-card card">
                        <div className="hero-card-top">
                            <span className="pill">Trending</span>
                            <h3>Build with AI</h3>
                            <p>Learn how to create products faster with prompt design and automation workflows.</p>
                        </div>
                        <div className="hero-card-bottom">
                            <div><FiBookOpen /><span>12 modules</span></div>
                            <div><FiUsers /><span>4.8 rating</span></div>
                            <div><FiTrendingUp /><span>Expert-led</span></div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="container section-block">
                <div className="section-head">
                    <div>
                        <p className="eyebrow">Featured Courses</p>
                        <h2>Popular picks for ambitious learners</h2>
                    </div>
                    <Link to="/courses">View all</Link>
                </div>
                <div className="course-grid">
                    {featuredCourses.map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>
            </section>

            <section className="container section-block">
                <div className="section-head">
                    <div>
                        <p className="eyebrow">Popular Categories</p>
                        <h2>Explore high-impact topics</h2>
                    </div>
                </div>
                <div className="category-grid">
                    {categories.map((category, index) => (
                        <div key={category} className="category-card card">
                            <FiPlayCircle size={24} />
                            <h3>{category}</h3>
                            <p>Curated learning paths for {category.toLowerCase()} professionals.</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="container section-block">
                <div className="section-head">
                    <div>
                        <p className="eyebrow">Top Instructors</p>
                        <h2>Learn from the best</h2>
                    </div>
                </div>
                <div className="instructor-grid">
                    {instructors.map((instructor) => (
                        <div key={instructor.id} className="instructor-card card">
                            <img src={instructor.image} alt={instructor.name} />
                            <h3>{instructor.name}</h3>
                            <p>{instructor.role}</p>
                            <span>{instructor.specialty}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;