
import React, { useState, useRef, useEffect } from 'react';
import { NOURANIYAH_LEVELS } from '../data/nouraniyah-data.ts';
import { useData } from '../context/DataContext.tsx';
import { LessonItem, NouraniyahLevel } from '../types.ts';
import ArabicWritingPractice from './ArabicWritingPractice.tsx';
import { LetterCard } from './LetterCard.tsx';

// --- SUB-COMPONENTS ---

// 1. Level Card
const LevelCard: React.FC<{ 
    level: NouraniyahLevel; 
    isLocked: boolean; 
    progress: number; 
    onClick: () => void 
}> = ({ level, isLocked, progress, onClick }) => {
    const isCompleted = progress === 100;
    const colorMap: Record<string, string> = {
        indigo: 'from-indigo-500 to-blue-600',
        teal: 'from-teal-500 to-emerald-600',
        amber: 'from-amber-500 to-orange-600',
        rose: 'from-rose-500 to-pink-600',
        violet: 'from-violet-500 to-purple-600',
        sky: 'from-sky-500 to-cyan-600'
    };
    const bgGradient = colorMap[level.color] || 'from-slate-500 to-slate-600';

    return (
        <div 
            onClick={isLocked ? undefined : onClick}
            className={`relative overflow-hidden rounded-xl shadow-sm border border-[rgb(var(--color-border))] transition-all duration-300 ${isLocked ? 'opacity-70 grayscale cursor-not-allowed' : 'cursor-pointer hover:shadow-md hover:-translate-y-0.5 bg-[rgb(var(--color-bg-card))]'}`}
        >
            <div className={`h-20 bg-gradient-to-r ${bgGradient} p-4 flex justify-between items-center text-white`}>
                <div className="flex items-center gap-3">
                    <div className="bg-white/20 backdrop-blur-md p-2 rounded-lg">
                        <i className={`fa-solid ${level.icon} text-xl`}></i>
                    </div>
                    <h3 className="text-lg font-bold">NIVEAU {level.id}</h3>
                </div>
                {level.isPremium && isLocked && <span className="bg-amber-400 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">PREMIUM</span>}
                {isLocked && !isCompleted && <i className="fa-solid fa-lock text-lg opacity-70"></i>}
                {isCompleted && <i className="fa-solid fa-check-circle text-xl text-white drop-shadow-md"></i>}
            </div>
            <div className="p-4">
                <p className="text-sm font-bold text-[rgb(var(--color-text-base))] mb-1">{level.title}</p>
                <p className="text-xs text-[rgb(var(--color-text-muted))] mb-3 line-clamp-2">{level.description}</p>
                
                {/* Progress Bar */}
                {!isLocked && (
                    <div className="w-full h-1.5 bg-[rgb(var(--color-bg-muted))] rounded-full overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${bgGradient}`} style={{ width: `${progress}%` }}></div>
                    </div>
                )}
                {isLocked && (
                    <div className="w-full h-1.5 bg-[rgb(var(--color-bg-muted))] rounded-full"></div>
                )}
            </div>
        </div>
    );
};

// 2. Lesson List Item
const LessonRow: React.FC<{ 
    lesson: LessonItem; 
    isCompleted: boolean; 
    isLocked: boolean;
    onClick: () => void 
}> = ({ lesson, isCompleted, isLocked, onClick }) => (
    <button 
        onClick={isLocked ? undefined : onClick}
        disabled={isLocked}
        className={`w-full flex items-center p-3 rounded-xl border mb-2 transition-all text-left ${
            isLocked 
                ? 'bg-[rgb(var(--color-bg-muted))] border-transparent opacity-60' 
                : 'bg-[rgb(var(--color-bg-card))] border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] hover:shadow-sm'
        }`}
    >
        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${
            isCompleted ? 'bg-green-100 text-green-600' : 
            isLocked ? 'bg-slate-200 text-slate-400' : 'bg-indigo-100 text-indigo-600'
        }`}>
            {isCompleted ? <i className="fa-solid fa-check text-xs"></i> : isLocked ? <i className="fa-solid fa-lock text-xs"></i> : <i className="fa-solid fa-play ml-0.5 text-xs"></i>}
        </div>
        <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm text-[rgb(var(--color-text-base))] truncate">{lesson.title}</h4>
            {lesson.subtitle && <p className="text-[10px] text-[rgb(var(--color-text-muted))] truncate">{lesson.subtitle}</p>}
        </div>
        <span className="text-[10px] font-bold bg-[rgb(var(--color-bg-muted))] px-2 py-0.5 rounded text-[rgb(var(--color-text-muted))] ml-2 flex-shrink-0">
            {lesson.duration}
        </span>
    </button>
);

// 3. Lesson Player
const LessonPlayer: React.FC<{ lesson: LessonItem; onComplete: () => void; onBack: () => void }> = ({ lesson, onComplete, onBack }) => {
    const [activeTab, setActiveTab] = useState<'learn' | 'quiz'>('learn');
    const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [quizCompleted, setQuizCompleted] = useState(false);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
    const audioRef = useRef<HTMLAudioElement>(null);

    const playAudio = (src: string) => {
        if (audioRef.current) {
            audioRef.current.src = src;
            audioRef.current.play().catch(e => console.error("Audio error:", e));
        }
    };

    const handleQuizAnswer = (optionIndex: number) => {
        if (feedback !== null) return; // Prevent double clicks
        setSelectedOption(optionIndex);
        
        const correctIndex = lesson.quiz?.[currentQuizIndex]?.correctAnswerIndex ?? 0;
        
        if (optionIndex === correctIndex) {
            setFeedback('correct');
            setScore(s => s + 1);
        } else {
            setFeedback('wrong');
        }

        setTimeout(() => {
            if (lesson.quiz && currentQuizIndex < lesson.quiz.length - 1) {
                setCurrentQuizIndex(idx => idx + 1);
                setSelectedOption(null);
                setFeedback(null);
            } else {
                setQuizCompleted(true);
                if (score + (optionIndex === correctIndex ? 1 : 0) >= (lesson.quiz?.length || 1) * 0.5) {
                    onComplete();
                }
            }
        }, 1500);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-100px)] md:h-auto animate-fade-in">
            {/* Player Header */}
            <div className="flex items-center justify-between mb-4 px-1">
                <button onClick={onBack} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] text-sm font-bold">
                    <i className="fa-solid fa-arrow-left mr-2"></i> Retour
                </button>
                <h2 className="font-bold text-base truncate max-w-[200px]">{lesson.title}</h2>
                <div className="w-8"></div>
            </div>

            {/* Tabs */}
            <div className="flex bg-[rgb(var(--color-bg-muted))] p-1 rounded-lg mb-4 mx-1">
                <button 
                    onClick={() => setActiveTab('learn')} 
                    className={`flex-1 py-1.5 text-xs font-bold rounded-md transition ${activeTab === 'learn' ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}
                >
                    <i className="fa-solid fa-book-open mr-2"></i> Cours
                </button>
                <button 
                    onClick={() => setActiveTab('quiz')} 
                    className={`flex-1 py-1.5 text-xs font-bold rounded-md transition ${activeTab === 'quiz' ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-primary))]' : 'text-[rgb(var(--color-text-muted))]'}`}
                >
                    <i className="fa-solid fa-clipboard-question mr-2"></i> Quiz
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto pb-10 px-1">
                <audio ref={audioRef} className="hidden" />
                
                {activeTab === 'learn' && (
                    <div className="space-y-4 animate-fade-in">
                        {lesson.sections.map((section, idx) => (
                            <div key={idx} className="bg-[rgb(var(--color-bg-card))] p-4 rounded-xl shadow-sm border border-[rgb(var(--color-border))]">
                                {section.title && <h3 className="text-base font-bold mb-2 text-[rgb(var(--color-text-base))]">{section.title}</h3>}
                                
                                {section.type === 'text' && <p className="text-sm text-[rgb(var(--color-text-base))] leading-relaxed">{section.content}</p>}
                                
                                {section.type === 'info_box' && (
                                    <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-3 rounded-r-lg">
                                        <div className="flex gap-2">
                                            <i className="fa-solid fa-circle-info text-blue-500 mt-0.5"></i>
                                            <p className="text-xs text-blue-800 dark:text-blue-200 leading-tight">{section.content}</p>
                                        </div>
                                    </div>
                                )}

                                {section.type === 'example' && (
                                    <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-lg text-center">
                                        <p className="font-mono text-sm">{section.content}</p>
                                    </div>
                                )}

                                {section.type === 'writing_practice' && section.letterToTrace && (
                                    <ArabicWritingPractice letter={section.letterToTrace} />
                                )}

                                {section.type === 'audio_grid' && section.items && (
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {section.items.map((item, i) => (
                                            <LetterCard 
                                                key={i}
                                                letter={item.arabic}
                                                name={item.transliteration}
                                                transliteration=""
                                                audioUrl={item.audioSrc}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        <button onClick={() => setActiveTab('quiz')} className="w-full py-3 bg-[rgb(var(--color-primary))] text-white font-bold rounded-xl shadow-lg hover:bg-[rgb(var(--color-primary-focus))] transition text-sm">
                            Passer au Quiz <i className="fa-solid fa-arrow-right ml-2"></i>
                        </button>
                    </div>
                )}

                {activeTab === 'quiz' && (
                    <div className="max-w-lg mx-auto animate-fade-in">
                        {!lesson.quiz || lesson.quiz.length === 0 ? (
                            <div className="text-center p-8">
                                <i className="fa-solid fa-clipboard-check text-5xl text-[rgb(var(--color-text-muted))] opacity-30 mb-4"></i>
                                <p className="text-sm text-[rgb(var(--color-text-muted))]">Pas de quiz pour cette leçon.</p>
                                <button onClick={onComplete} className="mt-6 px-6 py-2 bg-[rgb(var(--color-primary))] text-white rounded-lg text-sm font-bold">Terminer la leçon</button>
                            </div>
                        ) : quizCompleted ? (
                            <div className="text-center bg-[rgb(var(--color-bg-card))] p-8 rounded-2xl shadow-lg border border-[rgb(var(--color-border))]">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="fa-solid fa-trophy text-3xl text-green-500"></i>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Terminé !</h3>
                                <p className="text-sm mb-6 text-[rgb(var(--color-text-muted))]">Score : <span className="font-bold text-[rgb(var(--color-primary))]">{score}/{lesson.quiz.length}</span></p>
                                <div className="flex gap-3 justify-center">
                                    <button onClick={() => { setCurrentQuizIndex(0); setScore(0); setQuizCompleted(false); setFeedback(null); }} className="px-4 py-2 bg-[rgb(var(--color-bg-muted))] rounded-lg text-sm font-bold hover:bg-[rgb(var(--color-border))]">Rejouer</button>
                                    <button onClick={onComplete} className="px-4 py-2 bg-[rgb(var(--color-primary))] text-white rounded-lg text-sm font-bold shadow">Terminer</button>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-2xl shadow-lg border border-[rgb(var(--color-border))]">
                                <div className="w-full bg-[rgb(var(--color-bg-muted))] h-1.5 rounded-full mb-6">
                                    <div className="bg-[rgb(var(--color-primary))] h-full rounded-full transition-all duration-300" style={{ width: `${((currentQuizIndex + 1) / lesson.quiz.length) * 100}%` }}></div>
                                </div>
                                
                                <h3 className="text-lg font-bold mb-6 text-[rgb(var(--color-text-base))]">{lesson.quiz[currentQuizIndex].question}</h3>
                                
                                {lesson.quiz[currentQuizIndex].audioSrc && (
                                    <button 
                                        onClick={() => playAudio(lesson.quiz![currentQuizIndex].audioSrc!)}
                                        className="mx-auto mb-6 flex items-center justify-center w-14 h-14 rounded-full bg-[rgb(var(--color-primary))] text-white hover:scale-110 transition shadow-lg"
                                    >
                                        <i className="fa-solid fa-volume-high text-xl"></i>
                                    </button>
                                )}

                                <div className="space-y-3">
                                    {lesson.quiz[currentQuizIndex].options.map((option, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleQuizAnswer(idx)}
                                            disabled={feedback !== null}
                                            className={`w-full p-3 rounded-xl text-left border-2 text-sm font-semibold transition-all ${
                                                selectedOption === idx 
                                                    ? feedback === 'correct' 
                                                        ? 'bg-green-100 border-green-500 text-green-700' 
                                                        : 'bg-red-100 border-red-500 text-red-700'
                                                    : 'bg-[rgb(var(--color-bg-muted))] border-transparent hover:border-[rgb(var(--color-border))]'
                                            }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// --- MAIN VIEW ---

const NouraniyahView: React.FC = () => {
    const { completedLessons, toggleLessonCompleted, currentUser } = useData();
    const [viewState, setViewState] = useState<'hub' | 'level' | 'lesson'>('hub');
    const [activeLevelId, setActiveLevelId] = useState<number | null>(null);
    const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

    const activeLevel = NOURANIYAH_LEVELS.find(l => l.id === activeLevelId);
    const activeLesson = activeLevel?.lessons.find(l => l.id === activeLessonId);

    const handleLevelClick = (level: NouraniyahLevel) => {
        if (level.isPremium && !currentUser.isPremium && level.id > 2) {
            alert("Ce niveau est réservé aux membres Premium.");
            return;
        }
        setActiveLevelId(level.id);
        setViewState('level');
    };

    const handleLessonClick = (lessonId: string) => {
        setActiveLessonId(lessonId);
        setViewState('lesson');
    };

    const handleLessonComplete = () => {
        if (activeLessonId && !completedLessons[currentUser.id]?.includes(activeLessonId)) {
            toggleLessonCompleted(activeLessonId);
        }
        setViewState('level');
    };

    const getLevelProgress = (level: NouraniyahLevel) => {
        const total = level.lessons.length;
        if (total === 0) return 0;
        const userLessons = completedLessons[currentUser.id] || [];
        const completed = level.lessons.filter(l => userLessons.includes(l.id)).length;
        return (completed / total) * 100;
    };

    const isLevelLocked = (levelId: number) => {
        if (levelId === 1) return false;
        const prevLevel = NOURANIYAH_LEVELS.find(l => l.id === levelId - 1);
        if (!prevLevel) return false;
        return getLevelProgress(prevLevel) < 100;
    };

    const totalCompletedLessons = Object.values(completedLessons[currentUser.id] || {}).length;
    const totalLessons = NOURANIYAH_LEVELS.reduce((acc, l) => acc + l.lessons.length, 0);
    const globalPercentage = Math.round((totalCompletedLessons / totalLessons) * 100) || 0;

    // 1. HUB VIEW
    if (viewState === 'hub') {
        return (
            <div className="max-w-5xl mx-auto pb-20 md:pb-6 space-y-6 animate-fade-in">
                <div className="text-center space-y-1 px-2">
                    <h1 className="text-2xl font-extrabold text-[rgb(var(--color-text-base))]">Académie d'Arabe</h1>
                    <p className="text-sm text-[rgb(var(--color-text-muted))]">De zéro à la lecture du Coran.</p>
                </div>

                <div className="bg-[rgb(var(--color-bg-card))] p-5 rounded-xl shadow-sm border border-[rgb(var(--color-border))]">
                    <div className="flex justify-between items-end mb-2">
                        <div>
                            <p className="text-xs font-bold text-[rgb(var(--color-text-muted))] uppercase">Progression Globale</p>
                            <p className="text-xl font-bold text-[rgb(var(--color-text-base))]">{totalCompletedLessons}/{totalLessons} Leçons</p>
                        </div>
                        <span className="font-bold text-lg text-[rgb(var(--color-primary))]">{globalPercentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-[rgb(var(--color-bg-muted))] rounded-full overflow-hidden">
                        <div className="bg-[rgb(var(--color-primary))] h-full rounded-full" style={{ width: `${globalPercentage}%` }}></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {NOURANIYAH_LEVELS.map(level => {
                        const locked = isLevelLocked(level.id);
                        return (
                            <LevelCard 
                                key={level.id} 
                                level={level} 
                                isLocked={locked}
                                progress={getLevelProgress(level)}
                                onClick={() => handleLevelClick(level)} 
                            />
                        );
                    })}
                </div>
            </div>
        );
    }

    // 2. LEVEL DETAIL VIEW
    if (viewState === 'level' && activeLevel) {
        const userLessons = completedLessons[currentUser.id] || [];
        return (
            <div className="max-w-3xl mx-auto pb-20 md:pb-6 animate-slide-in-right">
                <button onClick={() => setViewState('hub')} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] mb-4 transition-colors text-sm font-bold">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    <span>Retour aux niveaux</span>
                </button>

                <div className="text-center mb-6">
                    <h1 className="text-xl font-extrabold text-[rgb(var(--color-text-base))]">{activeLevel.title}</h1>
                    <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1">{activeLevel.description}</p>
                </div>

                <div className="space-y-2">
                    {activeLevel.lessons.map((lesson, idx) => {
                        const isCompleted = userLessons.includes(lesson.id);
                        const isLocked = idx > 0 && !userLessons.includes(activeLevel.lessons[idx - 1].id);
                        return (
                            <LessonRow 
                                key={lesson.id} 
                                lesson={lesson} 
                                isCompleted={isCompleted}
                                isLocked={isLocked}
                                onClick={() => handleLessonClick(lesson.id)}
                            />
                        );
                    })}
                </div>
            </div>
        );
    }

    if (viewState === 'lesson' && activeLesson) {
        return (
            <LessonPlayer 
                lesson={activeLesson} 
                onComplete={handleLessonComplete}
                onBack={() => setViewState('level')}
            />
        );
    }

    return null;
};

export default NouraniyahView;
