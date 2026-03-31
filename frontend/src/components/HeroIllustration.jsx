import React from 'react';

/** Decorative hero art — indigo/violet mesh, not a stock asset from the original project */
export default function HeroIllustration() {
    return (
        <div className="relative mx-auto w-full max-w-lg aspect-square lg:max-w-none lg:aspect-auto lg:h-[420px]" aria-hidden>
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="blob1" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#c7d2fe" stopOpacity="0.9" />
                        <stop offset="0.5" stopColor="#ddd6fe" stopOpacity="0.6" />
                        <stop offset="1" stopColor="#e9d5ff" stopOpacity="0.4" />
                    </linearGradient>
                    <linearGradient id="pillGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop stopColor="#6366f1" />
                        <stop offset="1" stopColor="#8b5cf6" />
                    </linearGradient>
                    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="8" />
                    </filter>
                </defs>
                <circle cx="200" cy="200" r="160" fill="url(#blob1)" filter="url(#soft)" />
                <ellipse cx="120" cy="140" rx="90" ry="50" fill="#a5b4fc" fillOpacity="0.35" transform="rotate(-12 120 140)" />
                <ellipse cx="280" cy="260" rx="100" ry="55" fill="#c4b5fd" fillOpacity="0.4" transform="rotate(8 280 260)" />
                <rect x="88" y="168" width="224" height="64" rx="32" fill="url(#pillGrad)" opacity="0.95" />
                <rect x="108" y="188" width="184" height="24" rx="12" fill="#fff" fillOpacity="0.25" />
                <g opacity="0.9">
                    <rect x="100" y="92" width="16" height="56" rx="4" fill="#4f46e5" />
                    <rect x="84" y="108" width="48" height="16" rx="4" fill="#4f46e5" />
                </g>
                <g stroke="#6366f1" strokeWidth="3" strokeLinecap="round" opacity="0.85">
                    <path d="M260 100v40M280 120h-40" />
                </g>
                <g>
                    {[0, 1, 2, 3].map((i) => (
                        <rect
                            key={i}
                            x={300 + i * 14}
                            y={260 - i * 22}
                            width="10"
                            height={40 + i * 22}
                            rx="3"
                            fill="#818cf8"
                            fillOpacity={0.5 + i * 0.1}
                        />
                    ))}
                </g>
            </svg>
        </div>
    );
}
