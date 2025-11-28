import React, { useState, useEffect } from 'react';
// FIX: Changed import path to be explicit.
import { useData } from '../context/DataContext.tsx';

const WorldMap = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" className="w-full h-auto drop-shadow-lg fill-current text-[rgb(var(--color-border))]">
        <path d="M990,202.9c-1.2-1-2.6-1.9-4-2.7c-0.9-0.5-1.8-1-2.7-1.5c-2.9-1.5-6-2.3-9.2-2.3c-2,0-3.9,0.3-5.8,0.8
        c-1.1,0.3-2.2,0.7-3.2,1.2c-1.7,0.8-3.3,1.8-4.8,2.9c-1.3,1-2.5,2.1-3.6,3.3c-1,1.1-2,2.3-2.8,3.6c-1,1.5-1.8,3.1-2.5,4.8
        c-0.8,1.9-1.3,3.8-1.7,5.8c-0.5,2.4-0.7,4.8-0.5,7.2c0.2,2.3,0.7,4.6,1.6,6.8c0.8,2.1,1.9,4.1,3.2,6c1.2,1.7,2.6,3.3,4.2,4.8
        c1.3,1.2,2.7,2.3,4.2,3.2c2.1,1.3,4.3,2.4,6.6,3.2c2.6,0.9,5.3,1.4,8,1.4c2.6,0,5.1-0.4,7.6-1.2c2.1-0.7,4.1-1.6,6-2.8
        c1.8-1.1,3.5-2.4,5-3.9c1.5-1.5,2.8-3.2,3.9-5c1.1-1.8,2-3.8,2.7-5.9c0.7-2.1,1.1-4.2,1.2-6.4c0.1-2-0.1-4-0.5-6
        c-0.4-2-1.1-3.9-1.9-5.8c-0.9-1.9-2-3.8-3.3-5.5C992.5,205,991.3,203.9,990,202.9z"/>
        <path d="M968.3,243c-0.8-0.2-1.6-0.3-2.4-0.3c-1.8-0.1-3.6,0.2-5.3,0.8c-1.5,0.5-2.9,1.2-4.2,2.2c-1.2,1-2.3,2.2-3.1,3.5
        c-0.8,1.4-1.4,2.9-1.7,4.5c-0.4,1.8-0.5,3.6-0.2,5.4c0.3,1.9,0.9,3.8,1.8,5.5c1.1,2,2.5,3.8,4.2,5.3c1.6,1.4,3.5,2.5,5.5,3.3
        c1.8,0.7,3.6,1.1,5.5,1.1c1.2,0,2.4-0.2,3.6-0.5c1.3-0.4,2.6-0.9,3.8-1.6c1.3-0.8,2.5-1.7,3.6-2.8c1.1-1.1,2.1-2.4,2.9-3.7
        c0.8-1.4,1.4-2.9,1.7-4.5c0.3-1.6,0.4-3.2,0.2-4.8c-0.2-1.7-0.7-3.4-1.4-5c-0.7-1.6-1.6-3.1-2.7-4.4c-1-1.2-2.2-2.3-3.5-3.2
        c-1.3-0.9-2.7-1.6-4.2-2.2C970.3,243.2,969.3,243.1,968.3,243z"/>
        <path d="M83,439.5c-0.3,0.2-0.5,0.4-0.8,0.6c-0.9,0.8-1.9,1.5-2.9,2.2c-1.9,1.3-3.9,2.4-6,3.3c-3,1.3-6,2-9.2,2
        c-3.1,0-6.1-0.6-9-1.8c-3.2-1.3-6.2-3.1-8.9-5.4c-2.7-2.3-5-5-6.8-8.2c-1.8-3.2-3-6.7-3.6-10.4c-0.5-3-0.6-6.1-0.3-9.1
        c0.3-3.3,1.1-6.5,2.3-9.6c1.3-3.2,3-6.2,5.1-8.9c2-2.6,4.3-4.9,6.9-6.8c2.6-1.9,5.5-3.5,8.5-4.7c3.1-1.2,6.2-1.9,9.5-2
        c0.6,0,1.2-0.1,1.8-0.1c1.5,0,3,0.1,4.4,0.4c2.8,0.5,5.5,1.3,8.1,2.4c3.4,1.5,6.6,3.5,9.5,6c2.8,2.4,5.3,5.2,7.3,8.3
        c2,3,3.5,6.3,4.4,9.7c0.8,2.9,1.1,5.8,1,8.7c-0.1,2.9-0.7,5.8-1.6,8.5c-1,2.8-2.3,5.5-4,8c-1.5,2.2-3.2,4.2-5.2,6
        C85.5,438.9,84.2,439.3,83,439.5z"/>
        <path d="M0,239.1c1.3,1.6,2.7,3.1,4.2,4.5c3.2,3.1,6.8,5.7,10.6,7.9c3.8,2.2,7.8,3.9,11.9,5.1c4.2,1.3,8.5,2,12.8,2
        c6.5,0,13-1.1,19.2-3.3c5.4-1.9,10.6-4.6,15.4-8c4.6-3.2,8.8-7.1,12.5-11.5c3.7-4.4,6.8-9.4,9.3-14.7c2.3-4.9,3.9-10.1,4.9-15.4
        c1-5.3,1.4-10.7,1.1-16.1c-0.2-4.1-0.9-8.1-2.1-12c-1.3-4.1-3.2-8-5.6-11.7c-2.4-3.7-5.3-7-8.6-9.8c-3.3-2.8-7-5.2-10.9-7
        c-4-1.9-8.2-3.2-12.4-3.9c-4.3-0.7-8.6-0.8-12.9-0.3c-4.4,0.5-8.8,1.6-13,3.3c-4.2,1.7-8.2,3.9-11.9,6.7
        c-3.8,2.8-7.2,6.1-10.1,9.8c-2.9,3.7-5.2,7.7-6.9,12c-1.7,4.2-2.7,8.6-3,13.1c-0.4,4.5-0.2,9,0.7,13.4
        C0.6,231.1,0.2,235.1,0,239.1z"/>
        <path d="M502.8,145.2c-5.8,0.3-11.5,1.4-17,3.3c-5.9,2.1-11.5,5-16.7,8.6c-5.1,3.5-9.7,7.7-13.8,12.4c-4.1,4.7-7.5,9.9-10.3,15.5
        c-2.8,5.6-4.9,11.5-6.2,17.6c-1.3,6.1-1.7,12.3-1.3,18.5c0.4,6.1,1.7,12.1,3.7,17.9c2,5.7,4.7,11.2,7.9,16.4
        c4.9,7.9,11,14.9,18.2,20.7c6.7,5.4,14.2,9.5,22.2,12.3c7.8,2.7,16,4,24.2,3.8c8.1-0.2,16.2-1.9,23.8-5
        c7.5-3,14.5-7.4,20.7-12.8c6.1-5.3,11.2-11.6,15.3-18.5c4-6.8,6.8-14.3,8.4-22.2c1.6-7.8,1.9-15.8,0.9-23.7
        c-1-7.8-3.2-15.4-6.6-22.5c-3.4-7-8-13.5-13.6-19.2c-5.5-5.6-11.9-10.4-19-14.1c-7-3.7-14.5-6.3-22.2-7.8
        C516,145.7,509.4,145,502.8,145.2z"/>
        <path d="M363.8,123.3c-11.3,5.7-21.4,13.4-30,22.8c-8.4,9.1-15,19.8-19.7,31.4c-4.5,11.3-7,23.4-7.4,35.7
        c-0.4,12.3,1.3,24.6,5,36.3c3.7,11.6,9.3,22.5,16.7,32.2c7.2,9.5,16,17.7,26.1,24.2c9.8,6.3,20.7,10.9,32.2,13.6
        c11.3,2.6,22.9,3.2,34.4,1.8c11.3-1.4,22.4-4.8,32.8-9.9c10.1-5,19.5-11.7,27.8-19.7c8.1-7.9,14.9-17,20.1-27.1
        c5.1-9.9,8.5-20.7,9.9-31.8c1.4-11,0.8-22.3-1.8-33.2c-2.6-10.8-7.1-21-13.3-30.2c-6.1-9.1-13.8-17.1-22.8-23.7
        c-8.8-6.5-18.8-11.5-29.4-14.9c-10.4-3.3-21.2-5-32.2-4.9C385.7,117.8,374.9,119.9,363.8,123.3z"/>
        <path d="M738.1,121.1c-10.8-1.5-21.6-0.8-32.2,1.8c-10.4,2.6-20.4,7-29.4,12.8c-8.8,5.7-16.9,12.8-24.2,21
        c-7.2,8.1-13.3,17.4-18.1,27.5c-4.8,10.1-8.1,20.9-9.9,32.2c-1.8,11.3-2,22.8-0.5,34.1c1.4,11.3,4.7,22.3,9.5,32.5
        c4.8,10.1,11.1,19.4,18.8,27.5c7.5,8,16.4,14.8,26.1,20.1c9.5,5.2,19.9,8.9,30.7,10.9c10.7,2,21.6,2.3,32.5,0.8
        c10.8-1.5,21.4-4.8,31.4-9.5c9.8-4.7,18.8-10.9,26.8-18.5c7.8-7.5,14.5-16.4,19.7-26.1c5.2-9.7,8.8-20.3,10.6-31.4
        c1.8-11,1.8-22.3-0.2-33.3c-2-11-5.8-21.6-11.1-31.4c-5.2-9.7-11.9-18.5-19.7-26.1c-7.8-7.5-16.7-13.9-26.4-18.8
        C758.3,124.3,748.2,122.1,738.1,121.1z"/>
        <path d="M439,321.1c-1.8-0.2-3.6-0.3-5.5-0.3c-10.4-0.1-20.7,2.2-30,6.7c-9.1,4.4-17.4,10.8-24.2,18.8
        c-6.8,7.9-11.9,17.1-15,27.1c-3.1,10.1-4.1,20.7-2.9,31.1c1.2,10.4,4.5,20.4,9.5,29.4c5,9,11.7,17,19.7,23.5
        c7.9,6.5,17.1,11.5,27.1,14.7c9.9,3.1,20.4,4.4,30.7,3.6c10.2-0.8,20.2-3.6,29.4-8.1c9.1-4.5,17.4-10.7,24.2-18.5
        c6.8-7.8,11.9-16.9,15-26.8c3.1-9.9,4.1-20.4,2.9-30.7c-1.2-10.2-4.5-20.2-9.5-29.1c-5-9-11.7-17.1-19.7-23.5
        c-7.9-6.5-17.1-11.5-27.1-14.7C455.3,322.9,447.2,321.4,439,321.1z"/>
        <path d="M722,460.6c-2,1.1-4.1,2.1-6.2,2.9c-4,1.5-8.1,2.3-12.3,2.3c-4.2,0-8.3-0.8-12.3-2.3c-4.2-1.6-8.1-3.9-11.7-6.9
        c-3.5-2.9-6.6-6.4-9.2-10.4c-2.6-4-4.5-8.4-5.8-13c-1.3-4.6-1.8-9.4-1.6-14.2c0.3-4.8,1.3-9.5,3.2-13.9c1.9-4.4,4.5-8.5,7.8-12.1
        c3.2-3.6,7.1-6.7,11.3-9.2c4.2-2.5,8.7-4.3,13.4-5.3c4.7-1,9.5-1.2,14.2-0.6c4.7,0.6,9.3,2,13.6,4.3c4.4,2.3,8.4,5.4,11.9,9.2
        c3.5,3.8,6.4,8.2,8.6,13c2.2,4.8,3.6,9.9,4.1,15.1c0.5,5.1,0.2,10.3-0.9,15.3c-1.1,5-3,9.8-5.8,14.2c-2.7,4.3-6.1,8.1-10.1,11.2
        C728.3,458.7,725.2,459.8,722,460.6z"/>
        <path d="M722.9,8.5c-11.3-1-22.6-0.3-33.6,2.1c-10.8,2.4-21.1,6.6-30.7,12.3c-9.5,5.6-18.1,12.8-25.5,21.3
        c-7.2,8.4-13.2,17.9-17.6,28.2c-4.4,10.2-7,21-7.8,32.2c-0.8,11.1-0.2,22.3,2.1,33.2c2.3,10.8,6.4,21.1,11.9,30.7
        c5.6,9.5,12.5,18.1,20.7,25.5c8.1,7.2,17.4,13.2,27.5,17.6c10.1,4.4,20.9,7,32.2,7.8c11.1,0.8,22.3,0.2,33.2-2.1
        c10.8-2.3,21.1-6.4,30.7-11.9c9.5-5.6,18.1-12.5,25.5-20.7c7.2-8.1,13.2-17.4,17.6-27.5c4.4-10.1,7-20.9,7.8-32.2
        c0.8-11.1,0.2-22.3-2.1-33.2c-2.3-10.8-6.4-21.1-11.9-30.7c-5.6-9.5-12.8-18.1-21-25.5c-8.1-7.2-17.7-13.2-28.2-17.6
        C744.1,10.7,733.8,8.9,722.9,8.5z"/>
    </svg>
);

const GlobalDuaCard: React.FC<{ title: string, initialCount: number, icon: string }> = ({ title, initialCount, icon }) => {
    const [count, setCount] = useState(initialCount);

    useEffect(() => {
        const timer = setInterval(() => {
            setCount(c => c + Math.floor(Math.random() * 3) + 1);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const handleJoin = () => {
        setCount(c => c + 1);
    };

    return (
        <div className="bg-[rgb(var(--color-bg-card))] p-4 rounded-xl shadow-lg text-center">
            <i className={`fa-solid ${icon} text-3xl text-[rgb(var(--color-primary))] mb-3`}></i>
            <h4 className="font-bold text-md text-[rgb(var(--color-text-base))]">{title}</h4>
            <p className="text-2xl font-bold text-[rgb(var(--color-primary))] my-2">{count.toLocaleString('fr-FR')}</p>
            <p className="text-xs text-[rgb(var(--color-text-muted))]">personnes actuellement</p>
            <button onClick={handleJoin} className="mt-4 w-full text-sm font-semibold bg-[rgb(var(--color-primary))] text-[rgb(var(--color-primary-content))] py-2 rounded-lg hover:bg-[rgb(var(--color-primary-focus))] transition">
                Rejoindre
            </button>
        </div>
    );
};


const UmmahLive: React.FC = () => {
    const { globalChallenges, currentUser, getPrayerLogForDate } = useData();
    const [prayerPings, setPrayerPings] = useState<{ x: number; y: number; key: number }[]>([]);
    
    const todayLog = getPrayerLogForDate(currentUser.id, new Date().toISOString().split('T')[0]);

    const addPing = () => {
        const newPing = {
            x: Math.random() * 95 + 2.5, // Avoid edges
            y: Math.random() * 95 + 2.5,
            key: Date.now() + Math.random(),
        };
        setPrayerPings(p => [...p, newPing]);
        // Remove the ping after its animation is roughly over
        setTimeout(() => {
            setPrayerPings(p => p.filter(ping => ping.key !== newPing.key));
        }, 2000);
    };

    // Simulate global prayers
    useEffect(() => {
        const globalPrayerInterval = setInterval(addPing, 2500);
        return () => clearInterval(globalPrayerInterval);
    }, []);

    // Effect to add a ping when the user completes a prayer
    useEffect(() => {
        // This is a simple way to detect a change. A more robust solution might compare previous and current logs.
        addPing();
    }, [todayLog.prayers.filter(p => p.completed).length]);

    return (
        <div className="pb-20 md:pb-0 max-w-4xl mx-auto space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-1 text-[rgb(var(--color-text-base))]">Carte de Prière en Direct</h2>
                <p className="text-[rgb(var(--color-text-muted))] mb-4">Voyez l'Ummah prier en temps réel à travers le monde.</p>
                <div className="relative bg-[rgb(var(--color-bg-card))] p-4 rounded-xl shadow-lg overflow-hidden">
                    <WorldMap />
                    {prayerPings.map(ping => (
                        <div key={ping.key} className="absolute w-3 h-3 transform -translate-x-1/2 -translate-y-1/2" style={{ left: `${ping.x}%`, top: `${ping.y}%` }}>
                            <div className="absolute inset-0 rounded-full bg-teal-400 opacity-75"></div>
                            <div className="absolute inset-0 rounded-full bg-teal-400 animate-ping-pulse"></div>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-1 text-[rgb(var(--color-text-base))]">Moments de Dua Mondiaux</h2>
                <p className="text-[rgb(var(--color-text-muted))] mb-4">Participez à des actes d'adoration collectifs.</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <GlobalDuaCard title="Récitent Ayat Al-Kursi" initialCount={1247} icon="fa-shield-halved" />
                    <GlobalDuaCard title="Font le Tasbih" initialCount={3456} icon="fa-hands-praying" />
                    <GlobalDuaCard title="Salawat sur le Prophète ﷺ" initialCount={2890} icon="fa-moon" />
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-1 text-[rgb(var(--color-text-base))]">Défis Communautaires</h2>
                <p className="text-[rgb(var(--color-text-muted))] mb-4">Relevez des défis spirituels avec des millions de musulmans.</p>
                <div className="space-y-4">
                    {globalChallenges.map(challenge => {
                        const progress = (challenge.currentProgress / challenge.goal) * 100;
                        return (
                            <div key={challenge.id} className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
                                <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">{challenge.title}</h3>
                                <p className="text-sm text-[rgb(var(--color-text-muted))] mt-1 mb-4">{challenge.description}</p>
                                <div className="w-full bg-[rgb(var(--color-bg-muted))] rounded-full h-4">
                                    <div className="bg-[rgb(var(--color-primary))] h-4 rounded-full transition-all duration-500" style={{ width: `${progress > 100 ? 100 : progress}%` }}></div>
                                </div>
                                <div className="flex justify-between text-sm font-semibold mt-2">
                                    <span className="text-[rgb(var(--color-primary))]">{challenge.currentProgress.toLocaleString('fr-FR')}</span>
                                    <span className="text-[rgb(var(--color-text-muted))]">{challenge.goal.toLocaleString('fr-FR')}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
};

export default UmmahLive;