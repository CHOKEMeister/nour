
import React, { useState, useEffect, useCallback } from 'react';
import { useData } from '../context/DataContext.tsx';

// Coordonnées de la Kaaba
const KAABA_LAT = 21.422487;
const KAABA_LON = 39.826206;

const QiblaFinderView: React.FC = () => {
    const [qiblaDirection, setQiblaDirection] = useState<number | null>(null);
    const [compassHeading, setCompassHeading] = useState<number>(0);
    const [error, setError] = useState<string | null>(null);
    const [permissionGranted, setPermissionGranted] = useState(false);
    const [isAligned, setIsAligned] = useState(false);
    const { location } = useData();

    // Calcul de l'angle de la Qibla par rapport au Nord Géographique
    const calculateQibla = (lat: number, lon: number) => {
        const phiK = KAABA_LAT * Math.PI / 180.0;
        const lambdaK = KAABA_LON * Math.PI / 180.0;
        const phi = lat * Math.PI / 180.0;
        const lambda = lon * Math.PI / 180.0;
        
        const y = Math.sin(lambdaK - lambda);
        const x = Math.cos(phi) * Math.tan(phiK) - Math.sin(phi) * Math.cos(lambdaK - lambda);
        let qibla = Math.atan2(y, x) * 180.0 / Math.PI;
        
        setQiblaDirection((qibla + 360) % 360);
    };

    // Gestion de l'orientation
    const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
        let heading: number | null = null;

        // @ts-ignore - Support iOS
        if (event.webkitCompassHeading) {
            // @ts-ignore
            heading = event.webkitCompassHeading;
        } else if (event.alpha !== null) {
            // Android standard : alpha est inversé par rapport au nord
            heading = 360 - event.alpha;
        }

        if (heading !== null) {
            setCompassHeading(heading);
        }
    }, []);

    // Demande de permission pour iOS 13+
    const requestCompassPermission = async () => {
        try {
            // @ts-ignore
            if (typeof DeviceOrientationEvent.requestPermission === 'function') {
                // @ts-ignore
                const response = await DeviceOrientationEvent.requestPermission();
                if (response === 'granted') {
                    setPermissionGranted(true);
                    window.addEventListener('deviceorientation', handleOrientation);
                } else {
                    setError("La permission d'accès aux capteurs est nécessaire.");
                }
            } else {
                // Non-iOS ou anciennes versions
                setPermissionGranted(true);
                // Essayer d'abord l'événement absolu pour Android
                if ('ondeviceorientationabsolute' in (window as any)) {
                    (window as any).addEventListener('deviceorientationabsolute', handleOrientation);
                } else {
                    window.addEventListener('deviceorientation', handleOrientation);
                }
            }
        } catch (e) {
            setError("Impossible d'accéder à la boussole sur cet appareil.");
        }
    };

    // Initialisation Position
    useEffect(() => {
        if (location) {
            // Utilisation de la localisation sauvegardée si disponible pour pré-calculer
            // Note: Pour plus de précision, on demande le GPS réel ci-dessous
        }

        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    calculateQibla(position.coords.latitude, position.coords.longitude);
                },
                (err) => {
                    console.error(err);
                    setError("Veuillez activer la géolocalisation pour calculer la direction précise.");
                },
                { enableHighAccuracy: true }
            );
        } else {
            setError("Géolocalisation non supportée par votre navigateur.");
        }

        return () => {
            window.removeEventListener('deviceorientation', handleOrientation);
            // @ts-ignore
            if ('ondeviceorientationabsolute' in (window as any)) {
                 // @ts-ignore
                 (window as any).removeEventListener('deviceorientationabsolute', handleOrientation);
            }
        };
    }, []);

    // Détection d'alignement & Vibration
    useEffect(() => {
        if (qiblaDirection === null) return;

        // Différence entre la direction de la Kaaba et le nord magnétique du téléphone
        // Needle Rotation = Qibla - Compass
        const diff = Math.abs(qiblaDirection - compassHeading);
        // On gère le passage par 360/0
        const normalizedDiff = diff > 180 ? 360 - diff : diff;

        if (normalizedDiff < 5) { // Tolérance de 5 degrés
            if (!isAligned) {
                setIsAligned(true);
                if (navigator.vibrate) navigator.vibrate(50); // Vibration courte
            }
        } else {
            setIsAligned(false);
        }
    }, [compassHeading, qiblaDirection, isAligned]);

    // Calcul de la rotation de l'aiguille (La boussole tourne, l'aiguille pointe la Qibla)
    // Pour l'UX, on tourne souvent le cadran entier pour que le Nord du cadran soit le Nord réel
    const cardRotation = -compassHeading;
    const needleRotation = qiblaDirection !== null ? qiblaDirection : 0;

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center animate-fade-in">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
                    <i className="fa-solid fa-compass-slash text-3xl text-red-500"></i>
                </div>
                <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))] mb-2">Boussole Indisponible</h3>
                <p className="text-[rgb(var(--color-text-muted))] mb-6 max-w-xs">{error}</p>
                <button onClick={() => window.location.reload()} className="px-6 py-3 bg-[rgb(var(--color-bg-muted))] rounded-xl font-bold text-sm">
                    Réessayer
                </button>
            </div>
        );
    }

    if (!permissionGranted) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center animate-fade-in">
                <div className="w-24 h-24 bg-[rgb(var(--color-primary))]/10 rounded-full flex items-center justify-center mb-6 animate-pulse-slow">
                    <i className="fa-solid fa-location-arrow text-4xl text-[rgb(var(--color-primary))]"></i>
                </div>
                <h2 className="text-2xl font-extrabold text-[rgb(var(--color-text-base))] mb-3">Trouver la Qibla</h2>
                <p className="text-[rgb(var(--color-text-muted))] mb-8 max-w-sm leading-relaxed">
                    Pour vous guider précisément vers la Mecque, nous avons besoin d'accéder à la boussole de votre appareil.
                </p>
                <button 
                    onClick={requestCompassPermission}
                    className="px-8 py-4 bg-[rgb(var(--color-primary))] text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                >
                    Activer la boussole
                </button>
                <p className="text-xs text-[rgb(var(--color-text-muted))] mt-6 opacity-60">
                    <i className="fa-solid fa-mobile-screen mr-1"></i> Fonctionne mieux sur mobile
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] py-10 relative overflow-hidden">
            
            {/* Status Indicator */}
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-500 shadow-sm border ${isAligned ? 'bg-green-500 text-white border-green-600 scale-110' : 'bg-[rgb(var(--color-bg-card))] text-[rgb(var(--color-text-muted))] border-[rgb(var(--color-border))]'}`}>
                {isAligned ? (
                    <span className="flex items-center gap-2"><i className="fa-solid fa-check"></i> Aligné !</span>
                ) : (
                    <span>Cherchez la Kaaba...</span>
                )}
            </div>

            {/* Compass Container */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                
                {/* Outer Ring (Degree Marks) - Rotates with device */}
                <div 
                    className="absolute inset-0 rounded-full border-4 border-[rgb(var(--color-bg-muted))] transition-transform duration-300 ease-out"
                    style={{ transform: `rotate(${cardRotation}deg)` }}
                >
                    {/* Cardinal Points */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 font-bold text-[rgb(var(--color-primary))] text-xl">N</div>
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-bold text-[rgb(var(--color-text-muted))]">S</div>
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-[rgb(var(--color-text-muted))]">O</div>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 font-bold text-[rgb(var(--color-text-muted))]">E</div>

                    {/* Qibla Indicator on the Ring */}
                    {qiblaDirection !== null && (
                        <div 
                            className="absolute top-0 left-1/2 w-full h-full -translate-x-1/2 pointer-events-none"
                            style={{ transform: `rotate(${qiblaDirection}deg)` }}
                        >
                            <div className="absolute top-8 left-1/2 -translate-x-1/2">
                                <i className={`fa-solid fa-kaaba text-3xl ${isAligned ? 'text-green-500 drop-shadow-[0_0_10px_rgba(34,197,94,0.6)]' : 'text-[rgb(var(--color-text-base))] opacity-50'}`}></i>
                            </div>
                        </div>
                    )}
                </div>

                {/* Static Center Pointer (Phone) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-64 h-64 rounded-full border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg-card))] shadow-inner flex items-center justify-center opacity-20"></div>
                    {/* Device Graphic */}
                    <div className="absolute w-24 h-40 border-4 border-[rgb(var(--color-text-muted))] rounded-3xl opacity-10"></div>
                    
                    {/* Direction Arrow (Fixed Up) */}
                    <div className="absolute -top-6 text-[rgb(var(--color-primary))] animate-bounce">
                        <i className="fa-solid fa-caret-up text-4xl"></i>
                    </div>
                </div>

                {/* Qibla Info */}
                <div className="absolute bottom-[-80px] text-center">
                    <p className="text-[rgb(var(--color-text-muted))] text-xs uppercase tracking-widest font-bold mb-1">Angle Qibla</p>
                    <p className="text-3xl font-mono font-bold text-[rgb(var(--color-text-base))]">
                        {qiblaDirection ? qiblaDirection.toFixed(0) : '--'}°
                    </p>
                    {location && <p className="text-xs text-[rgb(var(--color-text-muted))] mt-1 opacity-60">depuis {location.city}</p>}
                </div>

            </div>

            {/* Calibration Tip */}
            <div className="absolute bottom-4 left-0 right-0 text-center px-6">
                <p className="text-[10px] text-[rgb(var(--color-text-muted))] bg-[rgb(var(--color-bg-muted))] inline-block px-3 py-1 rounded-full opacity-70">
                    <i className="fa-solid fa-circle-info mr-1"></i>
                    Si la direction semble fausse, faites un "8" avec votre téléphone pour calibrer.
                </p>
            </div>
        </div>
    );
};

export default QiblaFinderView;
