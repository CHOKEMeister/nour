
import React, { useState, useRef, useEffect } from 'react';
import { PODCAST_DATA } from '../data/podcast-data.ts';
import type { PodcastSeries, Episode } from '../types.ts';
import { useData } from '../context/DataContext.tsx';

const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// --- COMPONENTS ---

const FeaturedBanner: React.FC<{ onPlay: () => void }> = ({ onPlay }) => (
    <div className="relative w-full h-64 rounded-2xl overflow-hidden shadow-xl mb-8 group cursor-pointer" onClick={onPlay}>
        <img src="https://images.unsplash.com/photo-1542322905-ae31131328d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Featured" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex flex-col justify-end">
            <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-md self-start mb-2">À LA UNE</span>
            <h2 className="text-2xl font-bold text-white mb-1">Histoires des Prophètes</h2>
            <p className="text-gray-300 text-sm mb-4">Redécouvrez la vie d'Adam (AS) avec une narration immersive.</p>
            <button className="bg-white text-black px-5 py-2 rounded-full font-bold text-sm self-start flex items-center gap-2 hover:bg-gray-100 transition">
                <i className="fa-solid fa-play"></i> Écouter maintenant
            </button>
        </div>
    </div>
);

const PlayerModal: React.FC<{ 
    episode: Episode; 
    series: PodcastSeries; 
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
    onFinish: (id: string) => void;
}> = ({ episode, series, onClose, onNext, onPrev, onFinish }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(episode.duration || 0);

    useEffect(() => {
        const audio = audioRef.current;
        if(!audio) return;

        audio.src = episode.audioSrc;
        audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));

        const updateProgress = () => {
            setCurrentTime(audio.currentTime);
            setProgress((audio.currentTime / audio.duration) * 100);
        };

        const handleLoadedMetadata = () => {
            if(!isNaN(audio.duration)) setDuration(audio.duration);
        }

        const handleEnded = () => {
            setIsPlaying(false);
            onFinish(episode.id); // Mark as finished
            onNext();
        }

        audio.addEventListener('timeupdate', updateProgress);
        audio.addEventListener('loadedmetadata', handleLoadedMetadata);
        audio.addEventListener('ended', handleEnded);

        return () => {
            audio.pause();
            audio.removeEventListener('timeupdate', updateProgress);
            audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
            audio.removeEventListener('ended', handleEnded);
        };
    }, [episode]);

    const togglePlay = () => {
        if(audioRef.current) {
            if(isPlaying) audioRef.current.pause();
            else audioRef.current.play();
            setIsPlaying(!isPlaying);
        }
    }

    const seek = (e: React.MouseEvent<HTMLDivElement>) => {
        if(!audioRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audioRef.current.currentTime = percent * audioRef.current.duration;
    }

    const skip = (amount: number) => {
        if(audioRef.current) audioRef.current.currentTime += amount;
    }

    return (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/80 backdrop-blur-xl animate-slide-in-up">
            {/* Top Bar */}
            <div className="flex justify-between items-center p-4">
                <button onClick={onClose} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition">
                    <i className="fa-solid fa-chevron-down"></i>
                </button>
                <span className="text-xs font-bold text-gray-400 tracking-widest">EN LECTURE</span>
                <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition">
                    <i className="fa-solid fa-ellipsis"></i>
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-64 h-64 rounded-2xl shadow-2xl overflow-hidden mb-8 border border-white/10">
                    <img src={series.coverArt} alt="Cover" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">{episode.title}</h2>
                <p className="text-gray-400 font-medium">{series.author}</p>
            </div>

            {/* Controls */}
            <div className="bg-gray-900/50 p-8 rounded-t-3xl border-t border-white/5">
                {/* Progress Bar */}
                <div className="mb-6">
                    <div className="h-1.5 bg-gray-700 rounded-full cursor-pointer group relative" onClick={seek}>
                        <div className="absolute h-full bg-white rounded-full group-hover:bg-teal-400 transition-colors" style={{width: `${progress}%`}}></div>
                        <div className="absolute h-4 w-4 bg-white rounded-full top-1/2 -mt-2 -ml-2 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" style={{left: `${progress}%`}}></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 mt-2 font-mono">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-between items-center max-w-xs mx-auto">
                    <button onClick={() => skip(-15)} className="text-white hover:text-teal-400 transition"><i className="fa-solid fa-rotate-left text-2xl"></i></button>
                    <button onClick={onPrev} className="text-gray-400 hover:text-white transition"><i className="fa-solid fa-backward-step text-2xl"></i></button>
                    <button onClick={togglePlay} className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition shadow-lg shadow-white/20">
                        <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play ml-1'} text-2xl`}></i>
                    </button>
                    <button onClick={onNext} className="text-gray-400 hover:text-white transition"><i className="fa-solid fa-forward-step text-2xl"></i></button>
                    <button onClick={() => skip(15)} className="text-white hover:text-teal-400 transition"><i className="fa-solid fa-rotate-right text-2xl"></i></button>
                </div>
            </div>
            <audio ref={audioRef} className="hidden" />
        </div>
    );
};

const IslamicPodcastPlayer: React.FC = () => {
    const { listenedPodcastIds, markPodcastAsListened } = useData();
    const [playingEpisode, setPlayingEpisode] = useState<{ep: Episode, series: PodcastSeries} | null>(null);

    const handlePlay = (series: PodcastSeries, ep: Episode) => {
        setPlayingEpisode({ ep, series });
    };

    const handleNext = () => {
        if (!playingEpisode) return;
        const { series, ep } = playingEpisode;
        const idx = series.episodes.findIndex(e => e.id === ep.id);
        if (idx < series.episodes.length - 1) {
            setPlayingEpisode({ series, ep: series.episodes[idx + 1] });
        }
    };

    const handlePrev = () => {
        if (!playingEpisode) return;
        const { series, ep } = playingEpisode;
        const idx = series.episodes.findIndex(e => e.id === ep.id);
        if (idx > 0) {
            setPlayingEpisode({ series, ep: series.episodes[idx - 1] });
        }
    };

    return (
        <div className="pb-20 md:pb-6 min-h-screen">
            <div className="mb-6 px-2">
                <h1 className="text-3xl font-extrabold text-[rgb(var(--color-text-base))]">Podcasts & Conférences</h1>
                <p className="text-[rgb(var(--color-text-muted))] mt-1">Écoutez, apprenez et méditez.</p>
            </div>

            <FeaturedBanner onPlay={() => {
                const s = PODCAST_DATA.find(s => s.id === 'farid-mounir-prophetes');
                if(s) handlePlay(s, s.episodes[0]);
            }} />

            <div className="space-y-6">
                <h3 className="text-lg font-bold text-[rgb(var(--color-text-base))] px-2">Séries Populaires</h3>
                <div className="grid grid-cols-1 gap-4">
                    {PODCAST_DATA.map(series => (
                        <div key={series.id} className="bg-[rgb(var(--color-bg-card))] p-4 rounded-xl shadow-sm border border-[rgb(var(--color-border))] flex gap-4 hover:shadow-md transition-shadow">
                            <img src={series.coverArt} alt={series.title} className="w-24 h-24 rounded-lg object-cover shadow-sm flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                                <h4 className="font-bold text-[rgb(var(--color-text-base))] truncate">{series.title}</h4>
                                <p className="text-xs text-[rgb(var(--color-primary))] font-bold uppercase mb-1">{series.author}</p>
                                <p className="text-sm text-[rgb(var(--color-text-muted))] line-clamp-2 mb-3">{series.description}</p>
                                <div className="flex gap-2">
                                    <button onClick={() => handlePlay(series, series.episodes[0])} className="px-3 py-1.5 bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] rounded-md text-xs font-bold flex items-center gap-2 transition">
                                        <i className="fa-solid fa-play"></i> Lancer
                                    </button>
                                    <button className="px-3 py-1.5 bg-[rgb(var(--color-bg-muted))] hover:bg-[rgb(var(--color-border))] rounded-md text-xs font-bold transition">
                                        {series.episodes.length} Épisodes
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {playingEpisode && (
                <PlayerModal 
                    episode={playingEpisode.ep} 
                    series={playingEpisode.series} 
                    onClose={() => setPlayingEpisode(null)}
                    onNext={handleNext}
                    onPrev={handlePrev}
                    onFinish={markPodcastAsListened}
                />
            )}
        </div>
    );
};

export default IslamicPodcastPlayer;
