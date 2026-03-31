import React from 'react';
import axios from 'axios';
import AuthForm from "./AuthForm";

const API_URL = import.meta.env.VITE_API_URL;

const LoginPage = ({navigate, setToken, setError}) => {
    const handleLogin = async({email,password}) => {
        const res = await axios.post(`${API_URL}/auth/login`,{email,password});
        setToken(res.data.token);
        navigate('home');
    };
    return (
        <>
            <AuthForm type='login' onSubmit={handleLogin} setError={setError}/>
            <p className="mt-6 text-center text-sm text-slate-600">
                New here?{' '}
                <button type="button" onClick={() => navigate('register')} className="font-semibold text-indigo-600 hover:text-violet-600">
                    Create an account
                </button>
            </p>
        </>
    ); 
};

export default LoginPage;
