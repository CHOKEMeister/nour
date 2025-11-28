// File: components/SharedDuaMessage.tsx

import React from 'react';
import { DUAS } from '../data/dua-data';

interface SharedDuaMessageProps {
    duaId: number;
}

const SharedDuaMessage: React.FC<SharedDuaMessageProps> = ({ duaId }) => {
    const dua = DUAS.find(d => d.id === duaId);

    if (!dua) {
        return <div className="italic text-sm opacity-80">[Dua not found]</div>;
    }

    return (
        <div className="space-y-2 border-l-4 border-teal-400 pl-3">
            <p className="text-xs font-bold uppercase tracking-wider opacity-80">Dua partagée</p>
            <p className="font-medium opacity-90">{dua.translation}</p>
            <p className="text-right font-serif text-lg" dir="rtl">{dua.arabic}</p>
        </div>
    );
};

export default SharedDuaMessage;
