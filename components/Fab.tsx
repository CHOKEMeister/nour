import React from 'react';
import type { View } from '../types';

interface FabProps {
    onNavigate: (view: View) => void;
}

const Fab: React.FC<FabProps> = ({ onNavigate }) => {
    return (
        <button
            onClick={() => onNavigate('chat')}
            className="md:hidden fixed bottom-6 right-6 w-16 h-16 bg-[rgb(var(--color-primary))] text-white rounded-full shadow-lg flex items-center justify-center z-30 transform transition-transform hover:scale-110 active:scale-95 animate-fade-in"
            aria-label="Ouvrir le chat"
        >
            <i className="fa-solid fa-comments fa-2x"></i>
        </button>
    );
};

export default Fab;