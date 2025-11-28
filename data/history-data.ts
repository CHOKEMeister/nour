

export interface HistoricalEvent {
    id: string;
    eraId: string;
    year: string;
    title: string;
    description: string;
    icon: string;
    image?: string;
}

export interface HistoricalEra {
    id: string;
    title: string;
    period: string;
    summary: string;
    colorClass: string;
}

export const HISTORICAL_ERAS: HistoricalEra[] = [
    {
        id: 'prophets',
        title: "L'Âge des Prophètes",
        period: "La Toile Humaine",
        summary: "Les archétypes moraux et spirituels dont les vies servent de modèles pédagogiques éternels, du premier homme au Messie.",
        colorClass: "indigo",
    },
    {
        id: 'seerah',
        title: "Le Sceau des Prophètes",
        period: "570 - 632",
        summary: "La vie du Prophète Muhammad ﷺ, de la Révélation à la fondation de l'État de Médine et au Sermon d'Adieu.",
        colorClass: "teal",
    },
    {
        id: 'women',
        title: "Femmes Pionnières",
        period: "Piliers de l'Histoire",
        summary: "Mécènes, guerrières, savantes et gardiennes de la spiritualité qui ont façonné la civilisation islamique.",
        colorClass: "rose",
    },
    {
        id: 'sahaba',
        title: "Les Compagnons",
        period: "Diversité & Dévotion",
        summary: "Des hommes d'horizons divers qui ont transformé une prédication locale en un mouvement universel.",
        colorClass: "amber",
    },
    {
        id: 'rashidun',
        title: "Califes Bien-Guidés",
        period: "632 - 661",
        summary: "L'âge d'or de la gouvernance, fondé sur la justice divine, la consultation (Shura) et la structuration de l'État.",
        colorClass: "sky",
    },
    {
        id: 'imams',
        title: "L'Imamat",
        period: "La Lignée",
        summary: "La perspective chiite, la tragédie de Karbala et la chaîne des douze successeurs spirituels.",
        colorClass: "emerald",
    },
    {
        id: 'scholars',
        title: "Les 4 Écoles",
        period: "Architectes de la Loi",
        summary: "Les fondateurs des grandes écoles juridiques sunnites (Madhab) qui ont codifié la loi divine.",
        colorClass: "slate",
    },
    {
        id: 'thinkers',
        title: "Bataille des Idées",
        period: "Philosophie & Théologie",
        summary: "Le débat intellectuel intense de l'Âge d'Or entre la Révélation et la philosophie grecque.",
        colorClass: "violet",
    },
    {
        id: 'sufism',
        title: "Maîtres du Cœur",
        period: "Spiritualité (Ihsan)",
        summary: "La dimension intérieure et mystique de l'islam, cultivant l'amour divin et la purification de l'âme.",
        colorClass: "fuchsia",
    },
];

export const HISTORICAL_EVENTS: HistoricalEvent[] = [
    // --- CHAPITRE I : PROPHÈTES ---
    { 
        id: 'p1', eraId: 'prophets', year: "Origine", 
        title: "Adam (AS) & la Khilafa", 
        description: "Adam, le premier homme et prophète, incarne la responsabilité (Khilafa). Contrairement au péché originel héréditaire, l'islam insiste sur le savoir ('les noms de toutes choses') et le repentir (Tawbah). C'est cette capacité à se relever de l'oubli qui définit la dignité humaine.", 
        icon: "fa-person", 
        image: "https://images.unsplash.com/photo-1518005052351-4856a636209e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Nature/Création
    },
    { 
        id: 'p2', eraId: 'prophets', year: "Antiquité", 
        title: "Nouh (Noé, AS) & la Lutte Sociale", 
        description: "Sa mission de 950 ans fut une confrontation contre l'élite arrogante (al-Mala') qui refusait de cohabiter avec les pauvres. Sa réponse 'Je ne repousserai point ceux qui croient' établit l'égalité spirituelle. L'Arche est le symbole du salut par la foi intègre.", 
        icon: "fa-ship", 
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Océan/Nature
    },
    { 
        id: 'p3', eraId: 'prophets', year: "Antiquité", 
        title: "Ibrahim (Abraham, AS) : L'Iconoclaste", 
        description: "Père du monothéisme pur (Hanif). Il a rejeté l'idolâtrie par la raison (observation des astres) et prouvé sa soumission totale lors de l'épreuve du sacrifice, hiérarchisant l'amour divin au-dessus de tout. Avec Ismaël, il a reconstruit la Kaaba, ancrant le monothéisme.", 
        icon: "fa-kaaba", 
        image: "https://images.unsplash.com/photo-1532289402232-62589704b9c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Kaaba
    },
    { 
        id: 'p4', eraId: 'prophets', year: "Antiquité", 
        title: "Musa (Moïse, AS) : Loi & Liberté", 
        description: "Le prophète le plus cité du Coran, incarnant la lutte contre la tyrannie politique (Pharaon). Il apporte la Loi (Tawrat) pour structurer la communauté. Son histoire est le choc entre le pouvoir humain qui se divinise et la souveraineté divine réelle.", 
        icon: "fa-staff-snake", 
        image: "https://images.unsplash.com/photo-1548318281-7da3085cc6ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Désert/Sinai
    },
    { 
        id: 'p5', eraId: 'prophets', year: "An 0", 
        title: "Issa (Jésus, AS) : L'Esprit", 
        description: "Le 'Souffle de Dieu', né miraculeusement de Maryam. Il est venu confirmer la Torah tout en assouplissant la loi. Le Coran rejette sa crucifixion, affirmant son élévation vers Dieu. Son retour eschatologique est attendu pour vaincre l'Antéchrist et rétablir la justice.", 
        icon: "fa-dove", 
        image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Mosquée silhouette (Générique spirituel)
    },

    // --- CHAPITRE II : SEERAH ---
    { 
        id: 's1', eraId: 'seerah', year: "610", 
        title: "La Révélation (Grotte de Hira)", 
        description: "À 40 ans, Mahomet ﷺ reçoit l'ordre 'Lis !' (Iqra). Ce moment marque le début de la mission prophétique et place le savoir et l'éducation au cœur du nouveau paradigme religieux.", 
        icon: "fa-book-open-reader",
        image: "https://images.unsplash.com/photo-1630338923597-327276c92994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Montagne/Hira context
    },
    { 
        id: 's2', eraId: 'seerah', year: "610-622", 
        title: "Révolution à La Mecque", 
        description: "Un message subversif prônant l'égalité des croyants, la protection des orphelins et la fin de l'infanticide des filles. L'élite qurayshite y vit une menace pour ses privilèges, déclenchant des années de persécution et de boycott.", 
        icon: "fa-fire",
        image: "https://images.unsplash.com/photo-1591604129939-f1efa4d4f73d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Mecque ancienne/Moderne mix
    },
    { 
        id: 's3', eraId: 'seerah', year: "622", 
        title: "L'Hégire & État de Médine", 
        description: "L'émigration vers Médine marque le début du calendrier islamique. Le Prophète rédige la 'Constitution de Médine', document pionnier établissant une confédération multiconfessionnelle avec défense mutuelle et liberté religieuse.", 
        icon: "fa-route",
        image: "https://images.unsplash.com/photo-1564121211835-e88c852648ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Médine
    },
    { 
        id: 's4', eraId: 'seerah', year: "630", 
        title: "Conquête des Cœurs", 
        description: "La prise de La Mecque se fait sans vengeance. En accordant une amnistie générale ('Allez, vous êtes libres'), le Prophète unifie l'Arabie par le pardon et transforme d'anciens ennemis en compagnons dévoués.", 
        icon: "fa-heart-circle-check",
        image: "https://images.unsplash.com/photo-1533247306072-c088b2b05e2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Kaaba/Mecque
    },
    { 
        id: 's5', eraId: 'seerah', year: "632", 
        title: "Le Sermon d'Adieu", 
        description: "Testament universel abolissant les vendettas, interdisant l'usure, réaffirmant les droits des femmes ('Vous avez des droits sur elles...') et proclamant l'égalité raciale : 'L'Arabe n'est pas supérieur au non-Arabe, ni le Blanc au Noir, si ce n'est par la piété'.", 
        icon: "fa-hands-holding-circle",
        image: "https://images.unsplash.com/photo-1532683223638-297c44b508a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Mont Arafat/Hajj
    },

    // --- CHAPITRE III : FEMMES PIONNIÈRES ---
    { 
        id: 'w1', eraId: 'women', year: "555-619", 
        title: "Khadijah : La Première Croyante", 
        description: "Première épouse et soutien inébranlable. Femme d'affaires puissante, elle a rassuré le Prophète lors de la première révélation et a financé la communauté assiégée ('L'islam s'est établi grâce à l'épée d'Ali et à la fortune de Khadija').", 
        icon: "fa-user-tie" 
    },
    { 
        id: 'w2', eraId: 'women', year: "614-678", 
        title: "Aïcha : Mère des Savants", 
        description: "Intellectuelle majeure, elle a transmis plus de 2200 hadiths. Après la mort du Prophète, elle fut une autorité juridique (Faqiha) consultée par les compagnons. Elle a aussi mené une armée lors de la Bataille du Chameau, démontrant une agentivité politique.", 
        icon: "fa-user-graduate" 
    },
    { 
        id: 'w3', eraId: 'women', year: "605-632", 
        title: "Fatima al-Zahra", 
        description: "Fille du Prophète et matriarche de la lignée des Imams. Figure de résilience et d'ascétisme, elle est centrale dans l'événement du Mubahala et vénérée comme la 'Maîtresse des femmes des mondes'.", 
        icon: "fa-flower" 
    },
    { 
        id: 'w4', eraId: 'women', year: "714-801", 
        title: "Rabia al-Adawiyya", 
        description: "Ancienne esclave devenue sainte, elle a révolutionné le soufisme en introduisant l'Amour pur (Mahabba) pour Dieu, rejetant l'adoration transactionnelle motivée par la peur de l'Enfer ou le désir du Paradis.", 
        icon: "fa-heart" 
    },
    { 
        id: 'w5', eraId: 'women', year: "m. 880", 
        title: "Fatima al-Fihriya", 
        description: "Visionnaire de Fès, elle a fondé l'université Al-Qarawiyyin avec son héritage. C'est la plus ancienne université au monde délivrant des diplômes sans interruption, symbole du rôle des femmes dans le savoir.", 
        icon: "fa-university",
        image: "https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Maroc/Architecture
    },

    // --- CHAPITRE IV : COMPAGNONS ---
    { 
        id: 'sah1', eraId: 'sahaba', year: "580-640", 
        title: "Bilal ibn Rabah", 
        description: "Ancien esclave éthiopien torturé pour sa foi. Premier Muezzin de l'islam, il est monté sur la Kaaba pour l'appel à la prière, piétinant symboliquement les idoles du racisme et de l'aristocratie.", 
        icon: "fa-tower-broadcast",
        image: "https://images.unsplash.com/photo-1565552052455-2347d59bf4f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Kaaba
    },
    { 
        id: 'sah2', eraId: 'sahaba', year: "592-642", 
        title: "Khalid ibn al-Walid", 
        description: "Surnommé l'Épée de Dieu. Stratège invaincu des batailles de Yarmouk et de la conquête de la Perse. Il fut destitué de son commandement suprême par Omar pour rappeler aux soldats que la victoire vient de Dieu, non de Khalid.", 
        icon: "fa-shield-cat" 
    },
    { 
        id: 'sah3', eraId: 'sahaba', year: "619-687", 
        title: "Ibn Abbas : L'Océan de Savoir", 
        description: "Cousin du Prophète et père de l'exégèse coranique (Tafsir). Il a établi les méthodes d'analyse du texte sacré en utilisant la poésie préislamique, incarnant le pôle intellectuel de la préservation du sens.", 
        icon: "fa-book-open" 
    },

    // --- CHAPITRE V : RACHIDOUNE ---
    { 
        id: 'r1', eraId: 'rashidun', year: "632-634", 
        title: "Abou Bakr : La Sauvegarde", 
        description: "Premier calife. Il a préservé l'unité de l'État naissant face aux tribus sécessionnistes (Guerres de Ridda), affirmant que l'État est une entité pérenne transcendant la personne du Prophète. Il initia la compilation écrite du Coran.", 
        icon: "fa-user-shield" 
    },
    { 
        id: 'r2', eraId: 'rashidun', year: "634-644", 
        title: "Omar : L'Architecte", 
        description: "Grand administrateur. Il a structuré l'empire (Diwan, justice, police), institué le calendrier hégirien et établi un modèle de justice sociale rigoureuse, refusant même de prier dans une église à Jérusalem pour la protéger.", 
        icon: "fa-scale-balanced" 
    },
    { 
        id: 'r3', eraId: 'rashidun', year: "644-656", 
        title: "Othman : Le Coran", 
        description: "Son accomplissement majeur fut la canonisation du texte coranique. Face aux divergences de lecture, il ordonna une version standardisée pour préserver l'unité théologique de la communauté.", 
        icon: "fa-book-quran",
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Coran
    },
    { 
        id: 'r4', eraId: 'rashidun', year: "656-661", 
        title: "Ali : La Sagesse", 
        description: "Califat marqué par la tourmente (Fitna) mais riche en héritage spirituel. Son recueil 'La Voie de l'Éloquence' (Nahj al-Balagha) est un chef-d'œuvre. Il est la source des chaînes initiatiques soufies et le premier Imam chiite.", 
        icon: "fa-pen-nib" 
    },

    // --- CHAPITRE VI : IMAMAT ---
    { 
        id: 'i1', eraId: 'imams', year: "680", 
        title: "Tragédie de Karbala", 
        description: "Le massacre de l'Imam Husayn et de sa famille par l'armée omeyyade. Ce sacrifice est vu comme la victoire ultime de la vérité contre la force brute, instillant un impératif de résistance à l'oppression dans la conscience chiite.", 
        icon: "fa-droplet" 
    },
    { 
        id: 'i2', eraId: 'imams', year: "702-765", 
        title: "Ja'far al-Sadiq", 
        description: "6ème Imam, maître intellectuel respecté par tous. Il a formalisé la jurisprudence jafarite et enseigné à des milliers d'étudiants (dont Abou Hanifa), prônant le savoir comme forme de résistance.", 
        icon: "fa-brain" 
    },
    { 
        id: 'i3', eraId: 'imams', year: "Occultation", 
        title: "Le Mahdi (L'Attendu)", 
        description: "12ème Imam. Selon la tradition, il est en occultation majeure et reviendra à la fin des temps pour remplir la terre de justice et d'équité comme elle a été remplie d'injustice.", 
        icon: "fa-hourglass-half" 
    },

    // --- CHAPITRE VII : SAVANTS (ÉCOLES) ---
    { 
        id: 'm1', eraId: 'scholars', year: "699-767", 
        title: "Abou Hanifa (Raison)", 
        description: "Fondateur de l'école Hanafite à Koufa. Il privilégiait le raisonnement analogique (Qiyas) et l'équité (Istihsan) pour adapter le droit. Il mourut en prison pour avoir refusé de cautionner la corruption du pouvoir.", 
        icon: "fa-gavel" 
    },
    { 
        id: 'm2', eraId: 'scholars', year: "711-795", 
        title: "Malik ibn Anas (Tradition)", 
        description: "Fondateur de l'école Malikite à Médine. Il considérait la pratique vivante des Médinois comme une source supérieure aux hadiths isolés. Auteur d'Al-Muwatta, premier recueil juridique.", 
        icon: "fa-city",
        image: "https://images.unsplash.com/photo-1564121211835-e88c852648ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Médine
    },
    { 
        id: 'm3', eraId: 'scholars', year: "767-820", 
        title: "Al-Shafi'i (Synthèse)", 
        description: "Architecte des fondements du droit (Usul al-Fiqh). Il a théorisé la hiérarchie des sources : 1. Coran, 2. Sunna, 3. Consensus, 4. Analogie, limitant l'usage de la raison personnelle.", 
        icon: "fa-layer-group" 
    },
    { 
        id: 'm4', eraId: 'scholars', year: "780-855", 
        title: "Ahmad ibn Hanbal (Dogme)", 
        description: "Traditionaliste rigoureux. Il est célèbre pour sa résistance physique face à l'inquisition (Mihna) imposée par le calife pour défendre le dogme du Coran incréé. Base de l'école Hanbalite.", 
        icon: "fa-shield-halved" 
    },

    // --- CHAPITRE VIII : PHILOSOPHES ---
    { 
        id: 'ph1', eraId: 'thinkers', year: "980-1037", 
        title: "Ibn Sina (Avicenne)", 
        description: "Le Prince des Philosophes. Génie universel, il tenta une synthèse audacieuse entre l'islam et le néoplatonisme (théorie de l'émanation), influençant durablement la médecine et la métaphysique.", 
        icon: "fa-atom" 
    },
    { 
        id: 'ph2', eraId: 'thinkers', year: "1058-1111", 
        title: "Al-Ghazali (La Preuve)", 
        description: "Auteur de 'L'Incohérence des philosophes' et 'Revivification des sciences de la religion'. Il a critiqué la philosophie tout en sauvant le soufisme de la marginalisation en l'intégrant à l'orthodoxie.", 
        icon: "fa-scroll" 
    },
    { 
        id: 'ph3', eraId: 'thinkers', year: "1126-1198", 
        title: "Ibn Rushd (Averroès)", 
        description: "Le dernier aristotélicien de Cordoue. Il répondit à Al-Ghazali, défendant l'harmonie entre Religion et Philosophie : deux modes d'expression d'une même Vérité unique.", 
        icon: "fa-scale-unbalanced" 
    },

    // --- CHAPITRE IX : SOUFISME ---
    { 
        id: 'sf1', eraId: 'sufism', year: "1165-1240", 
        title: "Ibn Arabi", 
        description: "Le 'Plus Grand Maître' (Al-Shaykh al-Akbar). Il a formulé la doctrine de l'Unité de l'Être (Wahdat al-Wujud), voyant la création comme le lieu de manifestation (Tajalli) des noms divins.", 
        icon: "fa-infinity",
        image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" // Calligraphie soufie
    },
    { 
        id: 'sf2', eraId: 'sufism', year: "1207-1273", 
        title: "Jalal al-Din Rumi", 
        description: "Poète de la religion de l'Amour. Son 'Mathnawi' chante la douleur de la séparation d'avec Dieu et la joie des retrouvailles. Il enseigne que toutes les voies mènent au même Soleil unique.", 
        icon: "fa-compact-disc" 
    },
];
