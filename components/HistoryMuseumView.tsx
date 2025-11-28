
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { HISTORICAL_ERAS, HISTORICAL_EVENTS, HistoricalEvent, HistoricalEra } from '../data/history-data.ts';

interface HistoryMuseumViewProps {
    onBack: () => void;
}

// --- COMPONENTS ---

const EraSelector: React.FC<{ 
    eras: HistoricalEra[]; 
    selectedId: string; 
    onSelect: (id: string) => void;
}> = ({ eras, selectedId, onSelect }) => {
    return (
        <div className="flex overflow-x-auto gap-3 pb-4 mb-4 scrollbar-hide snap-x px-1">
            {eras.map(era => {
                const isSelected = selectedId === era.id;
                // Map colors to Tailwind classes safely
                const colorMap: any = {
                    indigo: 'bg-indigo-100 text-indigo-700 border-indigo-200',
                    teal: 'bg-teal-100 text-teal-700 border-teal-200',
                    rose: 'bg-rose-100 text-rose-700 border-rose-200',
                    amber: 'bg-amber-100 text-amber-700 border-amber-200',
                    sky: 'bg-sky-100 text-sky-700 border-sky-200',
                    emerald: 'bg-emerald-100 text-emerald-700 border-emerald-200',
                    slate: 'bg-slate-100 text-slate-700 border-slate-200',
                    violet: 'bg-violet-100 text-violet-700 border-violet-200',
                    fuchsia: 'bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200',
                };
                const activeClass = isSelected 
                    ? 'bg-[rgb(var(--color-primary))] text-white shadow-md scale-105 border-transparent' 
                    : (colorMap[era.colorClass] || 'bg-slate-100 text-slate-700 border-slate-200');

                return (
                    <button
                        key={era.id}
                        onClick={() => onSelect(era.id)}
                        className={`snap-center flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${activeClass}`}
                    >
                        {era.title}
                    </button>
                );
            })}
        </div>
    );
};

const TimelineEvent: React.FC<{ event: HistoricalEvent, index: number }> = ({ event, index }) => {
    return (
        <div className="relative pl-8 pb-8 group animate-slide-in-up" style={{ animationDelay: `${index * 100}ms` }}>
            {/* Timeline Line */}
            <div className="absolute top-0 left-[11px] h-full w-[2px] bg-[rgb(var(--color-border))] group-last:h-0"></div>
            
            {/* Node */}
            <div className="absolute top-0 left-0 w-6 h-6 rounded-full bg-[rgb(var(--color-bg-base))] border-4 border-[rgb(var(--color-primary))] shadow-sm z-10 group-hover:scale-125 transition-transform duration-300"></div>

            {/* Content Card */}
            <div className="card-clean p-5 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-2">
                    <span className="px-2 py-1 bg-[rgb(var(--color-bg-subtle))] text-[rgb(var(--color-primary))] text-xs font-bold rounded uppercase tracking-wider">
                        {event.year}
                    </span>
                    <i className={`fa-solid ${event.icon} text-[rgb(var(--color-text-muted))] opacity-50`}></i>
                </div>
                <h3 className="text-lg font-bold text-[rgb(var(--color-text-main))] mb-2">{event.title}</h3>
                <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed">
                    {event.description}
                </p>
            </div>
        </div>
    );
};

const HistoryMuseumView: React.FC<HistoryMuseumViewProps> = ({ onBack }) => {
    const [selectedEraId, setSelectedEraId] = useState<string>(HISTORICAL_ERAS[0].id);
    
    const currentEra = HISTORICAL_ERAS.find(e => e.id === selectedEraId);
    const currentEvents = useMemo(() => HISTORICAL_EVENTS.filter(e => e.eraId === selectedEraId), [selectedEraId]);

    return (
        <div className="pb-20 md:pb-6 min-h-screen animate-fade-in">
            
            {/* Header */}
            <div className="flex items-center justify-between mb-6 px-1">
                <button onClick={onBack} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition-colors font-semibold">
                    <i className="fa-solid fa-arrow-left mr-2"></i> Retour
                </button>
                <h1 className="text-xl font-extrabold text-[rgb(var(--color-text-main))]">Frise Historique</h1>
                <div className="w-16"></div> {/* Spacer */}
            </div>

            {/* Era Navigation - Sticky Borderless */}
            <div className="sticky top-0 z-20 bg-[rgb(var(--color-bg-base))]/95 backdrop-blur-sm py-2 -mx-4 px-4 mb-6 border-none">
                <EraSelector eras={HISTORICAL_ERAS} selectedId={selectedEraId} onSelect={setSelectedEraId} />
            </div>

            {/* Era Description */}
            {currentEra && (
                <div className="text-center mb-8 px-4">
                    <h2 className="text-2xl font-bold text-[rgb(var(--color-text-main))] mb-2">{currentEra.title}</h2>
                    <p className="text-[rgb(var(--color-text-muted))] max-w-lg mx-auto text-sm italic leading-relaxed">
                        "{currentEra.summary}"
                    </p>
                </div>
            )}

            {/* Timeline Feed */}
            <div className="max-w-2xl mx-auto px-2">
                {currentEvents.map((event, index) => (
                    <TimelineEvent key={event.id} event={event} index={index} />
                ))}
                
                {/* End Node */}
                <div className="relative pl-8 pt-2 opacity-50">
                    <div className="absolute top-0 left-[11px] h-8 w-[2px] bg-gradient-to-b from-[rgb(var(--color-border))] to-transparent"></div>
                    <div className="absolute top-0 left-[9px] w-1.5 h-1.5 rounded-full bg-[rgb(var(--color-border))]"></div>
                    <p className="text-xs text-[rgb(var(--color-text-muted))] italic">Fin de la période</p>
                </div>
            </div>
        </div>
    );
};

export default HistoryMuseumView;
