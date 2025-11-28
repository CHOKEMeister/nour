
import React from 'react';

interface SacredGeometryProps {
    level: number;
    progress: number; // 0 to 100
    size?: number;
}

export const SacredGeometry: React.FC<SacredGeometryProps> = ({ level, progress, size = 300 }) => {
    // Le motif devient plus complexe avec le niveau
    const layers = Math.min(3 + Math.floor(level / 5), 8);
    const glowColor = "shadow-[0_0_30px_rgba(245,158,11,0.3)]";

    return (
        <div className={`relative flex items-center justify-center ${glowColor}`} style={{ width: size, height: size }}>
            {/* Background Aura */}
            <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-3xl animate-pulse-slow"></div>

            <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow duration-[120s]">
                <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F59E0B" />
                        <stop offset="100%" stopColor="#D97706" />
                    </linearGradient>
                </defs>

                {/* Base Circles */}
                {[...Array(layers)].map((_, i) => {
                    const radius = 90 - (i * 10);
                    return (
                        <circle 
                            key={`circle-${i}`}
                            cx="100" 
                            cy="100" 
                            r={radius} 
                            fill="none" 
                            stroke="url(#goldGradient)" 
                            strokeWidth={i === 0 ? "1" : "0.5"}
                            className="opacity-40"
                            strokeDasharray={i % 2 === 0 ? "4 4" : ""}
                        />
                    );
                })}

                {/* The Geometric Star (Rub el Hizb style) - Rotates slowly */}
                <g transform="translate(100, 100)">
                    {[0, 45].map((rot) => (
                        <rect
                            key={rot}
                            x="-50"
                            y="-50"
                            width="100"
                            height="100"
                            fill="none"
                            stroke="url(#goldGradient)"
                            strokeWidth="2"
                            transform={`rotate(${rot})`}
                            className="opacity-80"
                        />
                    ))}
                    {/* Inner filled square based on progress */}
                    <rect
                        x="-30"
                        y="-30"
                        width="60"
                        height="60"
                        fill="url(#goldGradient)"
                        className="opacity-20 animate-pulse"
                        transform="rotate(45)"
                    />
                </g>

                {/* Progress Ring */}
                <circle
                    cx="100"
                    cy="100"
                    r="95"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="4"
                    className="opacity-10"
                />
                <circle
                    cx="100"
                    cy="100"
                    r="95"
                    fill="none"
                    stroke="url(#goldGradient)"
                    strokeWidth="4"
                    strokeDasharray="600"
                    strokeDashoffset={600 - (600 * progress) / 100}
                    strokeLinecap="round"
                    transform="rotate(-90 100 100)"
                    className="transition-all duration-1000 ease-out drop-shadow-lg"
                />
            </svg>

            {/* Center Level Indicator */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Niveau</span>
                <span className="text-4xl font-serif font-bold text-slate-800 dark:text-white">{level}</span>
            </div>
        </div>
    );
};
