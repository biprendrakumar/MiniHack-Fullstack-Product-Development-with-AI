import React, { useMemo, useState } from 'react';
import { useCourses } from '../../context/CourseContext';
import CourseCard from '../../components/common/CourseCard';
import './CoursesPage.css';

const CoursesPage = () => {
    const { courses } = useCourses();
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All');
    const [sortBy, setSortBy] = useState('featured');

    const filteredCourses = useMemo(() => {
        const result = courses.filter((course) => {
            const matchesQuery = course.title.toLowerCase().includes(query.toLowerCase());
            const matchesCategory = category === 'All' || course.category === category;
            return matchesQuery && matchesCategory;
        });

        return result.sort((a, b) => {
            if (sortBy === 'price') return a.price - b.price;
            if (sortBy === 'rating') return b.rating - a.rating;
            return b.enrolled - a.enrolled;
        });
    }, [courses, query, category, sortBy]);

    return (
        <div className="page container courses-page">
            <section className="courses-header card">
                <div>
                    <p className="eyebrow">Courses</p>
                    <h1>Discover your next learning edge</h1>
                    <p>Search, compare, and choose the best path for your goals.</p>
                </div>
                <div className="filters">
                    <input className="input" placeholder="Search courses" value={query} onChange={(e) => setQuery(e.target.value)} />
                    <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="All">All Categories</option>
                        <option value="Development">Development</option>
                        <option value="Design">Design</option>
                        <option value="Data Science">Data Science</option>
                        <option value="Business">Business</option>
                        <option value="Marketing">Marketing</option>
                        <option value="AI">AI</option>
                    </select>
                    <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="featured">Featured</option>
                        <option value="price">Price</option>
                        <option value="rating">Rating</option>
                    </select>
                </div>
            </section>

            <div className="course-grid">
                {filteredCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>
        </div>
    );
};

export default CoursesPage;