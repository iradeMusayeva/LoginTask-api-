import api from './axios';

export const login = async(email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
};

export const register = async(email, password, firstName, lastName) => {
    const { data } = await api.post('/auth/register', {
        email,
        password,
        firstName,
        lastName
    });
    return data;
};

export const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
};

export const getStoredUser = () => {
    const u = localStorage.getItem('user');
    try {
        return u ? JSON.parse(u) : null;
    } catch {
        return null;
    }
};