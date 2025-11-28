
import React, { useEffect, useState } from 'react';
import { useData } from '../context/DataContext.tsx';
import type { View } from '../types';

interface GreetingCardProps {
    onNavigate: (view: View) => void;
}

const GreetingCard: React.FC<GreetingCardProps> = ({ onNavigate }) => {
    const { currentUser, prayerTimes } = useData();
    
    // Determine time of day for dynamic greeting and gradient
    const hour = new Date().getHours();
    let greeting = "Salam";
    let subText = "Que la paix soit sur vous.";
    let bgGradient = "from-emerald-500 to-teal-600"; // Default Day
    let icon = "fa-sun";

    if (hour < 5) {
        greeting = "Bonne nuit";
        subText = "Le repos est aussi une adoration.";
        bgGradient = "from-indigo-900 to-slate-900";
        icon = "fa-moon";
    } else if (hour < 12) {
        greeting = "Sabah el Kheir";
        subText = "Un nouveau jour de baraka.";
        bgGradient = "from-amber-400 to-orange-500"; // Morning Gold
        icon = "fa-cloud-sun";
    } else if (hour < 18) {
        greeting = "Bonjour";
        subText = "Gardez le souvenir d'Allah.";
        bgGradient = "from-sky-400 to-blue-600"; // Afternoon Blue
        icon = "fa-sun";
    } else {
        greeting = "Masa el Kheir";
        subText = "Apaisez votre cœur ce soir.";
        bgGradient = "from-indigo-600 to-violet-800"; // Evening Purple
        icon = "fa-star-and-crescent";
    }

    return (
        <div 
            onClick={() => onNavigate('gamification')}
            className={`relative overflow-hidden rounded-3xl shadow-lg cursor-pointer group transition-transform duration-500 hover:scale-[1.01]`}
        >
            {/* Main Gradient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${bgGradient} transition-all duration-1000`}></div>
            
            {/* Geometric Pattern Overlay (SVG) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
                 style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}}>
            </div>

            {/* Glowing Orb Effect */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl animate-pulse-slow"></div>

            <div className="relative z-10 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="text-white space-y-1">
                    <div className="flex items-center gap-2 text-white/80 text-sm font-medium mb-1">
                        <i className={`fa-solid ${icon}`}></i>
                        <span>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
                        {greeting}, <br/>
                        <span className="opacity-90">{currentUser.displayName}</span>
                    </h1>
                    <p className="text-white/80 font-medium pt-1 text-sm md:text-base">{subText}</p>
                </div>

                {/* Circular Progress / Action Indicator */}
                <div className="mt-4 md:mt-0 flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-sm self-start md:self-auto">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-xs font-bold text-white uppercase tracking-wider">En ligne</span>
                </div>
            </div>
        </div>
    );
};

export default GreetingCard;
