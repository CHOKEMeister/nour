import React from 'react';

const FeatureCard: React.FC<{ icon: string, title: string, description: string }> = ({ icon, title, description }) => (
    <div className="bg-[rgb(var(--color-bg-card))] p-6 rounded-xl shadow-lg flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-teal-100 dark:bg-teal-900/50 rounded-lg">
            <i className={`${icon} text-2xl text-[rgb(var(--color-primary))]`}></i>
        </div>
        <div>
            <h3 className="font-bold text-lg text-[rgb(var(--color-text-base))]">{title}</h3>
            <p className="text-[rgb(var(--color-text-muted))] mt-1">{description}</p>
        </div>
    </div>
);


const PremiumView: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20 md:pb-0 text-center">
            <div className="bg-gradient-to-br from-[rgb(var(--color-primary))] to-sky-500 text-white p-10 rounded-2xl shadow-2xl">
                <i className="fa-solid fa-gem text-5xl mb-4"></i>
                <h2 className="text-4xl font-extrabold">Débloquez Nour Premium</h2>
                <p className="mt-2 text-lg opacity-90">Passez à la vitesse supérieure dans votre voyage spirituel avec des fonctionnalités exclusives.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <FeatureCard 
                    icon="fa-solid fa-chart-line" 
                    title="Analyses Détaillées"
                    description="Suivez vos progrès avec des graphiques avancés sur vos prières, votre lecture et plus encore."
                />
                 <FeatureCard 
                    icon="fa-solid fa-user-graduate" 
                    title="Coach IA Avancé"
                    description="Obtenez des conseils encore plus personnalisés et des plans d'amélioration sur mesure."
                />
                 <FeatureCard 
                    icon="fa-solid fa-users" 
                    title="Défis de Groupe Privés"
                    description="Créez des défis personnalisés pour votre famille et vos amis et motivez-vous mutuellement."
                />
                 <FeatureCard 
                    icon="fa-solid fa-palette" 
                    title="Thèmes Exclusifs"
                    description="Personnalisez l'apparence de l'application avec des thèmes et des icônes uniques."
                />
            </div>

            <div className="bg-[rgb(var(--color-bg-card))] p-8 rounded-xl shadow-lg">
                 <h3 className="text-2xl font-bold text-[rgb(var(--color-text-base))]">Choisissez Votre Plan</h3>
                 <p className="text-[rgb(var(--color-text-muted))] mt-1 mb-6">Un seul paiement pour un accès à vie.</p>
                 <button className="w-full max-w-sm mx-auto bg-[rgb(var(--color-accent))] text-[rgb(var(--color-accent-content))] font-bold py-4 px-6 rounded-lg shadow-lg hover:bg-[rgb(var(--color-accent-focus))] transition-transform hover:scale-105">
                    <span className="text-2xl">Passer à Premium - 9.99€</span>
                    <span className="block text-sm opacity-80 mt-1">Paiement unique</span>
                </button>
            </div>
        </div>
    );
};

export default PremiumView;