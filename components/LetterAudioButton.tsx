
import React, { useState, useRef, useEffect } from 'react';

interface LetterAudioButtonProps {
  letter: string;
  audioUrl: string;
  autoPlay?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const LetterAudioButton: React.FC<LetterAudioButtonProps> = ({ 
  letter, 
  audioUrl, 
  autoPlay = false,
  size = 'md' 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Reset states when url changes
    setHasError(false);
    setIsPlaying(false);
    setIsLoading(false);

    if (!audioUrl) {
        setHasError(true);
        return;
    }

    // Create audio element
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    
    // Event listeners
    const onCanPlay = () => {
      setIsLoading(false);
      if (autoPlay) {
        playAudio();
      }
    };

    const onEnded = () => {
      setIsPlaying(false);
    };

    const onError = (e: Event) => {
      console.error(`❌ Erreur audio pour ${letter}:`, e);
      setHasError(true);
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener('canplaythrough', onCanPlay);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    // Start loading
    audio.load();

    // Cleanup
    return () => {
      audio.pause();
      audio.removeEventListener('canplaythrough', onCanPlay);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audioRef.current = null;
    };
  }, [audioUrl, letter]);

  const playAudio = async () => {
    if (!audioRef.current || hasError) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setIsPlaying(false);
        return;
      }

      setIsLoading(true);
      
      // Reset if already played
      if (audioRef.current.currentTime > 0) {
        audioRef.current.currentTime = 0;
      }

      await audioRef.current.play();
      setIsPlaying(true);
      setIsLoading(false);
    } catch (error) {
      console.error('Erreur lecture audio:', error);
      setIsLoading(false);
      setIsPlaying(false);
      setHasError(true);
    }
  };

  // Sizes
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-14 h-14 text-xl'
  };

  const iconSize = {
    sm: 'fa-xs',
    md: 'fa-sm',
    lg: 'fa-lg'
  };

  if (hasError) {
    return (
      <button
        disabled
        className={`${sizeClasses[size]} flex items-center justify-center rounded-full bg-red-100 text-red-400 cursor-not-allowed`}
        title="Audio non disponible"
      >
        <i className={`fa-solid fa-volume-xmark ${iconSize[size]}`}></i>
      </button>
    );
  }

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        playAudio();
      }}
      disabled={isLoading}
      className={`${sizeClasses[size]} flex items-center justify-center rounded-full transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 ${
        isPlaying 
          ? 'bg-[rgb(var(--color-primary))] text-white' 
          : 'bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-base))] hover:bg-[rgb(var(--color-border))]'
      }`}
      title={isPlaying ? 'Arrêter' : `Écouter ${letter}`}
    >
      {isLoading ? (
        <i className={`fa-solid fa-spinner fa-spin ${iconSize[size]}`}></i>
      ) : (
        <i className={`fa-solid ${isPlaying ? 'fa-volume-high animate-pulse' : 'fa-play'} ${iconSize[size]} ${isPlaying ? '' : 'ml-0.5'}`}></i>
      )}
    </button>
  );
};
