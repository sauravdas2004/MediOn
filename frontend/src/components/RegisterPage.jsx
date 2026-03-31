import React from "react";
import axios from 'axios';
import AuthForm from "./AuthForm";

const API_URL = import.meta.env.VITE_API_URL;

const RegisterPage = ({navigate, setToken, setError}) => {
    const handleRegister = async({name,email,password}) => {
        try {
            const res = await axios.post(`${API_URL}/auth/register`,{name,email,password});
            setToken(res.data.token);
            navigate('home');
        } catch (error) {
            console.error('Registration error:', error.response?.data || error.message);
            setError(error.response?.data?.msg || 'Registration failed');
        }
    };
    return (
        <>
            <AuthForm type="register" onSubmit={handleRegister} setError={setError} />
            <p className="mt-6 text-center text-sm text-slate-600">
                Already registered?{' '}
                <button type="button" onClick={() => navigate('login')} className="font-semibold text-indigo-600 hover:text-violet-600">
                    Sign in instead
                </button>
            </p>
        </>
    );
};

export default RegisterPage;
