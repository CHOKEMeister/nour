
import React, { useState, useRef, useEffect } from 'react';

interface LetterAudioButtonTTSProps {
  letter: string;
  audioUrl?: string;
  autoPlay?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const LetterAudioButtonTTS: React.FC<LetterAudioButtonTTSProps> = ({ 
  letter, 
  audioUrl, 
  autoPlay = false,
  size = 'md' 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  // Si pas d'URL fournie ou erreur de chargement, on utilise le TTS
  const [useTTS, setUseTTS] = useState(!audioUrl);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Réinitialisation des états si la lettre ou l'URL change
    setIsPlaying(false);
    setIsLoading(false);
    setUseTTS(!audioUrl);

    if (audioUrl) {
        const audio = new Audio(audioUrl);
        audioRef.current = audio;

        const onEnded = () => setIsPlaying(false);
        const onError = (e: Event) => {
            console.warn(`❌ Erreur fichier audio pour "${letter}", bascule vers TTS.`, e);
            setUseTTS(true);
            setIsLoading(false);
        };
        const onCanPlay = () => {
            if (autoPlay && !useTTS) {
                handlePlay();
            }
        };

        audio.addEventListener('ended', onEnded);
        audio.addEventListener('error', onError);
        audio.addEventListener('canplaythrough', onCanPlay);

        return () => {
            audio.pause();
            audio.removeEventListener('ended', onEnded);
            audio.removeEventListener('error', onError);
            audio.removeEventListener('canplaythrough', onCanPlay);
            audioRef.current = null;
        };
    } else if (autoPlay) {
        // Autoplay immédiat si mode TTS par défaut
        handlePlay();
    }
  }, [letter, audioUrl]);

  const playTTS = () => {
    if (!('speechSynthesis' in window)) {
        console.error("Synthèse vocale non supportée par ce navigateur.");
        return;
    }

    // Annuler toute lecture en cours
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.lang = 'ar-SA'; // Arabe Saoudien pour une prononciation coranique standard
    utterance.rate = 0.8; // Légèrement ralenti pour l'apprentissage
    
    utterance.onstart = () => {
        setIsPlaying(true);
        setIsLoading(false);
    };
    
    utterance.onend = () => {
        setIsPlaying(false);
    };

    utterance.onerror = (e) => {
        console.error("Erreur TTS:", e);
        setIsPlaying(false);
        setIsLoading(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handlePlay = async () => {
    if (isPlaying) {
        // Arrêt
        if (useTTS) {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
        } else if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
            setIsPlaying(false);
        }
        return;
    }

    // Lecture
    if (useTTS) {
        playTTS();
    } else if (audioRef.current) {
        setIsLoading(true);
        try {
            // Tentative de lecture du fichier
            await audioRef.current.play();
            setIsPlaying(true);
            setIsLoading(false);
        } catch (error) {
            console.warn("Échec lecture fichier audio, tentative TTS...", error);
            setUseTTS(true);
            setIsLoading(false);
            playTTS(); // Fallback immédiat
        }
    }
  };

  // Styles de taille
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

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        handlePlay();
      }}
      disabled={isLoading && !useTTS} // Le TTS est instantané, pas de chargement réseau
      className={`${sizeClasses[size]} flex items-center justify-center rounded-full transition-all duration-200 shadow-sm hover:shadow-md active:scale-95 ${
        isPlaying 
          ? 'bg-[rgb(var(--color-primary))] text-white' 
          : 'bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-base))] hover:bg-[rgb(var(--color-border))]'
      } ${useTTS ? 'ring-1 ring-inset ring-amber-200/50' : ''}`} // Indicateur subtil si TTS utilisé
      title={isPlaying ? 'Arrêter' : `Écouter ${letter} ${useTTS ? '(Synthèse)' : '(Audio HD)'}`}
    >
      {isLoading ? (
        <i className={`fa-solid fa-spinner fa-spin ${iconSize[size]}`}></i>
      ) : (
        <i className={`fa-solid ${isPlaying ? 'fa-volume-high animate-pulse' : 'fa-play'} ${iconSize[size]} ${isPlaying ? '' : 'ml-0.5'}`}></i>
      )}
    </button>
  );
};
