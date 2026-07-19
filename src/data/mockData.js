export const categories = [
    'Design',
    'Development',
    'Data Science',
    'Business',
    'Marketing',
    'AI'
];

export const instructors = [
    {
        id: 1,
        name: 'Maya Chen',
        role: 'Product Designer',
        specialty: 'UI/UX Systems',
        rating: 4.9,
        students: 18200,
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 2,
        name: 'Daniel Brooks',
        role: 'Senior Frontend Engineer',
        specialty: 'React & Design Systems',
        rating: 4.8,
        students: 15400,
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
    },
    {
        id: 3,
        name: 'Sofia Alvarez',
        role: 'AI Educator',
        specialty: 'Machine Learning',
        rating: 5.0,
        students: 22100,
        image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80'
    }
];

export const courses = [
    {
        id: 1,
        title: 'React 19 Masterclass',
        instructor: 'Daniel Brooks',
        duration: '12 weeks',
        lessons: 48,
        price: 89,
        rating: 4.9,
        category: 'Development',
        difficulty: 'Intermediate',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
        description: 'Build modern, production-ready React applications with hooks, routing, and performance strategies.',
        enrolled: 1280,
        progress: 72
    },
    {
        id: 2,
        title: 'UI/UX Design Systems',
        instructor: 'Maya Chen',
        duration: '8 weeks',
        lessons: 32,
        price: 69,
        rating: 4.8,
        category: 'Design',
        difficulty: 'Beginner',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
        description: 'Create scalable design systems and polished user experiences for modern products.',
        enrolled: 940,
        progress: 45
    },
    {
        id: 3,
        title: 'AI for Product Managers',
        instructor: 'Sofia Alvarez',
        duration: '6 weeks',
        lessons: 24,
        price: 59,
        rating: 4.7,
        category: 'AI',
        difficulty: 'Beginner',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80',
        description: 'Learn how to apply AI tools productively to improve user experiences and team workflows.',
        enrolled: 760,
        progress: 88
    },
    {
        id: 4,
        title: 'Data Analytics Essentials',
        instructor: 'Liam Ortiz',
        duration: '10 weeks',
        lessons: 40,
        price: 79,
        rating: 4.6,
        category: 'Data Science',
        difficulty: 'Intermediate',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
        description: 'Master dashboards, metrics, and analytics storytelling with practical tools.',
        enrolled: 610,
        progress: 27
    },
    {
        id: 5,
        title: 'Growth Marketing Playbook',
        instructor: 'Nina Patel',
        duration: '5 weeks',
        lessons: 20,
        price: 49,
        rating: 4.5,
        category: 'Marketing',
        difficulty: 'Beginner',
        image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
        description: 'Plan campaigns, analyze funnel performance, and scale customer acquisition efficiently.',
        enrolled: 500,
        progress: 64
    },
    {
        id: 6,
        title: 'Modern Fullstack Delivery',
        instructor: 'Daniel Brooks',
        duration: '14 weeks',
        lessons: 56,
        price: 99,
        rating: 4.9,
        category: 'Development',
        difficulty: 'Advanced',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
        description: 'Ship fullstack products end-to-end with modern deployment, testing, and collaboration techniques.',
        enrolled: 1320,
        progress: 91
    }
];

export const students = [
    { id: 1, name: 'Alice Johnson', role: 'Student', email: 'alice@example.com' },
    { id: 2, name: 'Brian Kim', role: 'Student', email: 'brian@example.com' },
    { id: 3, name: 'Carmen Vega', role: 'Student', email: 'carmen@example.com' }
];

export const reviews = [
    { id: 1, courseId: 1, author: 'Alicia', rating: 5, text: 'Amazing teaching and very practical exercises.' },
    { id: 2, courseId: 2, author: 'Marcus', rating: 4, text: 'The mentor walked through everything clearly.' },
    { id: 3, courseId: 3, author: 'Sage', rating: 5, text: 'Loved the AI prompt workflow examples.' }
];

export const certificates = [
    { id: 1, title: 'React 19 Masterclass', issued: '2026-05-12' },
    { id: 2, title: 'UI/UX Design Systems', issued: '2026-06-22' }
];

export const notifications = [
    { id: 1, text: 'New lesson uploaded for React 19 Masterclass', time: '2h ago' },
    { id: 2, text: 'Your assignment review is ready', time: '1d ago' }
];

export const dashboardStats = {
    enrollments: 1240,
    revenue: 18250,
    completion: 72,
    activeUsers: 840
};
