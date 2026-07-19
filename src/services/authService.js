export const mockLogin = async (email, password) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                name: 'Ava Martin',
                role: 'student',
                email,
                token: 'mock-token'
            });
        }, 600);
    });
};

export const mockRegister = async (data) => {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ success: true, user: { ...data, role: data.role || 'student' } }), 600);
    });
};
