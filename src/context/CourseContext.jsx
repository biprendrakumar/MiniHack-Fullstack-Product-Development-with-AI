import React, { createContext, useContext, useMemo, useState } from 'react';
import { courses as initialCourses } from '../data/mockData';

const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
    const [courses, setCourses] = useState(initialCourses);

    const addCourse = (course) => setCourses((prev) => [course, ...prev]);
    const removeCourse = (id) => setCourses((prev) => prev.filter((course) => course.id !== id));

    const value = useMemo(() => ({ courses, addCourse, removeCourse }), [courses]);

    return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>;
};

export const useCourses = () => useContext(CourseContext);
