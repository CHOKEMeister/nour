
import React, { useState, useRef, useEffect } from 'react';
import { useData } from '../context/DataContext.tsx';
import { useMockGamificationData } from '../hooks/useMockGamificationData.ts';
import { SUPEREROGATORY_PRAYER_NAMES, SupererogatoryPrayerSettings, AccentTheme } from '../types.ts';
import SyncModeSwitcher from './SyncModeSwitcher.tsx';
import { RECITERS } from '../data/reciters.ts';
import type { View } from '../types';

interface ProfileViewProps {
    onNavigate: (view: View) => void;
}

// --- COMPOSANTS UTILITAIRES ---

const SectionHeader: React.FC<{ title: string, icon: string }> = ({ title, icon }) => (
    <div className="flex items-center gap-3 mb-4 mt-2">
        <div className="w-8 h-8 rounded-lg bg-[rgb(var(--color-primary))]/10 flex items-center justify-center text-[rgb(var(--color-primary))]">
            <i className={`fa-solid ${icon}`}></i>
        </div>
        <h3 className="text-lg font-bold text-[rgb(var(--color-text-base))]">{title}</h3>
    </div>
);

const SettingCard: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = "" }) => (
    <div className={`bg-[rgb(var(--color-bg-card))] p-5 rounded-2xl shadow-sm border border-[rgb(var(--color-border))] ${className}`}>
        {children}
    </div>
);

// Nouveau composant CustomSelect optimisé
interface CustomSelectProps {
    label: string;
    value: string | number;
    options: { value: string | number; label: string }[];
    onChange: (val: any) => void;
    position?: 'top' | 'bottom';
}

const CustomSelect: React.FC<CustomSelectProps> = ({ label, value, options, onChange, position }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // Fermer si on clique ailleurs
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find(o => o.value == value);

    const menuPositionClass = position === 'top' 
        ? 'bottom-full mb-2 origin-bottom' 
        : 'top-full mt-2 origin-top';

    return (
        <div className={`mb-4 relative ${isOpen ? 'z-50' : 'z-0'}`} ref={containerRef}>
            <label className="text-xs font-bold text-[rgb(var(--color-text-muted))] uppercase mb-2 block ml-1">{label}</label>
            
            <div className="relative">
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-full flex justify-between items-center px-4 py-3.5 rounded-xl bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-base))] shadow-sm transition-all duration-200 ${isOpen ? 'ring-2 ring-[rgb(var(--color-primary))]/20' : 'hover:bg-[rgb(var(--color-border))]/50'}`}
                >
                    <span className="text-sm font-semibold truncate mr-2 text-left">
                        {selectedOption ? selectedOption.label : 'Sélectionner...'}
                    </span>
                    <i className={`fa-solid fa-chevron-down text-xs text-[rgb(var(--color-text-muted))] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
                </button>

                {isOpen && (
                    <div 
                        className={`absolute left-0 right-0 min-w-[200px] bg-[rgb(var(--color-bg-card))] rounded-xl shadow-2xl border border-[rgb(var(--color-border))] overflow-hidden animate-fade-in ${menuPositionClass} z-[100]`}
                    >
                        <div className="max-h-60 overflow-y-auto custom-scrollbar py-1">
                            {options.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => {
                                        onChange(option.value);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 text-sm transition-all flex justify-between items-center border-b border-[rgb(var(--color-border))]/30 last:border-0
                                    ${option.value == value 
                                        ? 'text-[rgb(var(--color-primary))] font-bold bg-[rgb(var(--color-primary))]/5' 
                                        : 'text-[rgb(var(--color-text-base))] font-medium hover:bg-[rgb(var(--color-bg-muted))]'}
                                    `}
                                >
                                    <span className="truncate pr-2">{option.label}</span>
                                    {option.value == value && (
                                        <i className="fa-solid fa-check text-[rgb(var(--color-primary))] text-xs flex-shrink-0"></i>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// --- VIEW PRINCIPALE ---

const ProfileView: React.FC<ProfileViewProps> = ({ onNavigate }) => {
    const { 
        currentUser,
        updateCurrentUser,
        location, 
        setLocation, 
        prayerTimeSettings, 
        setPrayerTimeSettings,
        getSupererogatorySettings,
        setSupererogatorySettings,
        theme, 
        setTheme, 
        accentTheme, 
        setAccentTheme,
        illustratedMode,
        setIllustratedMode,
        isKidsMode,
        setIsKidsMode,
        isHighContrast,
        setIsHighContrast,
        notificationsEnabled, 
        toggleNotifications,
        quranCompletion,
        getStreak
    } = useData();

    const { gamificationData } = useMockGamificationData();
    
    // States for editable fields
    const [displayName, setDisplayName] = useState(currentUser.displayName);
    const [bio, setBio] = useState(currentUser.bio || '');
    const [picturePreview, setPicturePreview] = useState(currentUser.profilePicture);
    const [reciterId, setReciterId] = useState(currentUser.preferredReciterId || RECITERS[0].id);
    const [city, setCity] = useState(location?.city || '');
    const [country, setCountry] = useState(location?.country || '');
    const [method, setMethod] = useState(prayerTimeSettings.method);
    const [currentSupererogatory, setCurrentSupererogatory] = useState<SupererogatoryPrayerSettings>(getSupererogatorySettings());
    const [showSavedMessage, setShowSavedMessage] = useState(false);
    const [activeTab, setActiveTab] = useState<'general' | 'practice' | 'system'>('general');
    
    const fileInputRef = useRef<HTMLInputElement>(null);
    const importFileInputRef = useRef<HTMLInputElement>(null);

    const streak = getStreak(currentUser.id);
    const quranProgress = quranCompletion(currentUser.id);

    const handlePictureClick = () => {
        fileInputRef.current?.click();
    };

    const handlePictureChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPicturePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        updateCurrentUser({
            displayName: displayName.trim(),
            bio: bio.trim(),
            profilePicture: picturePreview,
            preferredReciterId: reciterId,
        });
        setLocation({ city, country });
        setPrayerTimeSettings({ method });
        setSupererogatorySettings(currentSupererogatory);
        setShowSavedMessage(true);
        setTimeout(() => setShowSavedMessage(false), 3000);
    };
    
    const handleSupererogatoryToggle = (name: keyof SupererogatoryPrayerSettings) => {
        setCurrentSupererogatory(prev => ({ ...prev, [name]: !prev[name] }));
    };

    const handleExport = () => {
        const keysToExport = [
            'currentUser', 'prayerLogs', 'tasbihLogs', 'streaks', 
            'surahProgress', 'duaUserData', 'completedLessons', 'location', 
            'prayerTimeSettings', 'chatMessages', 'coachMessages', 
            'supererogatorySettings', 'syncMode', 'theme', 'accentTheme', 
            'illustratedMode', 'isKidsMode', 'isHighContrast', 'notificationsEnabled'
        ];
        const dataToExport: { [key: string]: any } = {};
        keysToExport.forEach(key => {
            const data = localStorage.getItem(key);
            if (data) {
                dataToExport[key] = JSON.parse(data);
            }
        });

        const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nour_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!window.confirm("Êtes-vous sûr de vouloir importer ces données ? Cela écrasera toutes les données actuelles dans cette application.")) {
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result;
                if (typeof text !== 'string') throw new Error("File could not be read");
                const importedData = JSON.parse(text);

                if (!importedData.currentUser || !importedData.prayerLogs) {
                    throw new Error("Fichier de sauvegarde invalide ou corrompu.");
                }

                Object.keys(importedData).forEach(key => {
                    localStorage.setItem(key, JSON.stringify(importedData[key]));
                });

                alert("Données importées avec succès ! L'application va maintenant se recharger.");
                window.location.reload();

            } catch (err) {
                console.error("Error importing data:", err);
                alert(`Erreur lors de l'importation : ${err instanceof Error ? err.message : 'Erreur inconnue'}`);
            }
        };
        reader.readAsText(file);
    };

    const accentThemes: {id: AccentTheme, name: string, colors: string}[] = [
        { id: 'default', name: 'Nour', colors: 'from-teal-500 to-sky-500' },
        { id: 'ramadan', name: 'Ramadan', colors: 'from-fuchsia-500 to-amber-300' },
        { id: 'calm', name: 'Calme', colors: 'from-blue-400 to-sky-400' },
        { id: 'energy', name: 'Énergie', colors: 'from-green-400 to-lime-400' },
        { id: 'spirituality', name: 'Esprit', colors: 'from-violet-400 to-purple-400' },
    ];

    const calculationMethods = [
        { value: 1, label: "Muslim World League" },
        { value: 2, label: "ISNA (Amérique du Nord)" },
        { value: 3, label: "Egyptian General Authority" },
        { value: 4, label: "Umm Al-Qura (La Mecque)" },
        { value: 5, label: "Univ. Sciences Islamiques (Karachi)" },
        { value: 12, label: "France - UOIF (12°)" },
    ];

    const reciterOptions = RECITERS.map(r => ({
        value: r.id,
        label: r.style ? `${r.name} (${r.style})` : r.name
    }));

    const ToggleSwitch: React.FC<{
        label: string;
        description?: string;
        icon?: string;
        isChecked: boolean;
        onToggle: () => void;
    }> = ({ label, description, icon, isChecked, onToggle }) => (
        <div className="flex items-center justify-between py-3 group">
            <div className="flex items-center gap-3">
                {icon && <div className="w-8 flex justify-center text-[rgb(var(--color-text-muted))] group-hover:text-[rgb(var(--color-primary))] transition-colors"><i className={`fa-solid ${icon}`}></i></div>}
                <div>
                    <span className="font-semibold text-[rgb(var(--color-text-base))]">{label}</span>
                    {description && <p className="text-xs text-[rgb(var(--color-text-muted))]">{description}</p>}
                </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                <input type="checkbox" checked={isChecked} onChange={onToggle} className="sr-only peer" />
                <div className="w-11 h-6 bg-[rgb(var(--color-border))] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[rgb(var(--color-primary))] shadow-inner"></div>
            </label>
        </div>
    );

    return (
        <div className="max-w-3xl mx-auto pb-24 md:pb-10 space-y-6 animate-fade-in">
            
            {/* Header Profile Card */}
            <div className="relative bg-[rgb(var(--color-bg-card))] rounded-3xl shadow-xl overflow-hidden border border-[rgb(var(--color-border))]">
                {/* Cover Background */}
                <div className="h-32 bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-accent))] relative">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[rgb(var(--color-bg-card))] to-transparent"></div>
                </div>

                <div className="px-6 pb-6 relative">
                    {/* Avatar & Edit */}
                    <div className="flex justify-between items-end -mt-12 mb-4">
                        <button onClick={handlePictureClick} className="relative group">
                            <div className="w-24 h-24 rounded-full border-4 border-[rgb(var(--color-bg-card))] bg-[rgb(var(--color-bg-muted))] overflow-hidden shadow-lg">
                                {picturePreview ? (
                                    <img src={picturePreview} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[rgb(var(--color-text-muted))]">
                                        <i className="fa-solid fa-user text-3xl"></i>
                                    </div>
                                )}
                            </div>
                            <div className="absolute bottom-0 right-0 bg-[rgb(var(--color-primary))] text-white w-8 h-8 rounded-full flex items-center justify-center shadow-md border-2 border-[rgb(var(--color-bg-card))]">
                                <i className="fa-solid fa-camera text-xs"></i>
                            </div>
                            <input type="file" ref={fileInputRef} onChange={handlePictureChange} className="hidden" accept="image/*" />
                        </button>
                        
                        <div className="flex gap-2">
                            <button onClick={handleSave} className="px-4 py-2 bg-[rgb(var(--color-primary))] text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2">
                                <i className="fa-solid fa-floppy-disk"></i> {showSavedMessage ? 'Enregistré !' : 'Sauvegarder'}
                            </button>
                        </div>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-3">
                        <input 
                            type="text" 
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="text-2xl font-extrabold text-[rgb(var(--color-text-base))] bg-transparent border-none focus:ring-0 p-0 w-full placeholder-[rgb(var(--color-text-muted))]"
                            placeholder="Votre Nom"
                        />
                        <div className="relative">
                            <textarea
                                value={bio}
                                onChange={e => setBio(e.target.value)}
                                placeholder="Ajouter une bio..."
                                maxLength={150}
                                rows={2}
                                className="w-full text-sm text-[rgb(var(--color-text-muted))] bg-[rgb(var(--color-bg-muted))] rounded-xl p-3 border-transparent focus:border-[rgb(var(--color-primary))] focus:ring-0 resize-none"
                            />
                            <span className="absolute bottom-2 right-2 text-[10px] text-[rgb(var(--color-text-muted))] opacity-60">{bio.length}/150</span>
                        </div>
                    </div>

                    {/* Stats "Passport" */}
                    <div className="mt-6 grid grid-cols-3 gap-2">
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-xl text-center border border-[rgb(var(--color-border))]">
                            <div className="text-[rgb(var(--color-primary))] mb-1"><i className="fa-solid fa-fire"></i></div>
                            <div className="font-bold text-lg leading-none">{streak.currentDays}</div>
                            <div className="text-[10px] uppercase font-bold text-[rgb(var(--color-text-muted))]">Jours Série</div>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-xl text-center border border-[rgb(var(--color-border))]">
                            <div className="text-amber-500 mb-1"><i className="fa-solid fa-crown"></i></div>
                            <div className="font-bold text-lg leading-none">{gamificationData.level}</div>
                            <div className="text-[10px] uppercase font-bold text-[rgb(var(--color-text-muted))]">Niveau</div>
                        </div>
                        <div className="bg-[rgb(var(--color-bg-muted))] p-3 rounded-xl text-center border border-[rgb(var(--color-border))]">
                            <div className="text-blue-500 mb-1"><i className="fa-solid fa-book-open"></i></div>
                            <div className="font-bold text-lg leading-none">{quranProgress.toFixed(0)}%</div>
                            <div className="text-[10px] uppercase font-bold text-[rgb(var(--color-text-muted))]">Coran</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sticky Menu Navigation (Reverted to simple sticky) */}
            <div className="flex p-1 rounded-xl z-20 sticky top-16 bg-[rgba(var(--color-bg-card),0.95)] backdrop-blur-md shadow-sm border border-[rgb(var(--color-border))] overflow-x-auto scrollbar-hide">
                <button onClick={() => setActiveTab('general')} className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-bold whitespace-nowrap transition-all ${activeTab === 'general' ? 'bg-[rgb(var(--color-primary))] text-white shadow' : 'text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-muted))]'}`}>
                    Général & Apparence
                </button>
                <button onClick={() => setActiveTab('practice')} className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-bold whitespace-nowrap transition-all ${activeTab === 'practice' ? 'bg-[rgb(var(--color-primary))] text-white shadow' : 'text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-muted))]'}`}>
                    Ma Pratique
                </button>
                <button onClick={() => setActiveTab('system')} className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-bold whitespace-nowrap transition-all ${activeTab === 'system' ? 'bg-[rgb(var(--color-primary))] text-white shadow' : 'text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-bg-muted))]'}`}>
                    Système
                </button>
            </div>

            {/* Content Area */}
            <div className="space-y-6">
                
                {activeTab === 'general' && (
                    <div className="animate-slide-in-right space-y-6">
                        <SettingCard>
                            <SectionHeader title="Apparence" icon="fa-palette" />
                            
                            <div className="mb-6">
                                <label className="text-xs font-bold text-[rgb(var(--color-text-muted))] uppercase mb-2 block">Thème Global</label>
                                <div className="grid grid-cols-3 gap-2 bg-[rgb(var(--color-bg-muted))] p-1 rounded-lg">
                                    {['light', 'dark', 'system'].map((mode) => (
                                        <button 
                                            key={mode}
                                            onClick={() => setTheme(mode as any)}
                                            className={`py-2 rounded-md text-xs font-bold capitalize transition-all ${theme === mode ? 'bg-[rgb(var(--color-bg-card))] shadow text-[rgb(var(--color-text-base))]' : 'text-[rgb(var(--color-text-muted))]'}`}
                                        >
                                            {mode === 'system' ? 'Auto' : mode === 'light' ? 'Clair' : 'Sombre'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="text-xs font-bold text-[rgb(var(--color-text-muted))] uppercase mb-2 block">Couleur d'Accent</label>
                                <div className="flex flex-wrap gap-2">
                                    {accentThemes.map(acc => (
                                        <button 
                                            key={acc.id} 
                                            onClick={() => setAccentTheme(acc.id)} 
                                            className={`w-8 h-8 rounded-full bg-gradient-to-br ${acc.colors} transition-transform ${accentTheme === acc.id ? 'scale-110 ring-2 ring-offset-2 ring-[rgb(var(--color-text-muted))]' : 'hover:scale-105'}`}
                                            title={acc.name}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div>
                                <ToggleSwitch 
                                    label="Mode Illustré" 
                                    description="Affiche des illustrations riches dans l'interface." 
                                    icon="fa-image"
                                    isChecked={illustratedMode}
                                    onToggle={() => setIllustratedMode(!illustratedMode)}
                                />
                                <ToggleSwitch 
                                    label="Mode Enfant" 
                                    description="Interface simplifiée et ludique." 
                                    icon="fa-child-reaching"
                                    isChecked={isKidsMode}
                                    onToggle={() => setIsKidsMode(!isKidsMode)}
                                />
                                <ToggleSwitch 
                                    label="Contraste Élevé" 
                                    description="Meilleure lisibilité." 
                                    icon="fa-eye"
                                    isChecked={isHighContrast}
                                    onToggle={() => setIsHighContrast(!isHighContrast)}
                                />
                            </div>
                        </SettingCard>

                        <SettingCard>
                            <SectionHeader title="Intégrations" icon="fa-plug" />
                            <div className="grid grid-cols-2 gap-3">
                                <button onClick={() => onNavigate('widget')} className="p-3 bg-[rgb(var(--color-bg-muted))] rounded-xl text-left hover:bg-[rgb(var(--color-border))] transition group">
                                    <i className="fa-solid fa-mobile-screen-button text-xl mb-2 text-indigo-500 group-hover:scale-110 transition-transform block"></i>
                                    <p className="font-bold text-sm text-[rgb(var(--color-text-base))]">Widgets</p>
                                    <p className="text-xs text-[rgb(var(--color-text-muted))]">Écran d'accueil</p>
                                </button>
                                <button onClick={() => onNavigate('apple-watch')} className="p-3 bg-[rgb(var(--color-bg-muted))] rounded-xl text-left hover:bg-[rgb(var(--color-border))] transition group">
                                    <i className="fa-brands fa-apple text-xl mb-2 text-slate-500 group-hover:scale-110 transition-transform block"></i>
                                    <p className="font-bold text-sm text-[rgb(var(--color-text-base))]">Watch</p>
                                    <p className="text-xs text-[rgb(var(--color-text-muted))]">Companion App</p>
                                </button>
                                <button onClick={() => onNavigate('ai-art-generator')} className="p-3 bg-[rgb(var(--color-bg-muted))] rounded-xl text-left hover:bg-[rgb(var(--color-border))] transition group">
                                    <i className="fa-solid fa-wand-magic-sparkles text-xl mb-2 text-amber-500 group-hover:scale-110 transition-transform block"></i>
                                    <p className="font-bold text-sm text-[rgb(var(--color-text-base))]">Art IA</p>
                                    <p className="text-xs text-[rgb(var(--color-text-muted))]">Générateur</p>
                                </button>
                                <button onClick={() => onNavigate('notifications-concept')} className="p-3 bg-[rgb(var(--color-bg-muted))] rounded-xl text-left hover:bg-[rgb(var(--color-border))] transition group">
                                    <i className="fa-solid fa-bell text-xl mb-2 text-red-500 group-hover:scale-110 transition-transform block"></i>
                                    <p className="font-bold text-sm text-[rgb(var(--color-text-base))]">Smart Notifs</p>
                                    <p className="text-xs text-[rgb(var(--color-text-muted))]">IA Contextuelle</p>
                                </button>
                            </div>
                        </SettingCard>
                    </div>
                )}

                {activeTab === 'practice' && (
                    <div className="animate-slide-in-right space-y-6">
                        <SettingCard>
                            <SectionHeader title="Localisation & Horaires" icon="fa-map-location-dot" />
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="text-xs font-bold text-[rgb(var(--color-text-muted))] uppercase mb-1 block">Ville</label>
                                    <input 
                                        type="text" 
                                        value={city} 
                                        onChange={(e) => setCity(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-base))] border border-transparent focus:border-[rgb(var(--color-primary))] text-sm transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[rgb(var(--color-text-muted))] uppercase mb-1 block">Pays</label>
                                    <input 
                                        type="text" 
                                        value={country} 
                                        onChange={(e) => setCountry(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-[rgb(var(--color-bg-muted))] text-[rgb(var(--color-text-base))] border border-transparent focus:border-[rgb(var(--color-primary))] text-sm transition-all"
                                    />
                                </div>
                            </div>
                            
                            <CustomSelect 
                                label="Méthode de Calcul"
                                value={method}
                                options={calculationMethods}
                                onChange={(val) => setMethod(Number(val))}
                            />

                            <ToggleSwitch 
                                label="Notifications Adhan" 
                                description="Recevoir un rappel pour chaque prière." 
                                icon="fa-bell"
                                isChecked={notificationsEnabled}
                                onToggle={toggleNotifications}
                            />
                        </SettingCard>

                        <SettingCard>
                            <SectionHeader title="Suivi Avancé" icon="fa-chart-line" />
                            <p className="text-sm text-[rgb(var(--color-text-muted))] mb-3">Quelles prières surérogatoires voulez-vous suivre ?</p>
                            <div className="space-y-1">
                                {SUPEREROGATORY_PRAYER_NAMES.map(name => (
                                    <ToggleSwitch
                                        key={name}
                                        label={name}
                                        isChecked={currentSupererogatory[name]}
                                        onToggle={() => handleSupererogatoryToggle(name)}
                                    />
                                ))}
                            </div>
                        </SettingCard>

                        <SettingCard>
                            <SectionHeader title="Récitation Coran" icon="fa-microphone-lines" />
                            
                            <CustomSelect 
                                label="Récitateur par défaut"
                                value={reciterId}
                                options={reciterOptions}
                                onChange={(val) => setReciterId(val)}
                                position="top"
                            />
                        </SettingCard>
                    </div>
                )}

                {activeTab === 'system' && (
                    <div className="animate-slide-in-right space-y-6">
                        <SyncModeSwitcher />

                        <SettingCard>
                            <SectionHeader title="Données & Sauvegarde" icon="fa-database" />
                            <div className="space-y-3">
                                <button onClick={handleExport} className="w-full flex items-center justify-between p-3 bg-[rgb(var(--color-bg-muted))] rounded-xl hover:bg-[rgb(var(--color-border))] transition text-left group">
                                    <div>
                                        <p className="font-bold text-sm text-[rgb(var(--color-text-base))]">Exporter une sauvegarde</p>
                                        <p className="text-xs text-[rgb(var(--color-text-muted))]">Télécharger un fichier JSON</p>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-[rgb(var(--color-bg-card))] flex items-center justify-center text-[rgb(var(--color-primary))] shadow-sm group-hover:scale-110 transition-transform">
                                        <i className="fa-solid fa-download"></i>
                                    </div>
                                </button>
                                <label className="w-full flex items-center justify-between p-3 bg-[rgb(var(--color-bg-muted))] rounded-xl hover:bg-[rgb(var(--color-border))] transition text-left cursor-pointer group">
                                    <div>
                                        <p className="font-bold text-sm text-[rgb(var(--color-text-base))]">Importer des données</p>
                                        <p className="text-xs text-[rgb(var(--color-text-muted))]">Restaurer depuis un fichier</p>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-[rgb(var(--color-bg-card))] flex items-center justify-center text-[rgb(var(--color-primary))] shadow-sm group-hover:scale-110 transition-transform">
                                        <i className="fa-solid fa-upload"></i>
                                    </div>
                                    <input type="file" ref={importFileInputRef} onChange={handleImport} className="hidden" accept=".json" />
                                </label>
                            </div>
                        </SettingCard>

                        <div className="text-center pt-4">
                            <button onClick={() => alert('Déconnexion simulée')} className="text-red-500 font-bold text-sm hover:underline">
                                Se déconnecter
                            </button>
                            <p className="text-[10px] text-[rgb(var(--color-text-muted))] mt-2">Version 1.0.2 • Build 2024</p>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default ProfileView;
