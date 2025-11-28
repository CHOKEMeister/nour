// File: components/AudioMessage.tsx

import React, { useRef, useState, useEffect } from 'react';

interface AudioMessageProps {
    audioUrl: string;
    duration: number; // in seconds
    isMe: boolean;
}

const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds === 0) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

const AudioMessage: React.FC<AudioMessageProps> = ({ audioUrl, duration, isMe }) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);

    const togglePlayPause = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };
    
    useEffect(() => {
        const audio = audioRef.current;
        const updateProgress = () => {
            if (audio) {
                setProgress((audio.currentTime / audio.duration) * 100);
            }
        };
        const handleEnded = () => {
            setIsPlaying(false);
            setProgress(0);
        };
        
        audio?.addEventListener('timeupdate', updateProgress);
        audio?.addEventListener('ended', handleEnded);
        
        return () => {
            audio?.removeEventListener('timeupdate', updateProgress);
            audio?.removeEventListener('ended', handleEnded);
        };
    }, []);

    const playButtonBg = isMe ? 'bg-white/30' : 'bg-[rgba(var(--color-primary),0.2)]';
    const progressBarBg = isMe ? 'bg-white/30' : 'bg-[rgb(var(--color-border))]';
    const progressBarFill = isMe ? 'bg-white' : 'bg-[rgb(var(--color-primary))]';

    return (
        <div className="flex items-center gap-3 w-52">
            <audio ref={audioRef} src={audioUrl} className="hidden" />
            <button onClick={togglePlayPause} className={`flex-shrink-0 w-8 h-8 flex items-center justify-center ${playButtonBg} rounded-full`}>
                <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
            </button>
            <div className="flex-grow">
                <div className={`w-full ${progressBarBg} h-1 rounded-full`}>
                    <div className={`${progressBarFill} h-1 rounded-full`} style={{ width: `${progress}%` }}></div>
                </div>
                 <span className="text-xs opacity-80 mt-1 block">{formatTime(duration)}</span>
            </div>
        </div>
    );
};

export default AudioMessage;