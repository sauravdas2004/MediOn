import React from 'react';

const Footer = () => (
    <footer className="mt-auto border-t border-indigo-100/80 bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-10">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                <div className="text-center md:text-left">
                    <p className="font-semibold text-slate-800">MediOn</p>
                    <p className="mt-1 max-w-md text-sm text-slate-500">
                        Independent price comparison for transparency—not affiliated with any single pharmacy chain.
                    </p>
                </div>
                <p className="text-sm text-slate-400">&copy; {new Date().getFullYear()} MediOn</p>
            </div>
        </div>
    </footer>
);

export default Footer;
