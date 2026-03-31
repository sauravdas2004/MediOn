import React from 'react';

const LogoMark = () => (
    <svg className="h-9 w-9 shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <defs>
            <linearGradient id="navGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#7c3aed" />
            </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill="url(#navGrad)" />
        <path stroke="#fff" strokeWidth="2" strokeLinecap="round" d="M16 9v14M9 16h14" />
    </svg>
);

const Navbar = ({ user, navigate, onLogout }) => (
    <header className="sticky top-0 z-50 border-b border-indigo-100/80 bg-white/75 backdrop-blur-md">
        <nav className="container mx-auto flex items-center justify-between px-4 py-3">
            <button
                type="button"
                onClick={() => navigate('home')}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg text-left transition-opacity hover:opacity-90"
            >
                <LogoMark />
                <span className="text-xl font-bold tracking-tight text-slate-900">
                    Medi<span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">On</span>
                </span>
            </button>
            <div className="flex items-center gap-2 sm:gap-3">
                {user ? (
                    <>
                        <span className="hidden max-w-[200px] truncate text-sm text-slate-600 sm:block">Hi, {user.name}</span>
                        <button
                            type="button"
                            onClick={onLogout}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
                        >
                            Sign out
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            type="button"
                            onClick={() => navigate('login')}
                            className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-700"
                        >
                            Sign in
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('register')}
                            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500"
                        >
                            Create account
                        </button>
                    </>
                )}
            </div>
        </nav>
    </header>
);

export default Navbar;
