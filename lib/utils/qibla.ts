/**
 * Qibla Direction Utilities
 * Calculs pour trouver la direction de la Mecque (Kaaba)
 * Avec correction de la déclinaison magnétique
 */

// Coordonnées de la Kaaba à La Mecque
const KAABA_LAT = 21.4225;
const KAABA_LON = 39.8262;

/**
 * Convertit des degrés en radians
 */
function toRadians(degrees: number): number {
    return degrees * Math.PI / 180;
}

/**
 * Convertit des radians en degrés
 */
function toDegrees(radians: number): number {
    return radians * 180 / Math.PI;
}

/**
 * Calcule la déclinaison magnétique approximative
 * Basé sur un modèle simplifié WMM (World Magnetic Model)
 * Pour une précision maximale, utiliser une API comme NOAA
 */
function getMagneticDeclination(lat: number, lon: number): number {
    // Approximation simplifiée basée sur des zones géographiques
    // Europe de l'Ouest: ~0-5° Est
    // Amérique du Nord: ~5-20° Ouest (négatif)
    // Moyen-Orient: ~2-5° Est
    // Asie: ~0-10° Ouest/Est selon la région

    // Pour l'Europe (France, etc.)
    if (lat > 40 && lat < 55 && lon > -5 && lon < 15) {
        return 2.0; // ~2° Est pour la France
    }

    // Pour le Moyen-Orient
    if (lat > 10 && lat < 40 && lon > 25 && lon < 60) {
        return 3.5; // ~3-4° Est
    }

    // Pour l'Amérique du Nord
    if (lat > 25 && lat < 50 && lon > -130 && lon < -60) {
        return -12.0; // ~12° Ouest
    }

    // Approximation générale pour d'autres régions
    // Basée sur une formule simplifiée
    const decl = -0.5 * Math.sin(toRadians(lon)) +
        0.3 * Math.cos(toRadians(lat));

    return decl;
}

/**
 * Calcule la direction (bearing) vers la Qibla depuis une position donnée
 * Utilise une formule de géodésie sphérique précise
 * @param lat Latitude de l'utilisateur
 * @param lon Longitude de l'utilisateur
 * @returns Angle en degrés (0-360) où 0° = Nord GÉOGRAPHIQUE (True North)
 */
export function calculateQiblaDirection(lat: number, lon: number): number {
    const lat1 = toRadians(lat);
    const lon1 = toRadians(lon);
    const lat2 = toRadians(KAABA_LAT);
    const lon2 = toRadians(KAABA_LON);

    const dLon = lon2 - lon1;

    // Formule de bearing (azimut) améliorée
    const y = Math.sin(dLon) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) -
        Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);

    let bearing = toDegrees(Math.atan2(y, x));

    // Normaliser entre 0 et 360
    bearing = (bearing + 360) % 360;

    return bearing;
}

/**
 * Calcule la direction Qibla MAGNÉTIQUE (pour la boussole)
 * Corrige la direction True North avec la déclinaison magnétique locale
 * @param lat Latitude de l'utilisateur
 * @param lon Longitude de l'utilisateur
 * @returns Angle magnétique en degrés (0-360) pour aligner avec le magnétomètre
 */
export function calculateMagneticQiblaDirection(lat: number, lon: number): number {
    const trueNorthQibla = calculateQiblaDirection(lat, lon);
    const declination = getMagneticDeclination(lat, lon);

    // La déclinaison Est (positive) signifie que le Nord Magnétique est à l'Est du Nord Géographique
    // Pour convertir True North en Magnetic North, on SOUSTRAIT la déclinaison Est
    let magneticQibla = trueNorthQibla - declination;

    // Normaliser
    magneticQibla = (magneticQibla + 360) % 360;

    return magneticQibla;
}

/**
 * Calcule la distance vers la Mecque en kilomètres
 * Utilise la formule de Haversine
 */
export function calculateDistanceToMecca(lat: number, lon: number): number {
    const R = 6371; // Rayon de la Terre en km
    const dLat = toRadians(KAABA_LAT - lat);
    const dLon = toRadians(KAABA_LON - lon);

    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRadians(lat)) * Math.cos(toRadians(KAABA_LAT)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

/**
 * Vérifie si l'utilisateur est aligné avec la Qibla
 * @param currentHeading Direction actuelle du téléphone (0-360)
 * @param qiblaDirection Direction de la Qibla (0-360)
 * @param tolerance Tolérance en degrés (par défaut ±5°)
 * @returns true si aligné
 */
export function isAligned(
    currentHeading: number,
    qiblaDirection: number,
    tolerance: number = 5
): boolean {
    const diff = Math.abs(currentHeading - qiblaDirection);

    // Gérer le cas où la différence passe par 0° (ex: 359° et 1°)
    const normalizedDiff = Math.min(diff, 360 - diff);

    return normalizedDiff <= tolerance;
}

/**
 * Retourne le point cardinal pour un angle donné
 */
export function getCardinalDirection(degrees: number): string {
    const directions = [
        'Nord', 'Nord-Est', 'Est', 'Sud-Est',
        'Sud', 'Sud-Ouest', 'Ouest', 'Nord-Ouest'
    ];

    const index = Math.round(degrees / 45) % 8;
    return directions[index];
}

/**
 * Formate la distance pour l'affichage
 */
export function formatDistance(km: number): string {
    if (km < 1) {
        return `${Math.round(km * 1000)} m`;
    }
    return `${Math.round(km).toLocaleString('fr-FR')} km`;
}
