import React from 'react';

const ResultsPage = ({ results, loading, error, query }) => {
    return (
        <div className="mx-auto max-w-4xl">
            <div className="mb-8 border-b border-indigo-100/80 pb-6">
                <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
                    Results for &ldquo;{query}&rdquo;
                </h2>
                <p className="mt-2 text-slate-500">Listed prices from pharmacies in your dataset</p>
            </div>
            {loading && <p className="text-center text-lg text-slate-600">Loading results…</p>}
            {error && <p className="text-center text-rose-600">{error}</p>}
            {!loading && results.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 py-16 text-center text-slate-500">
                    No matches. Try another spelling or generic name.
                </div>
            )}
            {!loading && results.length > 0 && (
                <ul className="space-y-4">
                    {results.map(result => (
                        <li
                            key={result.id}
                            className="grid grid-cols-1 gap-6 rounded-2xl border border-indigo-100/80 bg-white/90 p-6 shadow-md shadow-indigo-100/40 backdrop-blur-sm md:grid-cols-12 md:items-center"
                        >
                            <div className="md:col-span-5">
                                <h3 className="text-lg font-semibold text-indigo-800">{result.medicine.name}</h3>
                                <p className="text-slate-600">Generic: {result.medicine.genericName || '—'}</p>
                                <p className="mt-1 text-xs text-slate-400">{result.medicine.manufacturer}</p>
                            </div>
                            <div className="md:col-span-4">
                                <p className="font-semibold text-slate-800">{result.pharmacy.name}</p>
                                <p className="text-sm text-slate-600">{result.pharmacy.city}, {result.pharmacy.state}</p>
                            </div>
                            <div className="text-left md:col-span-3 md:text-right">
                                <p className="text-3xl font-bold tabular-nums text-violet-700">₹{result.price.toFixed(2)}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ResultsPage;
