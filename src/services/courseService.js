import { courses } from '../data/mockData';

export const getCourses = async () => {
    return new Promise((resolve) => setTimeout(() => resolve(courses), 400));
};

export const getCourseById = async (id) => {
    return new Promise((resolve) => setTimeout(() => resolve(courses.find((course) => course.id === Number(id))), 300));
};
