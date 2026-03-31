import React, { useState } from 'react';

const AuthForm = ({ type, onSubmit, setError }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await onSubmit({ name, email, password });
        } catch (err) {
            const message = err.response?.data?.msg || `An error occurred during ${type}.`;
            setError(message);
        } finally {
            setLoading(false);
        }
    };
    
    return (
        <div className="mx-auto mt-8 max-w-md rounded-2xl border border-indigo-100/80 bg-white/90 p-8 shadow-xl shadow-indigo-100/50 backdrop-blur-sm">
            <h2 className="mb-2 text-center text-3xl font-bold text-slate-900">
                {type === 'login' ? 'Welcome back' : 'Join MediOn'}
            </h2>
            <p className="mb-8 text-center text-sm text-slate-500">
                {type === 'login' ? 'Sign in to save your searches' : 'Create your free account'}
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
                {type === 'register' && (
                     <div>
                        <label className="block text-sm font-medium text-slate-700">Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} required className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/15"/>
                    </div>
                )}
                <div>
                    <label className="block text-sm font-medium text-slate-700">Email</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/15"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700">Password</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1.5 block w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/15"/>
                </div>
                <button type="submit" disabled={loading} className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-50">
                    {loading ? 'Please wait…' : (type === 'login' ? 'Sign in' : 'Create account')}
                </button>
            </form>
        </div>
    );
};

export default AuthForm;
