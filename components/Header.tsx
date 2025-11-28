
import React, { useState, useEffect } from 'react';
import type { View } from '../types';
import { useData } from '../context/DataContext.tsx';

interface HeaderProps {
    title: string;
    onNavigate: (view: View) => void;
    onMenuOpen: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onNavigate, onMenuOpen }) => {
    const { isKidsMode } = useData();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header 
            className={`sticky top-0 z-30 transition-all duration-500 safe-pt border-b-0 ${
                isScrolled 
                ? 'bg-[rgba(var(--color-bg-base),0.85)] backdrop-blur-xl shadow-sm' 
                : 'bg-transparent'
            }`}
        >
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left: Menu Button */}
                    <div className="flex items-center md:hidden">
                         <button onClick={onMenuOpen} className="p-2 -ml-2 rounded-full hover:bg-[rgb(var(--color-bg-muted))] transition text-[rgb(var(--color-text-base))] active:scale-95">
                            <i className="fa-solid fa-bars-staggered text-xl"></i>
                        </button>
                    </div>

                    {/* Center: Title */}
                    <h1 className={`text-lg font-extrabold text-center absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0 md:text-xl transition-all duration-300 ${isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 md:opacity-100 md:translate-y-0'}`}>
                        {title}
                        {isKidsMode && (
                             <div className="ml-2 inline-block animate-bounce">
                                <i className="fa-solid fa-kiwi-bird text-2xl text-amber-400"></i>
                             </div>
                        )}
                    </h1>

                    {/* Right: Actions */}
                    <div className="flex items-center ml-auto gap-3">
                         <button 
                            onClick={() => onNavigate('premium')} 
                            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-[rgb(var(--color-accent))] to-orange-400 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                        >
                            <i className="fa-solid fa-crown"></i> Premium
                        </button>

                        <div className="flex items-center gap-2">
                            <button onClick={() => onNavigate('chat')} className="relative p-2 w-10 h-10 flex items-center justify-center rounded-full text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] hover:bg-[rgb(var(--color-bg-muted))] transition active:scale-95">
                                <i className="fa-regular fa-comment-dots text-xl"></i>
                                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[rgb(var(--color-bg-card))] animate-pulse"></span>
                            </button>
                            <button onClick={() => onNavigate('profile')} className="md:hidden p-0.5 rounded-full active:scale-95 transition-transform shadow-sm">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-accent))] p-[2px]">
                                    <div className="w-full h-full rounded-full bg-[rgb(var(--color-bg-card))] flex items-center justify-center overflow-hidden">
                                         <i className="fa-solid fa-user text-sm text-[rgb(var(--color-text-muted))]"></i>
                                    </div>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
