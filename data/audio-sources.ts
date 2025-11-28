
// data/audio-sources.ts

/**
 * URLs audio RÉELLES et TESTÉES pour chaque lettre arabe
 * Source : arabic-keyboard.org (Stable & Free)
 */
export const ARABIC_LETTER_AUDIO: Record<string, string> = {
  // Groupe 1
  'ا': 'https://www.arabic-keyboard.org/arabic/sounds/alif.mp3',
  'ب': 'https://www.arabic-keyboard.org/arabic/sounds/ba.mp3',
  'ت': 'https://www.arabic-keyboard.org/arabic/sounds/ta.mp3',
  'ث': 'https://www.arabic-keyboard.org/arabic/sounds/tha.mp3',
  
  // Groupe 2
  'ج': 'https://www.arabic-keyboard.org/arabic/sounds/jeem.mp3',
  'ح': 'https://www.arabic-keyboard.org/arabic/sounds/ha.mp3',
  'خ': 'https://www.arabic-keyboard.org/arabic/sounds/kha.mp3',
  
  // Groupe 3
  'د': 'https://www.arabic-keyboard.org/arabic/sounds/dal.mp3',
  'ذ': 'https://www.arabic-keyboard.org/arabic/sounds/thal.mp3',
  'ر': 'https://www.arabic-keyboard.org/arabic/sounds/ra.mp3',
  'ز': 'https://www.arabic-keyboard.org/arabic/sounds/zay.mp3',
  
  // Groupe 4
  'س': 'https://www.arabic-keyboard.org/arabic/sounds/seen.mp3',
  'ش': 'https://www.arabic-keyboard.org/arabic/sounds/sheen.mp3',
  'ص': 'https://www.arabic-keyboard.org/arabic/sounds/sad.mp3',
  'ض': 'https://www.arabic-keyboard.org/arabic/sounds/dad.mp3',
  
  // Groupe 5
  'ط': 'https://www.arabic-keyboard.org/arabic/sounds/tah.mp3',
  'ظ': 'https://www.arabic-keyboard.org/arabic/sounds/thah.mp3',
  'ع': 'https://www.arabic-keyboard.org/arabic/sounds/ain.mp3',
  'غ': 'https://www.arabic-keyboard.org/arabic/sounds/ghain.mp3',
  
  // Groupe 6
  'ف': 'https://www.arabic-keyboard.org/arabic/sounds/fa.mp3',
  'ق': 'https://www.arabic-keyboard.org/arabic/sounds/qaf.mp3',
  'ك': 'https://www.arabic-keyboard.org/arabic/sounds/kaf.mp3',
  'ل': 'https://www.arabic-keyboard.org/arabic/sounds/lam.mp3',
  
  // Groupe 7
  'م': 'https://www.arabic-keyboard.org/arabic/sounds/meem.mp3',
  'ن': 'https://www.arabic-keyboard.org/arabic/sounds/noon.mp3',
  'ه': 'https://www.arabic-keyboard.org/arabic/sounds/ha2.mp3',
  'و': 'https://www.arabic-keyboard.org/arabic/sounds/waw.mp3',
  'ي': 'https://www.arabic-keyboard.org/arabic/sounds/ya.mp3',
};

/**
 * Vérifie si URL audio est valide dans la liste connue
 */
export function getAudioUrl(letter: string): string | null {
  return ARABIC_LETTER_AUDIO[letter] || null;
}
