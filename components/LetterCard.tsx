
import React from 'react';
import { LetterAudioButton } from './LetterAudioButton.tsx';

interface LetterCardProps {
  letter: string;
  name: string; // ex: "Alif"
  transliteration: string; // ex: "a"
  audioUrl: string;
}

export const LetterCard: React.FC<LetterCardProps> = ({ 
  letter, 
  name, 
  transliteration, 
  audioUrl 
}) => {
  return (
    <div className="bg-[rgb(var(--color-bg-card))] p-4 rounded-xl shadow-sm border border-[rgb(var(--color-border))] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
      {/* Grande lettre arabe */}
      <div className="text-center mb-3">
        <div 
          className="text-5xl font-bold mb-2 text-[rgb(var(--color-text-base))]"
          style={{ fontFamily: 'Amiri, serif' }}
        >
          {letter}
        </div>
        <div className="text-sm font-bold text-[rgb(var(--color-text-base))]">
          {name}
        </div>
        {transliteration && (
            <div className="text-xs text-[rgb(var(--color-text-muted))] uppercase tracking-wider mt-1">
            {transliteration}
            </div>
        )}
      </div>

      {/* Bouton audio centré */}
      <div className="flex justify-center pt-3 border-t border-[rgb(var(--color-border))]">
        <LetterAudioButton 
          letter={letter}
          audioUrl={audioUrl}
          size="md"
        />
      </div>
    </div>
  );
};
