import api from './api';

const login = async (username, password) => {
    try {
        const response = await api.post('/auth/signin', {
            username,
            password,
        });
        if (response.data.token) {
            localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
    } catch (error) {
        if (!error.response) {
            console.warn("Backend unavailable, logging in as Demo User");
            const mockUser = {
                id: 1,
                username: username,
                email: 'demo@test.com',
                roles: ['ROLE_USER'],
                token: 'mock-jwt-token-demo-mode'
            };
            localStorage.setItem('user', JSON.stringify(mockUser));
            return mockUser;
        }
        throw error;
    }
};

const logout = () => {
    localStorage.removeItem('user');
};

const register = async (username, email, password) => {
    try {
        return await api.post('/auth/signup', {
            username,
            email,
            password,
        });
    } catch (error) {
        if (!error.response) {
            console.warn("Backend unavailable, registering as Demo User");
            return { message: "Demo registration successful" };
        }
        throw error;
    }
};

const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
};

const AuthService = {
    login,
    logout,
    register,
    getCurrentUser,
};

export default AuthService;
