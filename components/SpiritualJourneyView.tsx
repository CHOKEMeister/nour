
import React, { useState, useMemo } from 'react';
import { JOURNEY_STEPS, JourneyStep } from '../data/journey-data.ts';
import { useData } from '../context/DataContext.tsx';

// --- SUB-COMPONENTS ---

const ChallengeItem: React.FC<{ challenge: JourneyStep['challenges'][0], color: string }> = ({ challenge, color }) => {
    const progress = Math.min(100, (challenge.current / challenge.target) * 100);
    return (
        <div className="bg-white/50 p-3 rounded-lg border border-white/20">
            <div className="flex justify-between text-xs font-bold mb-1 text-slate-700">
                <span>{challenge.text}</span>
                <span>{challenge.current}/{challenge.target} {challenge.unit}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div className={`h-full rounded-full bg-${color}-500 transition-all duration-500`} style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
};

const StationCard: React.FC<{ step: JourneyStep, onClick: () => void }> = ({ step, onClick }) => {
    const bgColors: Record<string, string> = {
        rose: 'bg-rose-100 border-rose-300',
        amber: 'bg-amber-100 border-amber-300',
        emerald: 'bg-emerald-100 border-emerald-300',
        blue: 'bg-blue-100 border-blue-300',
        violet: 'bg-violet-100 border-violet-300',
        slate: 'bg-slate-100 border-slate-300',
    };
    
    const iconColors: Record<string, string> = {
        rose: 'text-rose-500',
        amber: 'text-amber-500',
        emerald: 'text-emerald-500',
        blue: 'text-blue-500',
        violet: 'text-violet-500',
        slate: 'text-slate-500',
    };

    const baseClass = bgColors[step.color] || bgColors.slate;
    const iconClass = iconColors[step.color] || iconColors.slate;

    return (
        <div 
            onClick={step.isUnlocked ? onClick : undefined}
            className={`relative w-full max-w-sm mx-auto p-5 rounded-2xl border-b-4 transition-transform duration-300 ${step.isUnlocked ? `${baseClass} cursor-pointer hover:scale-105 hover:shadow-lg` : 'bg-slate-200 border-slate-300 opacity-70 grayscale cursor-not-allowed'}`}
        >
            {/* Connector Line (Visual) */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-slate-300 -z-10"></div>

            <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm text-2xl ${iconClass}`}>
                    <i className={`fa-solid ${step.isUnlocked ? step.icon : 'fa-lock'}`}></i>
                </div>
                <div className="flex-1">
                    <h3 className="font-extrabold text-slate-800 text-lg">{step.title}</h3>
                    <p className="text-xs text-slate-600 leading-tight mt-1">{step.description}</p>
                </div>
            </div>

            {step.isUnlocked && (
                <div className="mt-4 space-y-2">
                    {step.challenges.map(c => <ChallengeItem key={c.id} challenge={c} color={step.color} />)}
                </div>
            )}
            
            {step.isCompleted && (
                <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow-md">
                    <i className="fa-solid fa-check text-xs"></i>
                </div>
            )}
        </div>
    );
};

const SpiritualJourneyView: React.FC = () => {
    const { currentUser, getPrayerLogForDate, getStreak, getSurahProgress, getLifetimeTasbihCount, journalEntries, completedLessons, readHadithIds, listenedPodcastIds } = useData();
    const [selectedStep, setSelectedStep] = useState<string | null>(null);

    // Dynamic calculation of journey progress
    const dynamicSteps = useMemo(() => {
        let previousStepCompleted = true; // First step is always unlocked

        return JOURNEY_STEPS.map((step, index) => {
            // Deep clone to avoid mutating original constant
            const dynamicStep = JSON.parse(JSON.stringify(step)) as JourneyStep;
            
            // Logic for Step 1
            if (step.id === 'station-1') {
                const todayLog = getPrayerLogForDate(currentUser.id, new Date().toISOString().split('T')[0]);
                const completedPrayers = todayLog.prayers.filter(p => p.completed).length;
                dynamicStep.challenges[0].current = completedPrayers;
                dynamicStep.challenges[1].current = readHadithIds.length;
            }
            // Logic for Step 2
            else if (step.id === 'station-2') {
                const streak = getStreak(currentUser.id);
                dynamicStep.challenges[0].current = streak.currentDays;
                // Checking if Al-Mulk (67) is marked as done
                const mulkProgress = getSurahProgress(currentUser.id, 67);
                dynamicStep.challenges[1].current = mulkProgress?.status === 'done' ? 3 : 0; 
            }
            // Logic for Step 3
            else if (step.id === 'station-3') {
                dynamicStep.challenges[0].current = getLifetimeTasbihCount(currentUser.id);
                dynamicStep.challenges[1].current = journalEntries.length;
            }
            // Logic for Step 4
            else if (step.id === 'station-4') {
                dynamicStep.challenges[0].current = Object.keys(completedLessons[currentUser.id] || {}).length >= 5 ? 1 : 0; // Approx logic for Level 1
                dynamicStep.challenges[1].current = listenedPodcastIds.length;
            }
            // Logic for Step 5 (Simplified logic)
            else if (step.id === 'station-5') {
                 // Assuming manual check or complex logic for Qiyam/Sadaqah in future
                 dynamicStep.challenges[0].current = 0; 
                 dynamicStep.challenges[1].current = 0;
            }

            // Determine completion status
            const allChallengesMet = dynamicStep.challenges.every(c => c.current >= c.target);
            dynamicStep.isCompleted = allChallengesMet;
            
            // Determine unlocked status based on previous step
            dynamicStep.isUnlocked = previousStepCompleted;
            
            // Update flag for next iteration
            previousStepCompleted = allChallengesMet;

            return dynamicStep;
        });
    }, [currentUser.id, getPrayerLogForDate, getStreak, getSurahProgress, getLifetimeTasbihCount, journalEntries, completedLessons, readHadithIds, listenedPodcastIds]);


    return (
        <div className="pb-20 md:pb-6 relative min-h-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
            
            {/* Header - Sticky Borderless */}
            <div className="text-center py-8 px-4 sticky top-0 z-10 bg-[rgb(var(--color-bg-base))]/90 backdrop-blur-sm border-none">
                <h2 className="text-2xl font-extrabold text-[rgb(var(--color-text-base))]">Votre Voyage Spirituel</h2>
                <p className="text-sm text-[rgb(var(--color-text-muted))]">Chaque étape vous rapproche du Créateur.</p>
            </div>

            {/* Map */}
            <div className="pt-12 px-4 space-y-12 pb-32">
                {/* Start Node */}
                <div className="flex justify-center">
                    <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 text-xs font-bold text-slate-500">
                        DÉPART
                    </div>
                </div>

                {dynamicSteps.map((step, index) => (
                    <StationCard 
                        key={step.id} 
                        step={step} 
                        onClick={() => setSelectedStep(step.id === selectedStep ? null : step.id)} 
                    />
                ))}

                {/* Future */}
                <div className="flex justify-center pt-8 opacity-50">
                    <div className="flex flex-col items-center gap-2">
                        <i className="fa-solid fa-infinity text-2xl text-[rgb(var(--color-text-muted))]"></i>
                        <span className="text-xs font-bold text-[rgb(var(--color-text-muted))]">Le voyage continue...</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SpiritualJourneyView;
