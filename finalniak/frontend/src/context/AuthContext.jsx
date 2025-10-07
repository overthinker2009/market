import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';
import jwtDecode from 'jwt-decode';


export const AuthContext = createContext();


export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUser({ id: decoded.id, isAdmin: decoded.isAdmin });
            } catch (e) {
                localStorage.removeItem('token');
            }
        }
    }, []);


    async function login(email, password) {
        const res = await api.post('/auth/login', { email, password });
        localStorage.setItem('token', res.data.token);
        setUser({ id: res.data.user.id, isAdmin: res.data.user.isAdmin, name: res.data.user.name });
        return res.data;
    }
    function logout() {
        localStorage.removeItem('token');
        setUser(null);
    }


    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}