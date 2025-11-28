
// components/AIArtGeneratorView.tsx
import React from 'react';

interface AIArtGeneratorViewProps {
    onBack: () => void;
}

const FeatureSection: React.FC<{ icon: string, title: string, children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg">
        <div className="flex items-center gap-4 mb-4">
            <i className={`fa-solid ${icon} text-2xl text-[rgb(var(--color-primary))] w-8 text-center`}></i>
            <h3 className="text-xl font-bold text-[rgb(var(--color-text-base))]">{title}</h3>
        </div>
        <div className="space-y-4">
            {children}
        </div>
    </div>
);

const AIArtGeneratorView: React.FC<AIArtGeneratorViewProps> = ({ onBack }) => {
    return (
        <div className="max-w-4xl mx-auto pb-20 md:pb-6 space-y-8 animate-fade-in">
            <div className="flex items-center">
                <button onClick={onBack} className="flex items-center text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-primary))] transition-colors">
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    <span className="text-sm font-semibold">Retour au profil</span>
                </button>
            </div>

            {/* Header */}
            <div className="text-center p-8 bg-[rgb(var(--color-bg-card))] rounded-2xl shadow-xl overflow-hidden relative">
                <div className="absolute -top-16 -right-16 w-60 h-60 bg-violet-400/10 rounded-full filter blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-rose-400/10 rounded-full filter blur-2xl"></div>

                <div className="relative z-10">
                    <div className="inline-block p-4 bg-slate-100 dark:bg-slate-800 rounded-3xl">
                        <i className="fa-solid fa-wand-magic-sparkles text-7xl text-[rgb(var(--color-primary))]"></i>
                    </div>
                    <h1 className="text-4xl font-extrabold text-[rgb(var(--color-text-base))] mt-6">Générateur d'Art Islamique IA</h1>
                    <p className="text-lg text-[rgb(var(--color-text-muted))] mt-2">Concept : Créez des calligraphies, motifs géométriques et illustrations uniques.</p>
                    <p className="mt-4 text-sm font-bold bg-amber-400 text-amber-900 px-3 py-1 rounded-full inline-block">Bientôt Disponible</p>
                </div>
            </div>

            {/* Use Cases */}
            <FeatureSection icon="fa-palette" title="Cas d'Usage Créatifs">
                {/* Calligraphie */}
                <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-lg">
                    <h4 className="font-bold">Calligraphie Personnalisée</h4>
                    <p className="text-sm text-[rgb(var(--color-text-muted))] mb-3">Entrez un verset, une dua ou un nom pour générer une calligraphie unique.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                        <div>
                            <input type="text" value="بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ" readOnly className="w-full p-2 rounded-md bg-[rgb(var(--color-bg-card))] text-right font-serif" />
                            <div className="flex gap-2 mt-2 text-xs">
                                <button className="flex-1 p-2 rounded bg-teal-500 text-white">Thuluth</button>
                                <button className="flex-1 p-2 rounded bg-slate-200 dark:bg-slate-600">Naskh</button>
                                <button className="flex-1 p-2 rounded bg-slate-200 dark:bg-slate-600">Kufi</button>
                            </div>
                        </div>
                        <img src="https://images.unsplash.com/photo-1564679992949-e907c124a73e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Calligraphy example" className="rounded-lg shadow-md aspect-video object-cover" />
                    </div>
                </div>

                {/* Motifs géométriques */}
                <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-lg">
                    <h4 className="font-bold">Motifs Géométriques Infinis</h4>
                    <p className="text-sm text-[rgb(var(--color-text-muted))] mb-3">Générez des motifs islamiques complexes et ajustez leurs paramètres.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                        <img src="https://images.unsplash.com/photo-1544412039-4d937be2b3c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Geometric pattern example" className="rounded-lg shadow-md aspect-square object-cover" />
                        <div className="space-y-3 text-sm">
                            <div><span>Couleurs</span> <input type="range" className="w-full" /></div>
                            <div><span>Complexité</span> <input type="range" className="w-full" /></div>
                            <div><span>Symétrie</span> <input type="range" className="w-full" /></div>
                            <button className="w-full p-2 bg-[rgb(var(--color-primary))] text-white rounded-md font-semibold">Animer</button>
                        </div>
                    </div>
                </div>

                 {/* Illustrations narratives */}
                 <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-lg">
                    <h4 className="font-bold">Illustrations Narratives</h4>
                    <p className="text-sm text-[rgb(var(--color-text-muted))] mb-3">Transformez des récits en une série d'images respectueuses.</p>
                    <input type="text" value="Illustrer l'histoire de l'Arche de Nuh (AS)" readOnly className="w-full p-2 rounded-md bg-[rgb(var(--color-bg-card))]" />
                    <div className="grid grid-cols-3 gap-2 mt-2">
                        <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Story illustration 1" className="rounded-md aspect-square object-cover"/>
                        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Story illustration 2" className="rounded-md aspect-square object-cover"/>
                        <img src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Story illustration 3" className="rounded-md aspect-square object-cover"/>
                    </div>
                 </div>
            </FeatureSection>
            
            {/* Éthique & Modèles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FeatureSection icon="fa-microchip" title="Modèles IA">
                    <p className="text-sm text-[rgb(var(--color-text-muted))]">Utilisation de modèles d'IA de pointe, affinés sur des milliers d'œuvres d'art islamique :</p>
                    <ul className="list-disc list-inside text-sm text-[rgb(var(--color-text-muted))] space-y-1">
                        <li>Stable Diffusion (fine-tuné)</li>
                        <li>DALL-E 3 (prompts optimisés)</li>
                        <li>Midjourney (via API)</li>
                    </ul>
                </FeatureSection>
                <FeatureSection icon="fa-shield-heart" title="Principes Éthiques">
                    <p className="text-sm text-[rgb(var(--color-text-muted))]">La création artistique est guidée par un cadre éthique strict :</p>
                    <ul className="list-disc list-inside text-sm text-[rgb(var(--color-text-muted))] space-y-1">
                        <li>Aucune représentation de prophètes ou compagnons.</li>
                        <li>Filtrage de contenu inapproprié.</li>
                        <li>Mention claire "Généré par IA".</li>
                    </ul>
                </FeatureSection>
            </div>
            
             {/* Monétisation */}
            <FeatureSection icon="fa-gem" title="Accès & Monétisation">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[rgb(var(--color-bg-muted))] p-4 rounded-lg text-center">
                        <h4 className="font-bold text-lg">Gratuit</h4>
                        <p className="text-2xl font-bold my-2">5</p>
                        <p className="text-sm text-[rgb(var(--color-text-muted))]">générations par jour</p>
                    </div>
                     <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-4 rounded-lg text-center text-white">
                        <h4 className="font-bold text-lg">Premium</h4>
                        <p className="text-2xl font-bold my-2"><i className="fa-solid fa-infinity"></i></p>
                        <p className="text-sm opacity-90">Générations illimitées, styles avancés & export HD</p>
                    </div>
                </div>
            </FeatureSection>

        </div>
    );
};

export default AIArtGeneratorView;
