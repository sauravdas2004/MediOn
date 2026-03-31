import React from 'react';
import HeroIllustration from './HeroIllustration';

const HomePage = ({ searchQuery, setSearchQuery, handleSearch, loading, error }) => (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-8 md:pt-14">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
            <div className="text-center lg:text-left">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 md:text-sm">
                    Prescription price clarity
                </p>
                <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-[2.75rem]">
                    See who charges less for the{' '}
                    <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">same medicine</span>
                </h1>
                <p className="mb-10 text-lg text-slate-600 md:text-xl">
                    Search by brand or generic name, then compare listed prices side by side—no more guessing at the counter.
                </p>
                <form onSubmit={handleSearch} className="mx-auto max-w-xl lg:mx-0">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="e.g. Paracetamol, Metformin…"
                            className="min-h-[52px] flex-1 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-slate-900 shadow-sm outline-none ring-indigo-500/0 transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-4 focus:ring-indigo-500/15"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="min-h-[52px] shrink-0 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:from-indigo-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? 'Searching…' : 'Compare prices'}
                        </button>
                    </div>
                    {error && <p className="mt-4 text-center text-sm text-rose-600 sm:text-left">{error}</p>}
                </form>
            </div>
            <div className="relative">
                <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-200/40 via-violet-200/30 to-transparent blur-2xl" />
                <HeroIllustration />
            </div>
        </div>
    </div>
);

export default HomePage;
