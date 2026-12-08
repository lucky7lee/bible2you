import { BonusGraceData, DailyRhythmType, FaceMetrics, FiveElement } from '../types/bible';

export type FrRu = 'fr' | 'ru';

// =========================================================================
// 1. BONUS_BASE_FR_RU — 30 ensembles complets par langue (6 humeurs × 5)
//    - Français : Louis Segond 1910 (domaine public)
//    - Russe : Синодальный перевод 1876 (общественное достояние)
// =========================================================================

export const BONUS_BASE_FR_RU: Record<FrRu, Record<FaceMetrics['dominantMood'], BonusGraceData[]>> = {
  fr: {
    rest: [
      {
        companionVerseRef: 'Ésaïe 40:31',
        companionVerseText:
          'Mais ceux qui se confient en l’Éternel renouvellent leur force. Ils prennent le vol comme les aigles ; ils courent, et ne se lassent point, ils marchent, et ne se fatiguent point.',
        biblicalFigureName: 'Élie (1 Rois 19)',
        biblicalFigureStory:
          'Lorsqu’Élie s’est effondré d’épuisement sous un genêt, Dieu ne l’a pas grondé : Il lui a d’abord offert le sommeil, du pain chaud et de l’eau fraîche. Aujourd’hui, le Seigneur t’accorde ce même soin plein de douceur.',
        relationshipWisdom:
          'La fatigue peut durcir nos paroles sans que nous le voulions. Aujourd’hui, choisis des réponses posées, douces et sincères.',
        workWisdom:
          'Relâche la pression de la perfection. Concentre-toi paisiblement sur une ou deux tâches essentielles et remets le reste à demain.',
        gratitudeSeeds: [
          'Le souffle de vie et la santé qui te portent aujourd’hui',
          'Le refuge sûr de Dieu pour les cœurs fatigués',
          'Les proches qui marchent discrètement à tes côtés',
        ],
        peaceTip:
          'Relâche tes épaules, inspire quatre secondes et expire six secondes en murmurant : « Seigneur, Tu es mon repos. »',
        eveningPrayerTitle: 'Prière du soir pour le repos',
        eveningPrayerBody:
          'Père plein d’amour, je dépose entre Tes mains chaque effort et chaque poids de cette journée. Je confie mes réussites comme ma fatigue à Ta miséricorde. Enveloppe mon esprit et mon corps d’un sommeil profond et paisible cette nuit. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Le Seigneur donne un sommeil paisible à ceux qu’Il aime.',
      },
      {
        companionVerseRef: 'Psaume 62:2',
        companionVerseText:
          'Oui, c’est en Dieu que mon âme se confie ; de lui vient mon salut.',
        biblicalFigureName: 'David le berger (Psaume 23)',
        biblicalFigureStory:
          'Même au cœur des vallées arides, David appelait l’Éternel son berger et trouvait un vrai repos près des eaux paisibles de Sa présence.',
        relationshipWisdom:
          'Tu n’es pas obligé de dire oui à toutes les demandes. Poser des limites bienveillantes protège à la fois ta santé et tes relations.',
        workWisdom:
          'Marche dix minutes lorsque ton esprit s’embrume ; une vraie pause restaure bien plus la clarté que de forcer dans l’épuisement.',
        gratitudeSeeds: [
          'La tendresse du Bon Berger envers les cœurs las',
          'Les petits instants de répit glissés dans ta journée',
          'La fidélité qui t’a conduit jusqu’ici aujourd’hui',
        ],
        peaceTip:
          'Ferme les yeux, expire lentement et répète trois fois : « L’Éternel est mon berger : je ne manquerai de rien. »',
        eveningPrayerTitle: 'Prière près des eaux paisibles',
        eveningPrayerBody:
          'Bon Berger, merci d’avoir guidé mes pas tout au long de ce jour. Je relâche toute tension accumulée et j’accueille Ta paix ce soir. Renouvelle mon corps et mon âme pour demain matin. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Le Bon Berger conduit ton âme près des eaux paisibles cette nuit.',
      },
      {
        companionVerseRef: 'Marc 6:31',
        companionVerseText:
          'Jésus leur dit : Venez à l’écart dans un lieu désert, et reposez-vous un peu.',
        biblicalFigureName: 'Les douze disciples (Marc 6)',
        biblicalFigureStory:
          'Quand les disciples sont revenus épuisés de leur service sans même avoir eu le temps de manger, Jésus ne leur a pas ajouté de travail : Il les a invités à se retirer et à se reposer.',
        relationshipWisdom:
          'En cas de grande fatigue, dire simplement « reposons-nous ce soir et reparlons-en calmement demain » préserve l’affection.',
        workWisdom:
          'Achève une seule priorité indispensable aujourd’hui et donne-toi la permission de confier les autres à demain sans culpabilité.',
        gratitudeSeeds: [
          'Un Sauveur attentif qui nous invite Lui-même au repos',
          'Un foyer ou un lieu tranquille pour terminer la journée',
          'Le regard bienveillant de Dieu sur chacun de tes efforts',
        ],
        peaceTip:
          'Pose doucement tes paumes tièdes sur tes yeux fermés dix secondes en remerciant Dieu pour le don du repos.',
        eveningPrayerTitle: 'Prière pour accueillir le repos du Christ',
        eveningPrayerBody:
          'Doux Jésus, je dépose mes soucis et mes projets inachevés à Tes pieds ce soir. Apaise mes pensées fatiguées et restaure mes forces pendant mon sommeil. En Ton nom, Amen.',
        eveningBlessingLine: 'Jésus Lui-même t’invite ce soir à un repos profond et réparateur.',
      },
      {
        companionVerseRef: 'Psaume 55:23',
        companionVerseText:
          'Remets ton sort à l’Éternel, et il te soutiendra.',
        biblicalFigureName: 'Anne (1 Samuel 1)',
        biblicalFigureStory:
          'Après avoir répandu son cœur avec sincérité devant l’Éternel, Anne est repartie apaisée, et son visage n’était plus abattu.',
        relationshipWisdom:
          'Partage une part de ce qui te pèse avec un ami ou un proche de confiance au lieu de tout porter en silence.',
        workWisdom:
          'Fais ta part avec droiture et remets entre les mains de Dieu les résultats qui ne dépendent pas de toi.',
        gratitudeSeeds: [
          'Un Dieu fidèle qui écoute et soutient chaque jour',
          'Le soulagement profond qui suit une prière honnête',
          'La grâce discrète qui t’a tenu debout aujourd’hui',
        ],
        peaceTip:
          'Pose la main sur ton cœur et dis doucement : « Seigneur, je Te remets ce fardeau. »',
        eveningPrayerTitle: 'Prière pour déposer chaque fardeau',
        eveningPrayerBody:
          'Père fidèle, je remets entre Tes mains chaque pensée lourde de cette journée. Soutiens-moi de Ta force et accorde-moi de m’endormir le cœur léger et confiant. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Chaque fardeau confié à Dieu ouvre la place à un sommeil apaisé.',
      },
      {
        companionVerseRef: 'Jérémie 31:25',
        companionVerseText:
          'Car je rafraîchirai l’âme altérée, et je rassasierai toute âme languissante.',
        biblicalFigureName: 'Jacob (Genèse 28)',
        biblicalFigureStory:
          'Même allongé avec une pierre pour oreiller sur une terre étrangère, Jacob reçut la promesse de Dieu : « Voici, je suis avec toi, je te garderai partout où tu iras. »',
        relationshipWisdom:
          'Lorsqu’un proche est épuisé, offre-lui une présence chaleureuse et un « tu as beaucoup donné » plutôt qu’une liste de conseils.',
        workWisdom:
          'Les jours de faible énergie, traite les tâches simples et garde les choix délicats pour une heure plus fraîche.',
        gratitudeSeeds: [
          'La promesse de Dieu de rafraîchir l’âme fatiguée',
          'Sa présence fidèle partout où tes pas te mènent',
          'Ses bontés qui se renouvellent dès demain matin',
        ],
        peaceTip:
          'En te lavant les mains ce soir, imagine l’eau emporter les tensions du jour et accueille le calme.',
        eveningPrayerTitle: 'Prière pour une âme rafraîchie',
        eveningPrayerBody:
          'Dieu de consolation, j’apporte devant Toi mon corps et mon esprit fatigués. Accomplis Ta douce promesse de rafraîchir mon âme tandis que je repose sous Ta garde. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La tendre miséricorde de Dieu renouvelle ton âme durant la nuit.',
      },
    ],
    joy: [
      {
        companionVerseRef: 'Néhémie 8:10',
        companionVerseText:
          'Ne vous affligez pas, car la joie de l’Éternel sera votre force.',
        biblicalFigureName: 'Myriam (Exode 15)',
        biblicalFigureStory:
          'Au bord de la mer délivrée, Myriam prit son tambourin et conduisit le peuple dans un chant d’action de grâces. Célébrer la bonté de Dieu affermit le cœur pour la suite du chemin.',
        relationshipWisdom:
          'La joie grandit dès qu’elle est partagée. Offre aujourd’hui une salutation chaleureuse et un compliment sincère.',
        workWisdom:
          'La gratitude transforme un travail ordinaire en service plein de sens. Aborde ta journée avec un cœur reconnaissant.',
        gratitudeSeeds: [
          'Les instants de sourire et de chaleur offerts aujourd’hui',
          'La fidélité constante de Dieu jusqu’à ce jour',
          'Le pain quotidien et les joies simples de ta table',
        ],
        peaceTip:
          'Arrête-toi dix secondes au cœur d’un beau moment pour murmurer : « Tout cela est Ta grâce, Seigneur. »',
        eveningPrayerTitle: 'Prière du soir pleine de gratitude',
        eveningPrayerBody:
          'Père de toute joie, merci pour les sourires et les bienfaits tissés dans cette journée. Que l’affection partagée honore Ton nom. Remplis ma nuit de reconnaissance et réveille-moi dans l’allégresse demain. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Un soir reconnaissant ouvre le cœur aux bénédictions de demain.',
      },
      {
        companionVerseRef: 'Psaume 118:24',
        companionVerseText:
          'C’est ici la journée que l’Éternel a faite : qu’elle soit pour nous un sujet d’allégresse et de joie !',
        biblicalFigureName: 'Paul et Silas (Actes 16)',
        biblicalFigureStory:
          'Même à minuit au cœur de l’épreuve, Paul et Silas priaient et chantaient les louanges de Dieu, montrant qu’une joie véritable s’enracine dans la fidélité du Seigneur.',
        relationshipWisdom:
          'Réponds à une petite attention aujourd’hui par un grand sourire et dis clairement combien elle a éclairé ta journée.',
        workWisdom:
          'Regarder ton métier ou tes études comme une manière d’aider autrui change la routine en joie profonde.',
        gratitudeSeeds: [
          'Cette journée nouvelle façonnée par la main de Dieu',
          'Les rires simples partagés au fil des heures',
          'Une foi capable de rendre grâces en toute saison',
        ],
        peaceTip:
          'Compte trois bienfaits précis autour de toi sur tes doigts et remercie Dieu à voix douce.',
        eveningPrayerTitle: 'Prière pour le don de ce jour',
        eveningPrayerBody:
          'Père très bon, merci d’avoir créé cette journée et d’y avoir semé des joies simples. Que la reconnaissance repose dans mon cœur cette nuit et illumine mon réveil. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La gratitude d’aujourd’hui fleurit en joie nouvelle demain matin.',
      },
      {
        companionVerseRef: 'Proverbes 17:22',
        companionVerseText:
          'Un cœur joyeux est un bon remède, mais un esprit abattu dessèche les os.',
        biblicalFigureName: 'Sara (Genèse 21)',
        biblicalFigureStory:
          'Après de longues années d’attente, Sara tint son fils Isaac (« rire ») dans ses bras et se réjouit de voir Dieu ramener le rire dans sa maison.',
        relationshipWisdom:
          'Une remarque bienveillante ou un trait d’humour doux peut détendre sur-le-champ une atmosphère crispée.',
        workWisdom:
          'Détends ton visage et esquisse un léger sourire avant une tâche exigeante : un esprit serein réfléchit plus clairement.',
        gratitudeSeeds: [
          'Le rire sain qui allège et guérit le cœur',
          'La fidélité de Dieu même après de longues attentes',
          'Les personnes chères avec qui partager tes joies',
        ],
        peaceTip:
          'Laisse un sourire paisible reposer sur ton visage dix secondes en remerciant Dieu pour le bien qu’Il prépare.',
        eveningPrayerTitle: 'Prière d’un cœur joyeux',
        eveningPrayerBody:
          'Dieu de joie, merci pour chaque sourire et chaque rayon de lumière reçus aujourd’hui. Efface toute inquiétude et conduis-moi au sommeil avec un cœur léger et reconnaissant. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Un cœur joyeux et reconnaissant veille doucement sur ton sommeil.',
      },
      {
        companionVerseRef: '1 Thessaloniciens 5:16-18',
        companionVerseText:
          'Soyez toujours joyeux. Priez sans cesse. Rendez grâces en toutes choses.',
        biblicalFigureName: 'Habacuc (Habacuc 3)',
        biblicalFigureStory:
          'Même lorsque les champs semblaient vides, Habacuc choisit de se réjouir en l’Éternel, le Dieu de son salut, découvrant une joie plus solide que les circonstances.',
        relationshipWisdom:
          'Remercie aujourd’hui un proche pour un service quotidien qui passe habituellement inaperçu.',
        workWisdom:
          'Si les progrès paraissent lents, demande-toi quelle patience ou quelle compétence précieuse Dieu forme en toi.',
        gratitudeSeeds: [
          'Une joie stable qui dépasse les hauts et les bas du jour',
          'Les provisions quotidiennes et les bontés discrètes',
          'La liberté de parler à Dieu à chaque instant',
        ],
        peaceTip:
          'Garde en mémoire une scène heureuse de ta journée comme une image précieuse à chérir ce soir.',
        eveningPrayerTitle: 'Prière d’action de grâces en toutes choses',
        eveningPrayerBody:
          'Seigneur fidèle, je Te rends grâces non seulement pour les succès d’aujourd’hui, mais aussi pour Ta présence dans chaque détail. Garde mon cœur dans une joie paisible cette nuit. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La joie qui naît de Dieu demeure ferme tout au long de la nuit.',
      },
      {
        companionVerseRef: 'Luc 1:46-47',
        companionVerseText:
          'Mon âme exalte le Seigneur, et mon esprit se réjouit en Dieu, mon Sauveur.',
        biblicalFigureName: 'Élisabeth (Luc 1)',
        biblicalFigureStory:
          'En accueillant Marie dans sa maison, Élisabeth déborda de joie et bénit Dieu à haute voix. Savoir se réjouir de ce que Dieu fait chez les autres remplit notre propre foyer d’allégresse.',
        relationshipWisdom:
          'Célèbre de tout cœur la bonne nouvelle d’un ami ou d’un collègue : la joie sincère unit les cœurs.',
        workWisdom:
          'Commence ta tâche principale par un court merci à Dieu pour les talents qu’Il t’a confiés.',
        gratitudeSeeds: [
          'Les bonnes nouvelles qui réjouissent tes proches',
          'La beauté des chants et des paroles d’espérance',
          'La présence vivante du Sauveur dans ton foyer',
        ],
        peaceTip:
          'Fredonne doucement une mélodie de louange ou de gratitude pour éclairer ton esprit.',
        eveningPrayerTitle: 'Prière de louange du soir',
        eveningPrayerBody:
          'Mon âme Te bénit, Seigneur, pour toutes Tes merveilles discrètes d’aujourd’hui. Merci pour la joie qui réchauffe ma maison. Accorde-moi une nuit lumineuse de paix. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La louange du soir remplit ta maison de paix jusqu’à l’aube.',
      },
    ],
    peace: [
      {
        companionVerseRef: 'Jean 14:27',
        companionVerseText:
          'Je vous laisse la paix, je vous donne ma paix. Je ne vous donne pas comme le monde donne. Que votre cœur ne se trouble point, et ne s’alarme point.',
        biblicalFigureName: 'Daniel (Daniel 6)',
        biblicalFigureStory:
          'Même face à une épreuve redoutable, Daniel garda son calme habituel et continua de prier trois fois par jour devant sa fenêtre ouverte. La paix de Dieu garde l’âme ferme au milieu du bruit.',
        relationshipWisdom:
          'Une voix calme et douce apaise bien plus vite une tension qu’un long discours précipité.',
        workWisdom:
          'Quand plusieurs urgences se bousculent, respire un instant et classe-les calmement une par une.',
        gratitudeSeeds: [
          'La paix du Christ qui dépasse les inquiétudes du monde',
          'Le calme précieux de la prière quotidienne',
          'La protection silencieuse de Dieu sur ta journée',
        ],
        peaceTip:
          'Décroise les mains, détends ta mâchoire et répète doucement : « Jésus me donne Sa paix maintenant. »',
        eveningPrayerTitle: 'Prière pour la paix du Christ',
        eveningPrayerBody:
          'Prince de paix, calme en moi tout tumulte laissé par cette journée. Que Ton Esprit veille sur mes pensées et sur mon foyer durant cette nuit. Je m’endors en toute confiance en Toi. Amen.',
        eveningBlessingLine: 'La paix de Jésus garde ton cœur et tes pensées cette nuit.',
      },
      {
        companionVerseRef: 'Philippiens 4:6-7',
        companionVerseText:
          'Ne vous inquiétez de rien ; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces.',
        biblicalFigureName: 'Marie de Béthanie (Luc 10)',
        biblicalFigureStory:
          'Tandis que l’agitation remplissait la maison, Marie s’assit paisiblement aux pieds de Jésus pour écouter Sa parole, choisissant la bonne part qui ne lui serait pas ôtée.',
        relationshipWisdom:
          'Prends le temps d’écouter vraiment ton interlocuteur sans préparer ta réponse à l’avance : la paix naît de cette attention.',
        workWisdom:
          'Transforme chaque souci professionnel en une courte prière précise plutôt que de le ruminer en silence.',
        gratitudeSeeds: [
          'Un instant de silence paisible aux pieds du Seigneur',
          'La liberté de confier chaque besoin à Dieu',
          'Des relations empreintes d’écoute et de douceur',
        ],
        peaceTip:
          'Accorde-toi deux minutes loin de tout écran pour simplement respirer et écouter le silence en présence de Dieu.',
        eveningPrayerTitle: 'Prière aux pieds du Seigneur',
        eveningPrayerBody:
          'Seigneur Jésus, je quitte l’agitation du jour pour m’asseoir quelques instants à Tes pieds. Je Te remets chaque inquiétude avec reconnaissance et je reçois Ta paix qui surpasse toute intelligence. Amen.',
        eveningBlessingLine: 'La paix de Dieu garde ton cœur au-delà de toute inquiétude.',
      },
      {
        companionVerseRef: 'Psaume 4:9',
        companionVerseText:
          'Je me couche et je m’endors en paix, car toi seul, ô Éternel ! tu me donnes la sécurité dans ma demeure.',
        biblicalFigureName: 'Siméon (Luc 2)',
        biblicalFigureStory:
          'Après toute une vie d’attente patiente, Siméon tint l’enfant Jésus dans ses bras et déclara : « Maintenant, Seigneur, tu laisses ton serviteur s’en aller en paix. »',
        relationshipWisdom:
          'Ne laisse pas une petite contrariété du jour s’installer jusqu’au soir : un mot doux rétablit vite la sérénité.',
        workWisdom:
          'Avance à un rythme régulier sans céder à la hâte des autres ; la constance produit un travail solide.',
        gratitudeSeeds: [
          'La sécurité paisible que Dieu accorde dans ta demeure',
          'La fidélité de Ses promesses au fil des années',
          'La douceur d’une conscience apaisée ce soir',
        ],
        peaceTip:
          'Regarde autour de ta chambre ce soir et remercie Dieu pour la paix qui abrite ton toit.',
        eveningPrayerTitle: 'Prière pour un sommeil en sécurité',
        eveningPrayerBody:
          'Éternel mon abri, merci de veiller sur ma maison jour et nuit. Je m’allonge en paix, certain que Ta main me garde tandis que je dors. Bénis chacun de mes proches cette nuit. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'L’Éternel Lui-même assure ta sécurité et ta paix cette nuit.',
      },
      {
        companionVerseRef: 'Ésaïe 26:3',
        companionVerseText:
          'À celui qui est ferme dans ses sentiments tu assures la paix, la paix, parce qu’il se confie en toi.',
        biblicalFigureName: 'Isaac (Genèse 26)',
        biblicalFigureStory:
          'Quand des bergers lui disputèrent ses puits, Isaac choisit de céder sans querelle et creusa plus loin, jusqu’à ce que Dieu lui ouvre un large espace de paix.',
        relationshipWisdom:
          'Choisir la paix plutôt que d’avoir le dernier mot révèle une grande force intérieure.',
        workWisdom:
          'Si une porte se ferme ou qu’un contretemps survient, reste serein : Dieu sait ouvrir un espace plus juste pour toi.',
        gratitudeSeeds: [
          'La paix durable accordée au cœur qui se confie en Dieu',
          'La sagesse qui évite les querelles inutiles',
          'Les espaces nouveaux que le Seigneur prépare devant toi',
        ],
        peaceTip:
          'Lorsque ton esprit s’agite, répète lentement : « Seigneur, je fixe mes pensées sur Toi. »',
        eveningPrayerTitle: 'Prière d’un cœur affermi en Dieu',
        eveningPrayerBody:
          'Dieu de paix, affermis mes pensées en Toi ce soir. Libère-moi du besoin de tout maîtriser et donne-moi un cœur doux, prêt à recevoir Ton repos. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Dieu assure une paix profonde au cœur qui se confie en Lui.',
      },
      {
        companionVerseRef: 'Psaume 29:11',
        companionVerseText:
          'L’Éternel donne la force à son peuple ; l’Éternel bénit son peuple et le rend heureux.',
        biblicalFigureName: 'Pierre (Actes 12)',
        biblicalFigureStory:
          'La veille d’une journée redoutée, Pierre dormait si paisiblement que l’ange envoyé par Dieu dut le réveiller. Une confiance entière en Dieu procure un calme étonnant.',
        relationshipWisdom:
          'Offre à ceux qui t’entourent un visage reposé : la sérénité est contagieuse et rassure toute la maison.',
        workWisdom:
          'Une fois ta journée de travail accomplie avec conscience, referme tes dossiers mentalement et fais confiance à Dieu.',
        gratitudeSeeds: [
          'La paix qui demeure même au cœur des incertitudes',
          'Les prières discrètes de l’Église et de tes proches',
          'La force douce que Dieu renouvelle sans bruit',
        ],
        peaceTip:
          'Bois une gorgée d’eau tiède lentement en confiant à Dieu tout ce qui reste en suspens pour demain.',
        eveningPrayerTitle: 'Prière de confiance paisible',
        eveningPrayerBody:
          'Seigneur tout-puissant, Tu ne dors ni ne sommeilles. Je Te confie mes lendemains et je me repose comme un enfant dans Ta paix. Veille sur moi jusqu’au matin. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Sous le regard fidèle de Dieu, ton sommeil est profondément gardé.',
      },
    ],
    courage: [
      {
        companionVerseRef: 'Josué 1:9',
        companionVerseText:
          'Ne t’ai-je pas donné cet ordre : Fortifie-toi et prends courage ? Ne t’effraie point et ne t’épouvante point, car l’Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.',
        biblicalFigureName: 'Josué (Josué 1)',
        biblicalFigureStory:
          'Appelé à conduire tout un peuple vers une terre inconnue, Josué reçut la promesse qui fonde tout courage : non pas la perfection humaine, mais la présence constante de Dieu.',
        relationshipWisdom:
          'Prends l’initiative courageuse d’un premier pas vers quelqu’un avec qui le lien s’est refroidi.',
        workWisdom:
          'Commence par la démarche qui t’intimide le plus aujourd’hui ; le premier pas dissipe souvent la moitié de la crainte.',
        gratitudeSeeds: [
          'La promesse de Dieu d’être avec toi dans chaque entreprise',
          'Les défis passés que Sa grâce t’a aidé à franchir',
          'La force nouvelle disponible pour le pas d’aujourd’hui',
        ],
        peaceTip:
          'Redresse les épaules, inspire profondément et dis avec assurance : « Le Seigneur marche avec moi aujourd’hui. »',
        eveningPrayerTitle: 'Prière du soir pour le courage',
        eveningPrayerBody:
          'Dieu fort et fidèle, merci d’avoir marché à mes côtés dans chaque défi de cette journée. Renouvelle mon courage durant mon sommeil afin que j’avance demain sans crainte. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'L’Éternel ton Dieu demeure avec toi dans tout ce que tu entreprendras.',
      },
      {
        companionVerseRef: 'Esther 4:14',
        companionVerseText:
          'Et qui sait si ce n’est pas pour un temps comme celui-ci que tu es parvenue à la royauté ?',
        biblicalFigureName: 'Esther (Esther 4)',
        biblicalFigureStory:
          'Devant un moment décisif, Esther demanda à son peuple de prier avec elle, puis avança avec calme et dignité. Le vrai courage unit la prière humble à l’action fidèle.',
        relationshipWisdom:
          'Parle avec douceur mais avec vérité pour défendre quelqu’un qui a besoin de soutien aujourd’hui.',
        workWisdom:
          'Ne sous-estime pas la place où Dieu t’a placé aujourd’hui : ta fidélité quotidienne y porte un fruit réel.',
        gratitudeSeeds: [
          'La vocation unique que Dieu confie à ta saison présente',
          'Le soutien précieux des personnes qui prient pour toi',
          'Le courage paisible qui naît de la prière',
        ],
        peaceTip:
          'Avant une décision importante, prie trente secondes en silence puis avance avec sérénité.',
        eveningPrayerTitle: 'Prière de fidélité courageuse',
        eveningPrayerBody:
          'Seigneur souverain, merci pour la place où Tu m’appelles à servir aujourd’hui. Donne-moi un cœur humble, lucide et courageux pour répondre à Ton appel demain. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Dieu t’équipe avec grâce pour le moment précis que tu traverses.',
      },
      {
        companionVerseRef: 'Juges 6:12',
        companionVerseText:
          'L’ange de l’Éternel lui apparut, et lui dit : L’Éternel est avec toi, vaillant héros !',
        biblicalFigureName: 'Gédéon (Juges 6)',
        biblicalFigureStory:
          'Alors que Gédéon se sentait petit et craintif, Dieu le regarda déjà comme un homme fort parce que Sa propre présence suffisait pour accomplir la mission.',
        relationshipWisdom:
          'Encourage aujourd’hui quelqu’un qui doute de lui-même en nommant une qualité réelle que tu vois en lui.',
        workWisdom:
          'Même si tes ressources te semblent modestes, avance avec fidélité : Dieu sait multiplier ce qui Lui est confié.',
        gratitudeSeeds: [
          'Le regard d’espérance que Dieu pose sur toi',
          'Sa force qui s’accomplit dans nos limites',
          'Chaque petit pas accompli avec foi aujourd’hui',
        ],
        peaceTip:
          'Remplace une pensée de doute par cette parole simple : « Dieu voit en moi plus de force que je n’en ressens. »',
        eveningPrayerTitle: 'Prière pour une force renouvelée',
        eveningPrayerBody:
          'Seigneur, même lorsque je me sens petit devant la tâche, je sais que Ta force m’accompagne. Bénis mon repos ce soir et affermis ma confiance en Toi. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La force du Seigneur se déploie doucement là où tu te sens faible.',
      },
      {
        companionVerseRef: 'Néhémie 4:14',
        companionVerseText:
          'Ne les craignez pas ! Souvenez-vous du Seigneur, grand et redoutable.',
        biblicalFigureName: 'Néhémie (Néhémie 4)',
        biblicalFigureStory:
          'Face aux critiques et à la fatigue pendant la reconstruction des murailles, Néhémie garda les yeux fixés sur Dieu et persévéra brique après brique jusqu’à l’achèvement.',
        relationshipWisdom:
          'Ne laisse pas une parole décourageante éteindre ta bienveillance ; reste ferme dans la paix et la persévérance.',
        workWisdom:
          'Avance pierre après pierre sur l’œuvre qui t’est confiée sans te laisser distraire par les bruits extérieurs.',
        gratitudeSeeds: [
          'La grandeur de Dieu au-dessus de tous les obstacles',
          'La joie de bâtir patiemment ce qui est juste',
          'La persévérance renouvelée jour après jour',
        ],
        peaceTip:
          'Quand une tâche semble immense, regarde uniquement la prochaine brique à poser maintenant.',
        eveningPrayerTitle: 'Prière de persévérance',
        eveningPrayerBody:
          'Seigneur grand et fidèle, merci de m’avoir aidé à persévérer aujourd’hui. Protège l’œuvre de mes mains et accorde-moi un sommeil réparateur pour poursuivre demain avec joie. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Ta persévérance fidèle porte un fruit durable sous le regard de Dieu.',
      },
      {
        companionVerseRef: '2 Timothée 1:7',
        companionVerseText:
          'Car ce n’est pas un esprit de timidité que Dieu nous a donné, mais un esprit de force, d’amour et de sagesse.',
        biblicalFigureName: 'Caleb (Nombres 14)',
        biblicalFigureStory:
          'Là où d’autres ne voyaient que des géants, Caleb s’appuya entièrement sur la promesse de Dieu et garda un cœur ardent et confiant jusque dans son grand âge.',
        relationshipWisdom:
          'Apporte aujourd’hui une parole d’espérance dans une conversation marquée par l’inquiétude.',
        workWisdom:
          'Concentre ton regard sur les possibilités que Dieu ouvre plutôt que sur la taille des difficultés.',
        gratitudeSeeds: [
          'L’Esprit de force, d’amour et de sagesse reçu de Dieu',
          'L’espérance vive qui garde le cœur jeune',
          'La fidélité de Dieu qui ne vieillit jamais',
        ],
        peaceTip:
          'Nomme une promesse de la Bible qui t’encourage et garde-la comme boussole tout au long du soir.',
        eveningPrayerTitle: 'Prière d’un cœur confiant',
        eveningPrayerBody:
          'Père céleste, remplis mon cœur de Ton Esprit de force, d’amour et de sagesse. Chasse toute appréhension ce soir et accorde-moi une nuit sereine et reposante. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'L’Esprit de force, d’amour et de sagesse veille sur ton repos.',
      },
    ],
    wisdom: [
      {
        companionVerseRef: 'Jacques 1:5',
        companionVerseText:
          'Si quelqu’un d’entre vous manque de sagesse, qu’il la demande à Dieu, qui donne à tous simplement et sans reproche, et elle lui sera donnée.',
        biblicalFigureName: 'Salomon (1 Rois 3)',
        biblicalFigureStory:
          'Au lieu de demander richesses ou honneurs, Salomon pria pour recevoir un cœur attentif capable de discerner le bien. Dieu se réjouit de répondre à une telle prière.',
        relationshipWisdom:
          'Demande la sagesse avant de répondre à une question délicate : une parole juste au bon moment vaut de l’or.',
        workWisdom:
          'Prends cinq minutes de recul pour vérifier si tes efforts visent ce qui compte vraiment aujourd’hui.',
        gratitudeSeeds: [
          'La générosité de Dieu qui accorde la sagesse sans reproche',
          'Les conseils éclairés de personnes sages autour de toi',
          'La clarté d’esprit qui guide tes choix quotidiens',
        ],
        peaceTip:
          'Avant un choix difficile, écris deux lignes sur papier et demande simplement : « Seigneur, montre-moi le chemin juste. »',
        eveningPrayerTitle: 'Prière du soir pour la sagesse',
        eveningPrayerBody:
          'Dieu de toute sagesse, merci pour la lumière que Tu m’as accordée aujourd’hui. Purifie mes pensées pendant la nuit et donne-moi un cœur attentif et sage pour les décisions de demain. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Le Seigneur éclaire doucement tes pas par Sa sagesse fidèle.',
      },
      {
        companionVerseRef: 'Proverbes 3:5-6',
        companionVerseText:
          'Confie-toi en l’Éternel de tout ton cœur, et ne t’appuie pas sur ta sagesse ; reconnais-le dans toutes tes voies, et il aplanira tes sentiers.',
        biblicalFigureName: 'Joseph (Genèse 41)',
        biblicalFigureStory:
          'Grâce à sa fidélité dans les petites choses et à son écoute de Dieu, Joseph sut préparer des réserves en temps d’abondance pour nourrir des multitudes durant la disette.',
        relationshipWisdom:
          'Fais preuve d’une attention prévenante en pensant aux besoins d’un proche avant même qu’il ne les exprime.',
        workWisdom:
          'Organise calmement tes ressources et ton temps dès aujourd’hui : la bonne gestion apporte une grande paix.',
        gratitudeSeeds: [
          'La promesse de Dieu d’aplanir tes sentiers',
          'Les leçons apprises au fil des expériences passées',
          'La providence fidèle qui prépare chaque saison',
        ],
        peaceTip:
          'Confie à Dieu un point encore flou de ton avenir en disant : « Je Te fais confiance pour la suite. »',
        eveningPrayerTitle: 'Prière sur des sentiers aplanis',
        eveningPrayerBody:
          'Père sage et bon, je reconnais ma dépendance envers Toi dans toutes mes voies. Aplanis mes sentiers demain et accorde-moi un sommeil paisible sous Ta conduite. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Lorsque tu reconnais Dieu dans tes voies, Il aplanit tes sentiers.',
      },
      {
        companionVerseRef: 'Proverbes 15:1',
        companionVerseText:
          'Une réponse douce calme la fureur, mais une parole dure excite la colère.',
        biblicalFigureName: 'Abigaïl (1 Samuel 25)',
        biblicalFigureStory:
          'Par son discernement, sa générosité et ses paroles mesurées, Abigaïl apaisa une vive colère et préserva toute sa maison d’un grand malheur.',
        relationshipWisdom:
          'Choisis volontairement un ton plus bas et plus doux lorsque la tension monte dans une discussion.',
        workWisdom:
          'Un message écrit avec tact et clarté résout plus vite un blocage qu’un reproche sec.',
        gratitudeSeeds: [
          'Le pouvoir apaisant d’une parole douce et réfléchie',
          'Le discernement qui évite bien des regrets',
          'La grâce de Dieu au cœur des relations humaines',
        ],
        peaceTip:
          'Compte lentement jusqu’à cinq avant de répondre lorsqu’une remarque te pique au vif.',
        eveningPrayerTitle: 'Prière pour des paroles sages',
        eveningPrayerBody:
          'Seigneur, pose une garde sur mes lèvres et remplis mon cœur de douceur. Merci pour chaque moment où Ta sagesse m’a guidé aujourd’hui. Accorde-moi une nuit calme et sereine. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La sagesse d’en haut rend tes paroles douces et pleines de paix.',
      },
      {
        companionVerseRef: 'Psaume 119:105',
        companionVerseText:
          'Ta parole est une lampe à mes pieds, et une lumière sur mon sentier.',
        biblicalFigureName: 'Débora (Juges 4)',
        biblicalFigureStory:
          'Assise sous le palmier, Débora écoutait le peuple avec justice et transmettait la parole de Dieu avec courage, apportant quarante années de paix au pays.',
        relationshipWisdom:
          'Écoute les deux côtés d’une histoire avec équité avant de te faire une opinion.',
        workWisdom:
          'Fonde tes décisions sur des faits vérifiés et sur une conscience droite plutôt que sur des rumeurs.',
        gratitudeSeeds: [
          'La Parole de Dieu qui éclaire le pas suivant',
          'Le goût de la justice et de la vérité',
          'La clarté donnée au milieu des choix complexes',
        ],
        peaceTip:
          'Relis lentement un verset de la Parole ce soir pour laisser Sa lumière apaiser ton esprit.',
        eveningPrayerTitle: 'Prière sous la lumière de la Parole',
        eveningPrayerBody:
          'Éternel, merci pour Ta Parole qui éclaire mes pas jour après jour. Même si je ne vois pas tout l’horizon, Ta lampe suffit pour demain. Garde-moi en paix cette nuit. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La Parole de Dieu éclaire paisiblement chacun de tes pas.',
      },
      {
        companionVerseRef: 'Exode 31:3',
        companionVerseText:
          'Je l’ai rempli de l’Esprit de Dieu, de sagesse, d’intelligence, et de savoir pour toutes sortes d’ouvrages.',
        biblicalFigureName: 'Bezaleel (Exode 31)',
        biblicalFigureStory:
          'Dieu remplit Bezaleel de sagesse et de créativité pour façonner de ses mains la beauté du sanctuaire. Chaque talent exercé avec soin honore le Créateur.',
        relationshipWisdom:
          'Apprécie la diversité des dons chez tes proches et encourage chacun dans ce qu’il fait bien.',
        workWisdom:
          'Soigne les détails de ton travail d’aujourd’hui comme un ouvrage précieux offert au Seigneur.',
        gratitudeSeeds: [
          'Les talents créatifs et pratiques que Dieu t’a confiés',
          'La joie d’apprendre et de progresser chaque semaine',
          'La beauté du travail accompli avec soin',
        ],
        peaceTip:
          'Remercie Dieu pour deux habiletés concrètes que tes mains ou ton esprit ont exercées aujourd’hui.',
        eveningPrayerTitle: 'Prière de l’artisan fidèle',
        eveningPrayerBody:
          'Créateur plein de sagesse, merci pour l’intelligence et les habiletés que Tu me confies. Bénis le travail de mes mains aujourd’hui et renouvelle mon inspiration dans le repos de cette nuit. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'L’Esprit de sagesse bénit l’ouvrage de tes mains et ton repos.',
      },
    ],
    love: [
      {
        companionVerseRef: '1 Corinthiens 13:4',
        companionVerseText:
          'La charité est patiente, elle est pleine de bonté ; la charité n’est point envieuse.',
        biblicalFigureName: 'Ruth (Ruth 1)',
        biblicalFigureStory:
          'Par un amour fidèle et désintéressé, Ruth choisit de rester auprès de sa belle-mère Naomi dans l’épreuve, et Dieu bénit magnifiquement sa loyauté.',
        relationshipWisdom:
          'Exprime ta fidélité par un geste simple et concret envers un membre de ta famille aujourd’hui.',
        workWisdom:
          'La loyauté et la bienveillance envers tes collègues bâtissent une confiance que rien ne remplace.',
        gratitudeSeeds: [
          'L’amour patient et fidèle de Dieu envers toi',
          'Les liens familiaux et amicaux qui tiennent bon',
          'La joie d’aimer par des actes simples et vrais',
        ],
        peaceTip:
          'Pense à une personne qui t’est chère et envoie-lui intérieurement une courte prière de bénédiction.',
        eveningPrayerTitle: 'Prière du soir pour un cœur aimant',
        eveningPrayerBody:
          'Dieu d’amour, merci de m’avoir aimé le premier avec une patience infinie. Bénis ma famille, mes amis et chaque personne croisée aujourd’hui. Enveloppe notre nuit de Ta tendresse. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'L’amour patient et fidèle du Seigneur entoure ton foyer ce soir.',
      },
      {
        companionVerseRef: 'Proverbes 17:17',
        companionVerseText:
          'L’ami aime en tout temps, et dans le malheur il se montre un frère.',
        biblicalFigureName: 'Jonathan (1 Samuel 18)',
        biblicalFigureStory:
          'Jonathan aima David sans jalousie et vint fortifier sa confiance en Dieu dans les jours sombres. L’amitié vraie se réjouit du bien de l’autre.',
        relationshipWisdom:
          'Prends des nouvelles d’un ami discret qui traverse peut-être une période silencieuse.',
        workWisdom:
          'Soutiens le travail d’un collègue sans rivalité : le succès partagé honore Dieu et apaise l’équipe.',
        gratitudeSeeds: [
          'Les amis loyaux que Dieu a placés sur ta route',
          'La liberté d’aimer sans envie ni comparaison',
          'Les paroles d’amitié qui fortifient le cœur',
        ],
        peaceTip:
          'Remercie Dieu ce soir en nommant un ou deux amis fidèles qui enrichissent ta vie.',
        eveningPrayerTitle: 'Prière pour l’amitié fidèle',
        eveningPrayerBody:
          'Seigneur Jésus, Toi l’Ami parfait, merci pour les amitiés sincères dans ma vie. Fais de moi un ami loyal et attentif, et veille avec bonté sur tous ceux que j’aime cette nuit. Amen.',
        eveningBlessingLine: 'Le Christ, Ami fidèle, veille sur toi et sur tous ceux que tu aimes.',
      },
      {
        companionVerseRef: 'Luc 10:33',
        companionVerseText:
          'Mais un Samaritain, qui voyageait, étant venu là, fut ému de compassion lorsqu’il le vit.',
        biblicalFigureName: 'Le bon Samaritain (Luc 10)',
        biblicalFigureStory:
          'Sans se hâter ni détourner le regard, le bon Samaritain s’arrêta pour soigner un inconnu blessé. L’amour véritable se reconnaît à la compassion qui passe à l’acte.',
        relationshipWisdom:
          'Regarde autour de toi avec des yeux attentifs : un petit geste d’aide peut alléger grandement la journée d’un voisin.',
        workWisdom:
          'Ne laisse pas la précipitation t’empêcher de remarquer un collègue ou un client en difficulté.',
        gratitudeSeeds: [
          'La compassion concrète reçue de la part d’autrui',
          'La joie discrète de tendre la main à son prochain',
          'La miséricorde de Jésus qui guérit les blessures',
        ],
        peaceTip:
          'Demande à Dieu de garder ton cœur tendre et attentif à ceux que tu rencontreras demain.',
        eveningPrayerTitle: 'Prière pour un cœur compatissant',
        eveningPrayerBody:
          'Père de miséricorde, merci pour les occasions de faire le bien placées sur ma route aujourd’hui. Guéris ceux qui souffrent autour de moi et accorde-nous un sommeil doux cette nuit. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La compassion du Seigneur réchauffe ton cœur et bénit ton repos.',
      },
      {
        companionVerseRef: 'Actes 4:36',
        companionVerseText:
          'Joseph, surnommé par les apôtres Barnabas, ce qui signifie fils d’exhortation.',
        biblicalFigureName: 'Barnabas (Actes 4)',
        biblicalFigureStory:
          'Surnommé « fils d’encouragement », Barnabas sut accueillir Paul quand tous hésitaient encore et redonna sa place à Marc. Croire en quelqu’un au nom du Christ peut transformer une vie.',
        relationshipWisdom:
          'Offre aujourd’hui un mot d’encouragement précis à quelqu’un qui fait des efforts dans l’ombre.',
        workWisdom:
          'Reconnais le progrès d’un apprenti ou d’un collègue : la bienveillance fait grandir toute une équipe.',
        gratitudeSeeds: [
          'Ceux qui ont cru en toi et t’ont encouragé autrefois',
          'La force douce d’une parole bienveillante',
          'La grâce de toujours offrir un nouveau départ',
        ],
        peaceTip:
          'Souris en pensant à une personne que tu pourras encourager dès demain matin.',
        eveningPrayerTitle: 'Prière d’encouragement et de grâce',
        eveningPrayerBody:
          'Seigneur de toute grâce, merci pour ceux qui m’ont soutenu sur mon chemin. Remplis mes paroles de bonté et d’espérance, et garde mon sommeil dans Ta paix cette nuit. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'La grâce qui relève et encourage accompagne ton repos ce soir.',
      },
      {
        companionVerseRef: 'Actes 9:36',
        companionVerseText:
          'Elle faisait beaucoup de bonnes œuvres et d’aumônes.',
        biblicalFigureName: 'Dorcas / Tabitha (Actes 9)',
        biblicalFigureStory:
          'À Joppé, Dorcas cousait des vêtements avec amour pour les veuves et les plus démunis. Ses mains simples ont laissé un témoignage d’amour que toute la communauté chérissait.',
        relationshipWisdom:
          'Un service pratique — préparer un repas, rendre un petit service, prêter un coup de main — parle souvent plus fort que de longs discours.',
        workWisdom:
          'Utilise volontiers une petite part de tes compétences ou de tes ressources pour alléger la charge de quelqu’un.',
        gratitudeSeeds: [
          'La beauté des petits gestes accomplis avec amour',
          'Les mains généreuses qui servent dans la discrétion',
          'L’amour du Christ qui rend précieux chaque acte simple',
        ],
        peaceTip:
          'Remercie Dieu ce soir pour les mains qui ont travaillé et servi autour de toi aujourd’hui.',
        eveningPrayerTitle: 'Prière pour un service rempli d’amour',
        eveningPrayerBody:
          'Père bienveillant, reçois comme une offrande d’amour chaque petit service accompli aujourd’hui. Renouvelle mes forces durant cette nuit afin que mes mains servent avec joie demain. Au nom de Jésus, Amen.',
        eveningBlessingLine: 'Chaque geste d’amour discret est précieux aux yeux du Père.',
      },
    ],
  },
  ru: {
    rest: [
      {
        companionVerseRef: 'Исаия 40:31',
        companionVerseText:
          'А надеющиеся на Господа обновятся в силе: поднимут крылья, как орлы, потекут — и не устанут, пойдут — и не утомятся.',
        biblicalFigureName: 'Илия (3 Царств 19)',
        biblicalFigureStory:
          'Когда Илия в изнеможении уснул под можжевеловым кустом, Господь не стал его упрекать: сначала Он дал ему сон, свежий хлеб и воду. Сегодня Господь предлагает и тебе ту же бережную заботу.',
        relationshipWisdom:
          'Усталость порой невольно делает слова резкими. Сегодня выбирай спокойные, мягкие и искренние ответы.',
        workWisdom:
          'Отпусти стремление сделать всё идеально. Спокойно сосредоточься на одном-двух главных делах, а остальное оставь на завтра.',
        gratitudeSeeds: [
          'Дар жизни и здоровья, поддерживающий тебя сегодня',
          'Надёжное прибежище Божье для уставшего сердца',
          'Близкие люди, которые тихо идут рядом с тобой',
        ],
        peaceTip:
          'Опусти плечи, вдохни на четыре счёта и выдохни на шесть, тихо сказав: «Господи, Ты — мой покой».',
        eveningPrayerTitle: 'Вечерняя молитва о покое',
        eveningPrayerBody:
          'Любящий Отец, отдаю в Твои руки все труды и заботы этого дня. Доверяю Твоей милости и успехи, и усталость. Покрой мой разум и тело глубоким, мирным сном этой ночью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Господь дарует мирный сон тем, кого любит.',
      },
      {
        companionVerseRef: 'Псалом 61:2',
        companionVerseText:
          'Только в Боге успокоивается душа моя: от Него спасение мое.',
        biblicalFigureName: 'Давид-пастух (Псалом 22)',
        biblicalFigureStory:
          'Даже посреди суровой пустыни Давид называл Господа своим Пастырем и находил глубокий покой у тихих вод Его присутствия.',
        relationshipWisdom:
          'Не обязательно соглашаться на каждую просьбу. Доброжелательные границы берегут и твои силы, и добрые отношения.',
        workWisdom:
          'Пройдись десять минут, когда голова устала: короткая передышка возвращает ясность лучше, чем работа через силу.',
        gratitudeSeeds: [
          'Нежная забота Доброго Пастыря об утомлённых',
          'Небольшие минуты тишины и передышки в течение дня',
          'Силы, которые помогли тебе пройти этот день',
        ],
        peaceTip:
          'Закрой глаза, медленно выдохни и повтори трижды: «Господь — Пастырь мой; я ни в чём не буду нуждаться».',
        eveningPrayerTitle: 'Молитва у вод тихих',
        eveningPrayerBody:
          'Добрый Пастырь, благодарю Тебя за то, что Ты вёл меня сегодня. Снимаю накопленное напряжение и принимаю Твой мир этим вечером. Обнови мои тело и душу к завтрашнему дню. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Добрый Пастырь ведёт твою душу к тихим водам этой ночью.',
      },
      {
        companionVerseRef: 'Марка 6:31',
        companionVerseText:
          'Он сказал им: пойдите вы одни в пустынное место и отдохните немного.',
        biblicalFigureName: 'Двенадцать учеников (Марка 6)',
        biblicalFigureStory:
          'Когда ученики вернулись из служения уставшими и не успели даже поесть, Иисус не стал поручать им новые дела, а пригласил уединиться и отдохнуть.',
        relationshipWisdom:
          'В усталости простая фраза «давай отдохнём сегодня и спокойно поговорим завтра» бережёт тепло и доверие.',
        workWisdom:
          'Заверши сегодня одну действительно важную задачу и спокойно позволь себе перенести второстепенное на завтра.',
        gratitudeSeeds: [
          'Заботливый Спаситель, Сам зовущий нас к отдыху',
          'Уютный дом и тихий уголок в конце дня',
          'Понимание Господа к каждому твоему старанию',
        ],
        peaceTip:
          'Мягко прикрой закрытые глаза тёплыми ладонями на десять секунд и поблагодари Бога за дар отдыха.',
        eveningPrayerTitle: 'Молитва в покое Христовом',
        eveningPrayerBody:
          'Милосердный Иисус, складываю сегодня все суетные мысли у Твоих ног. Отдаю Тебе незавершённые планы и усталость. Восстанови меня во сне Своей благодатью. Во имя Твоё, аминь.',
        eveningBlessingLine: 'Сам Иисус приглашает тебя сегодня к глубокому и целебному отдыху.',
      },
      {
        companionVerseRef: 'Псалом 54:23',
        companionVerseText:
          'Возложи на Господа заботы твои, и Он поддержит тебя. Никогда не даст Он поколебаться праведнику.',
        biblicalFigureName: 'Анна (1 Царств 1)',
        biblicalFigureStory:
          'Излив перед Господом всё своё сердце без утайки, Анна ушла с миром, и лицо её уже не было печальным.',
        relationshipWisdom:
          'Поделись частью своих переживаний с надёжным другом или близким, не пытаясь нести всё молча в одиночку.',
        workWisdom:
          'Добросовестно сделай свою часть дела, а итог, который не в твоей власти, спокойно доверь Богу.',
        gratitudeSeeds: [
          'Верный Господь, Который слышит и поддерживает',
          'Облегчение сердца после искренней молитвы',
          'Благодать, удержавшая тебя на ногах сегодня',
        ],
        peaceTip:
          'Положи ладонь на сердце и тихо скажи: «Господи, я возлагаю эту заботу на Тебя».',
        eveningPrayerTitle: 'Молитва освобождения от бремени',
        eveningPrayerBody:
          'Верный Отец, передаю в Твои руки каждую тяжёлую мысль этого дня. Поддержи меня Своей силой и даруй уснуть с лёгким и доверчивым сердцем. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Каждая забота, отданная Богу, освобождает место для мирного сна.',
      },
      {
        companionVerseRef: 'Иеремия 31:25',
        companionVerseText:
          'Ибо Я напою душу утомленную и насыщу всякую душу скорбящую.',
        biblicalFigureName: 'Иаков (Бытие 28)',
        biblicalFigureStory:
          'Даже ночуя на чужбине с камнем под головой, Иаков услышал обетование Божье: «Вот, Я с тобою, и сохраню тебя везде, куда ты ни пойдёшь».',
        relationshipWisdom:
          'Когда близкий человек выбился из сил, подари ему тёплое присутствие и слова «ты так много трудился» вместо долгих советов.',
        workWisdom:
          'В дни нехватки сил занимайся простыми делами, а сложные решения перенеси на более свежий час.',
        gratitudeSeeds: [
          'Обетование Божье освежить утомлённую душу',
          'Его верное присутствие, куда бы ты ни шёл',
          'Новая милость, ожидающая тебя уже завтра утром',
        ],
        peaceTip:
          'Умываясь вечером, представь, как тёплая вода смывает напряжение дня, и прими тишину.',
        eveningPrayerTitle: 'Молитва об обновлении души',
        eveningPrayerBody:
          'Бог всякого утешения, приношу к Тебе сегодня свой уставший ум и тело. Исполни Своё доброе слово и освежи мою душу, пока я отдыхаю под Твоим покровом. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Нежная милость Божья обновляет твою душу в тишине этой ночи.',
      },
    ],
    joy: [
      {
        companionVerseRef: 'Неемия 8:10',
        companionVerseText:
          'Не печальтесь, потому что радость пред Господом — подкрепление для вас.',
        biblicalFigureName: 'Мариам (Исход 15)',
        biblicalFigureStory:
          'На берегу спасённого народа Мариам взяла тимпан и повела всех в благодарственной песне. Радость о Божьей верности укрепляет сердце на весь предстоящий путь.',
        relationshipWisdom:
          'Радость умножается, когда ею делятся. Подари сегодня тёплое приветствие и искреннюю похвалу.',
        workWisdom:
          'Благодарность превращает привычный труд в осмысленное служение. Начни дела с признательным сердцем.',
        gratitudeSeeds: [
          'Светлые минуты улыбок и тепла, подаренные сегодня',
          'Неизменная верность Господа до нынешнего дня',
          'Хлеб насущный и простые радости твоего стола',
        ],
        peaceTip:
          'Остановись на десять секунд посреди доброго момента и прошепчи: «Господи, всё это — Твоя благодать».',
        eveningPrayerTitle: 'Вечерняя молитва благодарности',
        eveningPrayerBody:
          'Отец всякой радости, благодарю Тебя за улыбки и добрые дары этого дня. Пусть разделённое тепло прославит Твоё имя. Наполни мою ночь благодарностью и разбуди завтра с радостью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Благодарный вечер открывает сердце для завтрашних благословений.',
      },
      {
        companionVerseRef: 'Псалом 117:24',
        companionVerseText:
          'Сей день сотворил Господь: возрадуемся и возвеселимся в оный!',
        biblicalFigureName: 'Павел и Сила (Деяния 16)',
        biblicalFigureStory:
          'Даже в полночь посреди тяжёлого испытания Павел и Сила молились и воспевали Бога, показывая, что подлинная радость рождается от Божьей верности.',
        relationshipWisdom:
          'Откликнись на небольшое доброе дело сегодня широкой улыбкой и скажи, как сильно оно украсило твой день.',
        workWisdom:
          'Взгляд на свою работу или учёбу как на помощь людям наполняет будни тихой радостью.',
        gratitudeSeeds: [
          'Этот новый день, сотворённый рукой Господа',
          'Добрые улыбки и смех, разделённые сегодня',
          'Вера, способная благодарить в любую пору',
        ],
        peaceTip:
          'Загни на пальцах три конкретных повода для благодарности вокруг тебя и назови их вслух.',
        eveningPrayerTitle: 'Молитва за дар сегодняшнего дня',
        eveningPrayerBody:
          'Благой Отец, спасибо за то, что Ты сотворил этот день и наполнил его простыми радостями. Пусть признательность хранит моё сердце этой ночью, а утро начнётся с улыбки. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Сегодняшняя благодарность расцветёт новой радостью завтра утром.',
      },
      {
        companionVerseRef: 'Притчи 17:22',
        companionVerseText:
          'Веселое сердце благотворно, как врачевство, а унылый дух сушит кости.',
        biblicalFigureName: 'Сарра (Бытие 21)',
        biblicalFigureStory:
          'После долгих лет ожидания Сарра обняла сына Исаака (чьё имя означает «смех») и возрадовалась, что Господь вернул светлую радость в её дом.',
        relationshipWisdom:
          'Доброе слово или тёплая безобидная шутка способны мгновенно смягчить напряжённую обстановку.',
        workWisdom:
          'Расслабь лицо и слегка улыбнись перед трудной задачей: светлому уму легче находить верные решения.',
        gratitudeSeeds: [
          'Чистая радость, исцеляющая и согревающая душу',
          'Верность Божья даже после долгого ожидания',
          'Дорогие люди, с которыми можно разделить счастливые мгновения',
        ],
        peaceTip:
          'Сохрани мягкую улыбку на лице на десять секунд, благодаря Господа за добро, которое Он готовит.',
        eveningPrayerTitle: 'Молитва весёлого сердца',
        eveningPrayerBody:
          'Бог радости, благодарю за каждую улыбку и светлый миг этого дня. Очисти сердце от уныния и даруй уснуть с лёгкой и признательной душой. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Радостное и благодарное сердце бережно хранит твой ночной покой.',
      },
      {
        companionVerseRef: '1 Фессалоникийцам 5:16-18',
        companionVerseText:
          'Всегда радуйтесь. Непрестанно молитесь. За все благодарите.',
        biblicalFigureName: 'Аввакум (Аввакум 3)',
        biblicalFigureStory:
          'Даже когда поля казались пустыми, Аввакум решил радоваться о Господе, Боге спасения своего, обретя радость, которая сильнее любых обстоятельств.',
        relationshipWisdom:
          'Поблагодари близкого человека за повседневную заботу, которая обычно остаётся незаметной.',
        workWisdom:
          'Если дело движется медленно, подумай, какое доброе терпение или мастерство Господь сейчас в тебе взращивает.',
        gratitudeSeeds: [
          'Твёрдая радость, не зависящая от перемен погоды и дел',
          'Ежедневное пропитание и незаметные милости',
          'Открытое общение с Богом в молитве в любой миг',
        ],
        peaceTip:
          'Сохрани в памяти один светлый эпизод сегодняшнего дня, как дорогую семейную фотографию.',
        eveningPrayerTitle: 'Молитва благодарения за всё',
        eveningPrayerBody:
          'Верный Господь, благодарю Тебя не только за удавшиеся дела, но и за Твоё присутствие в каждой мелочи дня. Сохрани моё сердце в светлой радости этой ночью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Радость, рождённая в Господе, остаётся крепкой до самого рассвета.',
      },
      {
        companionVerseRef: 'Луки 1:46-47',
        companionVerseText:
          'Величит душа Моя Господа, и возрадовался дух Мой о Боге, Спасителе Моем.',
        biblicalFigureName: 'Елисавета (Луки 1)',
        biblicalFigureStory:
          'Приняв Марию в своём доме, Елисавета исполнилась радости и громко благословила Бога. Умение радоваться тому, что Господь творит для других, наполняет светом и наш собственный дом.',
        relationshipWisdom:
          'Искренне порадуйся доброй вести друга или коллеги — чистая радость сближает сердца.',
        workWisdom:
          'Начни главное дело дня с короткого «спасибо, Господи» за способности, которые Он тебе доверил.',
        gratitudeSeeds: [
          'Добрые вести, радующие твоих родных и друзей',
          'Красота песнопений и слов надежды',
          'Живое присутствие Спасителя в твоём доме',
        ],
        peaceTip:
          'Тихо напей любимую мелодию хвалы или благодарности, чтобы на сердце стало светлее.',
        eveningPrayerTitle: 'Вечерняя молитва хвалы',
        eveningPrayerBody:
          'Душа моя величает Тебя, Господи, за все тихие чудеса сегодняшнего дня. Спасибо за радость, согревающую мой дом. Даруй мне светлую и мирную ночь. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Вечерняя хвала наполняет твой дом тихим светом и миром до утра.',
      },
    ],
    peace: [
      {
        companionVerseRef: 'Иоанна 14:27',
        companionVerseText:
          'Мир оставляю вам, мир Мой даю вам; не так, как мир дает, Я даю вам. Да не смущается сердце ваше и да не устрашается.',
        biblicalFigureName: 'Даниил (Даниил 6)',
        biblicalFigureStory:
          'Даже перед лицом грозного испытания Даниил сохранил спокойствие и продолжал молиться трижды в день у открытого окна. Мир Божий хранит душу твёрдой среди любого шума.',
        relationshipWisdom:
          'Тихий и мягкий голос успокаивает напряжение гораздо быстрее, чем долгие поспешные доводы.',
        workWisdom:
          'Когда наваливается сразу несколько срочных дел, сделай спокойный вдох и разбери их по очереди.',
        gratitudeSeeds: [
          'Мир Христов, превосходящий тревоги этого мира',
          'Драгоценная тишина ежедневной молитвы',
          'Невидимая охрана Божья над твоим днём',
        ],
        peaceTip:
          'Расслабь кисти рук и челюсти, тихо повторяя: «Иисус даёт мне Свой мир прямо сейчас».',
        eveningPrayerTitle: 'Молитва о мире Христовом',
        eveningPrayerBody:
          'Князь мира, утишь во мне всякую суету уходящего дня. Пусть Твой Дух охраняет мои мысли и мой дом в эту ночь. Я засыпаю с полным доверием Тебе. Аминь.',
        eveningBlessingLine: 'Мир Иисуса бережно хранит твоё сердце и твои мысли этой ночью.',
      },
      {
        companionVerseRef: 'Филиппийцам 4:6-7',
        companionVerseText:
          'Не заботьтесь ни о чем, но всегда в молитве и прошении с благодарением открывайте свои желания пред Богом.',
        biblicalFigureName: 'Мария из Вифании (Луки 10)',
        biblicalFigureStory:
          'Пока дом был полон хлопот, Мария спокойно села у ног Иисуса, чтобы слушать Его слово, избрав благую часть, которая не отнимется у неё.',
        relationshipWisdom:
          'Удели время тому, чтобы выслушать собеседника до конца, не готовя заранее возражений: так рождается мир.',
        workWisdom:
          'Превращай каждую рабочую тревогу в короткую конкретную молитву вместо того, чтобы прокручивать её в уме.',
        gratitudeSeeds: [
          'Тихие минуты покоя у ног Господа',
          'Свобода открывать Богу каждую нужду',
          'Отношения, наполненные вниманием и кротостью',
        ],
        peaceTip:
          'Отложи на две минуты все экраны, чтобы просто спокойно подышать и побыть в тишине перед Богом.',
        eveningPrayerTitle: 'Молитва у ног Господа',
        eveningPrayerBody:
          'Господи Иисусе, оставляю дневную суету, чтобы тихо побыть у Твоих ног. Отдаю Тебе все тревоги с благодарностью и принимаю Твой мир, который превыше всякого ума. Аминь.',
        eveningBlessingLine: 'Мир Божий хранит твоё сердце выше всякой тревоги.',
      },
      {
        companionVerseRef: 'Псалом 4:9',
        companionVerseText:
          'Спокойно ложусь я и сплю, ибо Ты, Господи, един даешь мне жить в безопасности.',
        biblicalFigureName: 'Симеон (Луки 2)',
        biblicalFigureStory:
          'После целой жизни терпеливого ожидания Симеон взял на руки Младенца Иисуса и сказал: «Ныне отпускаешь раба Твоего, Владыко, по слову Твоему, с миром».',
        relationshipWisdom:
          'Не оставляй мелкое недоразумение тянуться до ночи: одно тёплое слово быстро возвращает дому тишину.',
        workWisdom:
          'Двигайся ровным шагом, не поддаваясь чужой спешке: спокойное постоянство приносит надёжный плод.',
        gratitudeSeeds: [
          'Мирная безопасность, которую Господь даёт твоему дому',
          'Верность Его обетований сквозь годы',
          'Тихая и чистая совесть в конце дня',
        ],
        peaceTip:
          'Огляди вечером свою комнату и поблагодари Господа за мир под твоим кровом.',
        eveningPrayerTitle: 'Молитва о безопасном сне',
        eveningPrayerBody:
          'Господи, моё прибежище, спасибо, что Ты хранишь мой дом днём и ночью. Ложусь с миром, зная, что Твоя рука бережёт меня во сне. Благослови всех моих близких этой ночью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Сам Господь хранит твою безопасность и тихий сон этой ночью.',
      },
      {
        companionVerseRef: 'Исаия 26:3',
        companionVerseText:
          'Твердого духом Ты хранишь в совершенном мире, ибо на Тебя уповает он.',
        biblicalFigureName: 'Исаак (Бытие 26)',
        biblicalFigureStory:
          'Когда соседи спорили с ним из-за колодцев, Исаак выбирал мир вместо ссоры и копал дальше, пока Господь не открыл для него широкий простор покоя.',
        relationshipWisdom:
          'Умение выбрать мир вместо желания оставить последнее слово за собой говорит о подлинной внутренней силе.',
        workWisdom:
          'Если одна дверь закрылась или случилась задержка, сохраняй покой: Господь умеет открыть более верный путь.',
        gratitudeSeeds: [
          'Совершенный мир, дарованный уповающему сердцу',
          'Кроткая мудрость, отводящая напрасные споры',
          'Новый простор, который Господь готовит впереди',
        ],
        peaceTip:
          'Когда мысли начинают метаться, медленно повтори: «Господи, я утверждаю свои мысли на Тебе».',
        eveningPrayerTitle: 'Молитва твёрдого в Боге сердца',
        eveningPrayerBody:
          'Бог мира, утверди мои помышления в Тебе этим вечером. Освободи меня от желания всё удержать под контролем и даруй кроткое сердце, готовое принять Твой покой. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Господь хранит в совершенном мире сердце, уповающее на Него.',
      },
      {
        companionVerseRef: 'Псалом 28:11',
        companionVerseText:
          'Господь даст силу народу Своему, Господь благословит народ Свой миром.',
        biblicalFigureName: 'Пётр (Деяния 12)',
        biblicalFigureStory:
          'Накануне тревожного дня Пётр спал настолько спокойно, что посланному Богом ангелу пришлось разбудить его. Полное упование на Господа дарит удивительный покой.',
        relationshipWisdom:
          'Подари близким спокойное и светлое лицо: внутренний мир передаётся окружающим и согревает весь дом.',
        workWisdom:
          'Добросовестно завершив рабочий день, мысленно закрой дела и с миром доверь остальное Господу.',
        gratitudeSeeds: [
          'Мир, который не уходит даже в неясные дни',
          'Тихие молитвы церкви и любящих тебя людей',
          'Кроткая сила, которую Господь обновляет незаметно',
        ],
        peaceTip:
          'Сделай глоток тёплой воды не спеша, мысленно передавая Богу всё, что остаётся на завтра.',
        eveningPrayerTitle: 'Молитва мирного упования',
        eveningPrayerBody:
          'Всемогущий Господь, Ты не дремлешь и не спишь. Вверяю Тебе завтрашний день и успокаиваюсь в Твоём мире, как дитя. Храни меня до самого утра. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Под верным взглядом Господа твой ночной покой надёжно сохранён.',
      },
    ],
    courage: [
      {
        companionVerseRef: 'Иисус Навин 1:9',
        companionVerseText:
          'Вот Я повелеваю тебе: будь тверд и мужествен, не страшись и не ужасайся; ибо с тобою Господь, Бог твой, везде, куда ни пойдешь.',
        biblicalFigureName: 'Иисус Навин (Иисус Навин 1)',
        biblicalFigureStory:
          'Призванный вести народ в незнакомую землю, Иисус Навин получил главное основание мужества: не человеческую безупречность, а неизменное присутствие Самого Бога.',
        relationshipWisdom:
          'Сделай смелый и добрый первый шаг навстречу человеку, с которым давно остыло общение.',
        workWisdom:
          'Начни сегодня именно с того дела, которое больше всего смущает: первый шаг снимает половину тревоги.',
        gratitudeSeeds: [
          'Обетование Божье быть с тобой везде, куда ты пойдёшь',
          'Прошлые трудности, которые Его благодать помогла пройти',
          'Свежие силы, данные именно на сегодняшний шаг',
        ],
        peaceTip:
          'Расправь плечи, глубоко вдохни и скажи с твёрдостью: «Господь идёт со мной сегодня».',
        eveningPrayerTitle: 'Вечерняя молитва о мужестве',
        eveningPrayerBody:
          'Сильный и верный Бог, благодарю, что Ты шёл рядом со мной в каждом испытании этого дня. Укрепи моё сердце во сне, чтобы завтра я шагал вперёд без страха. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Господь, Бог твой, пребывает с тобой во всяком добром начинании.',
      },
      {
        companionVerseRef: 'Есфирь 4:14',
        companionVerseText:
          'И кто знает, не для такого ли времени ты и достигла достоинства царского?',
        biblicalFigureName: 'Есфирь (Есфирь 4)',
        biblicalFigureStory:
          'В решающий час Есфирь попросила народ помолиться вместе с ней, а затем выступила спокойно и с достоинством. Подлинное мужество соединяет смиренную молитву с верным поступком.',
        relationshipWisdom:
          'Скажи мягкое, но честное слово в защиту того, кто сегодня нуждается в поддержке.',
        workWisdom:
          'Не преуменьшай значения того места, где поставил тебя Господь: твоя верность там приносит настоящий плод.',
        gratitudeSeeds: [
          'Особое призвание, доверенное тебе в нынешнее время',
          'Ценная поддержка тех, кто молится о тебе',
          'Спокойная смелость, рождающаяся из молитвы',
        ],
        peaceTip:
          'Перед важным решением помолись тридцать секунд в тишине, а затем действуй спокойно и ясно.',
        eveningPrayerTitle: 'Молитва верного мужества',
        eveningPrayerBody:
          'Владыка Господь, благодарю за место и служение, которое Ты доверяешь мне сегодня. Даруй мне смиренное, ясное и мужественное сердце на завтрашний день. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Господь с благодатью укрепляет тебя именно для этого времени.',
      },
      {
        companionVerseRef: 'Судьи 6:12',
        companionVerseText:
          'И явился ему Ангел Господень и сказал ему: Господь с тобою, муж сильный!',
        biblicalFigureName: 'Гедеон (Судьи 6)',
        biblicalFigureStory:
          'Когда Гедеон считал себя слабым и незначительным, Господь уже назвал его сильным, потому что Божьего присутствия было довольно для всякого дела.',
        relationshipWisdom:
          'Поддержи сегодня того, кто сомневается в себе, назвав одно настоящее доброе качество, которое ты в нём видишь.',
        workWisdom:
          'Даже если твои средства кажутся скромными, трудись с верой: Господь умеет умножать вверенное Ему малое.',
        gratitudeSeeds: [
          'Полный надежды взгляд Господа на твою жизнь',
          'Его сила, совершающаяся в нашей немощи',
          'Каждый малый шаг, сделанный с верой сегодня',
        ],
        peaceTip:
          'Замени сомнение простыми словами: «Господь видит во мне больше силы, чем я сам ощущаю сейчас».',
        eveningPrayerTitle: 'Молитва об обновлении сил',
        eveningPrayerBody:
          'Господи, даже когда задача кажется мне великой, я знаю, что Твоя сила рядом. Благослови мой вечерний покой и утверди моё доверие Тебе. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Сила Господня бережно совершается там, где ты чувствуешь слабость.',
      },
      {
        companionVerseRef: 'Неемия 4:14',
        companionVerseText:
          'Не бойтесь их; помните Господа великого и страшного.',
        biblicalFigureName: 'Неемия (Неемия 4)',
        biblicalFigureStory:
          'Несмотря на насмешки и усталость при восстановлении стен, Неемия не сводил глаз с Господа и продолжал трудиться камень за камнем до полного завершения дела.',
        relationshipWisdom:
          'Не позволяй чьему-то холодному слову погасить твою доброту: оставайся твёрдым в мире и терпении.',
        workWisdom:
          'Клади камень за камнем в порученном тебе деле, не отвлекаясь на лишний шум вокруг.',
        gratitudeSeeds: [
          'Величие Господа, стоящего выше любых преград',
          'Радость терпеливо созидать доброе дело',
          'Стойкость, обновляемая изо дня в день',
        ],
        peaceTip:
          'Когда дело кажется огромным, смотри только на один следующий шаг, который нужно сделать сейчас.',
        eveningPrayerTitle: 'Молитва о стойкости',
        eveningPrayerBody:
          'Господи великий и верный, благодарю, что Ты помог мне выстоять сегодня. Охрани труд моих рук и даруй крепкий сон, чтобы завтра с радостью продолжить путь. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Твоё верное усердие приносит прочный плод пред очами Божьими.',
      },
      {
        companionVerseRef: '2 Тимофею 1:7',
        companionVerseText:
          'Ибо дал нам Бог духа не боязни, но силы и любви и целомудрия.',
        biblicalFigureName: 'Халев (Числа 14)',
        biblicalFigureStory:
          'Там, где другие видели лишь великанов, Халев всем сердцем положился на слово Господа и сохранил живую, смелую веру до самой старости.',
        relationshipWisdom:
          'Внеси сегодня светлое слово надежды в разговор, где накопилась тревога.',
        workWisdom:
          'Смотри на добрые возможности, которые открывает Бог, а не только на высоту преград.',
        gratitudeSeeds: [
          'Дух силы, любви и трезвомыслия, данный Богом',
          'Живая надежда, сохраняющая сердце молодым',
          'Верность Господня, которая никогда не слабеет',
        ],
        peaceTip:
          'Вспомни одно библейское обетование, которое тебя ободряет, и сохрани его в сердце на весь вечер.',
        eveningPrayerTitle: 'Молитва уверенного сердца',
        eveningPrayerBody:
          'Небесный Отец, наполни моё сердце Твоим Духом силы, любви и здравого ума. Развей всякую робость этим вечером и подари мирную, спокойную ночь. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Дух силы, любви и мудрости бережно охраняет твой покой.',
      },
    ],
    wisdom: [
      {
        companionVerseRef: 'Иакова 1:5',
        companionVerseText:
          'Если же у кого из вас недостает мудрости, да просит у Бога, дающего всем просто и без упреков, — и дастся ему.',
        biblicalFigureName: 'Соломон (3 Царств 3)',
        biblicalFigureStory:
          'Вместо богатства или славы Соломон попросил у Господа разумное сердце, способное различать добро и зло. Господь с радостью отвечает на такую молитву.',
        relationshipWisdom:
          'Попроси мудрости прежде, чем отвечать на непростой вопрос: верное слово вовремя дороже золота.',
        workWisdom:
          'Удели пять минут спокойному взгляду со стороны, чтобы убедиться, что силы идут на действительно главное.',
        gratitudeSeeds: [
          'Щедрость Бога, дающего мудрость просто и без упрёков',
          'Добрые советы разумных людей рядом с тобой',
          'Ясность ума, направляющая повседневные решения',
        ],
        peaceTip:
          'Перед трудным выбором запиши две строки на листке и просто попроси: «Господи, покажи мне верный путь».',
        eveningPrayerTitle: 'Вечерняя молитва о мудрости',
        eveningPrayerBody:
          'Бог всякой премудрости, благодарю за свет, который Ты давал мне сегодня. Очисти мои мысли за ночь и даруй внимательное, мудрое сердце для завтрашних решений. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Господь мягко освещает твои шаги Своей верной мудростью.',
      },
      {
        companionVerseRef: 'Притчи 3:5-6',
        companionVerseText:
          'Надейся на Господа всем сердцем твоим, и не полагайся на разум твой. Во всех путях твоих познавай Его, и Он направит стези твои.',
        biblicalFigureName: 'Иосиф (Бытие 41)',
        biblicalFigureStory:
          'Благодаря верности в малом и чуткости к Богу Иосиф сумел мудро распорядиться годами изобилия, чтобы сохранить жизнь множеству людей во время голода.',
        relationshipWisdom:
          'Прояви заботливую предусмотрительность, подумав о нуждах близкого ещё до того, как он попросит.',
        workWisdom:
          'Спокойно наведи порядок во времени и расходах сегодня: разумное ведение дел приносит глубокий мир.',
        gratitudeSeeds: [
          'Обетование Господа направлять твои стези',
          'Уроки мудрости, собранные из прожитого опыта',
          'Верный Промысл, готовящий каждое время жизни',
        ],
        peaceTip:
          'Доверь Богу один пока неясный вопрос будущего словами: «Господи, я полагаюсь на Тебя в этом».',
        eveningPrayerTitle: 'Молитва о прямых стезях',
        eveningPrayerBody:
          'Мудрый и благой Отец, признаю свою нужду в Тебе на всех моих путях. Направь мои шаги завтра и подари спокойный сон под Твоим руководством. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Когда ты познаёшь Господа во всех путях, Он Сам направляет твои шаги.',
      },
      {
        companionVerseRef: 'Притчи 15:1',
        companionVerseText:
          'Кроткий ответ отвращает гнев, а оскорбительное слово возбуждает ярость.',
        biblicalFigureName: 'Авигея (1 Царств 25)',
        biblicalFigureStory:
          'Своей рассудительностью, щедростью и взвешенными словами Авигея укротила сильный гнев и уберегла весь свой дом от большой беды.',
        relationshipWisdom:
          'Осознанно говори чуть тише и мягче, когда в беседе начинает нарастать напряжение.',
        workWisdom:
          'Письмо, написанное с тактом и ясностью, снимает трудность быстрее, чем резкое замечание.',
        gratitudeSeeds: [
          'Умиротворяющая сила кроткого и вдумчивого слова',
          'Рассудительность, уберегающая от лишних сожалений',
          'Благодать Божья в человеческом общении',
        ],
        peaceTip:
          'Медленно сосчитай до пяти перед ответом, если чьё-то слово задело тебя за живое.',
        eveningPrayerTitle: 'Молитва о мудрых словах',
        eveningPrayerBody:
          'Господи, положи охрану устам моим и наполни сердце кротостью. Благодарю за каждый миг, когда Твоя мудрость вела меня сегодня. Даруй мне тихую и мирную ночь. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Мудрость свыше делает твои слова кроткими и приносящими мир.',
      },
      {
        companionVerseRef: 'Псалом 118:105',
        companionVerseText:
          'Слово Твое — светильник ноге моей и свет стезе моей.',
        biblicalFigureName: 'Девора (Судьи 4)',
        biblicalFigureStory:
          'Сидя под пальмой, Девора справедливо выслушивала народ и смело передавала слово Господа, принеся земле сорок лет мира.',
        relationshipWisdom:
          'Выслушай обе стороны честно и спокойно, прежде чем составлять собственное суждение.',
        workWisdom:
          'Строй решения на проверенных фактах и чистой совести, а не на догадках и слухах.',
        gratitudeSeeds: [
          'Слово Божье, освещающее следующий шаг пути',
          'Любовь к правде, честности и справедливости',
          'Ясность, даруемая посреди сложных выборов',
        ],
        peaceTip:
          'Перечитай вечером не спеша один стих Писания, позволяя его свету успокоить разум.',
        eveningPrayerTitle: 'Молитва при свете Слова',
        eveningPrayerBody:
          'Господи, благодарю за Твоё Слово, которое освещает мои шаги день за днём. Даже если не виден весь горизонт, Твоего светильника довольно на завтра. Сохрани меня в мире этой ночью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Слово Божье мягко освещает каждый твой шаг и хранит покой.',
      },
      {
        companionVerseRef: 'Исход 31:3',
        companionVerseText:
          'И Я исполнил его Духом Божиим, мудростью, разумением, ведением и всяким искусством.',
        biblicalFigureName: 'Веселеил (Исход 31)',
        biblicalFigureStory:
          'Господь исполнил Веселеила мудростью и мастерством, чтобы его руки создали красоту скинии. Всякое ремесло, исполненное с любовью, прославляет Творца.',
        relationshipWisdom:
          'Цени разнообразие даров у своих близких и с теплом поддерживай каждого в том, что у него получается.',
        workWisdom:
          'Отнесись с вниманием к деталям сегодняшней работы, как к доброму дару, принесённому Господу.',
        gratitudeSeeds: [
          'Творческие и практические способности, данные Богом',
          'Радость учиться и расти в деле каждую неделю',
          'Красота труда, исполненного с усердием и душой',
        ],
        peaceTip:
          'Поблагодари Господа за два конкретных умения, которыми твои руки или ум послужили сегодня.',
        eveningPrayerTitle: 'Молитва верного мастера',
        eveningPrayerBody:
          'Мудрый Творец, благодарю за разум и умения, которые Ты мне вверяешь. Благослови сегодняшний труд моих рук и обнови моё вдохновение в ночном покое. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Дух премудрости благословляет труд твоих рук и твой ночной отдых.',
      },
    ],
    love: [
      {
        companionVerseRef: '1 Коринфянам 13:4',
        companionVerseText:
          'Любовь долготерпит, милосердствует, любовь не завидует.',
        biblicalFigureName: 'Руфь (Руфь 1)',
        biblicalFigureStory:
          'Из верной и бескорыстной любви Руфь осталась рядом со свекровью Ноеминью в трудное время, и Господь щедро благословил её преданность.',
        relationshipWisdom:
          'Вырази свою верность простым, живым поступком заботы о ком-то из домашних сегодня.',
        workWisdom:
          'Надёжность и доброжелательность к коллегам создают доверие, которое ничем не заменить.',
        gratitudeSeeds: [
          'Долготерпеливая и верная любовь Бога к тебе',
          'Семейные и дружеские узы, выдержавшие время',
          'Радость любить простыми и настоящими делами',
        ],
        peaceTip:
          'Вспомни дорогого тебе человека и мысленно пошли ему короткую молитву благословения.',
        eveningPrayerTitle: 'Вечерняя молитва о любящем сердце',
        eveningPrayerBody:
          'Бог любви, спасибо, что Ты первым возлюбил меня с неизмеримым терпением. Благослови мою семью, друзей и каждого, кого я встретил сегодня. Окутай нашу ночь Твоей нежностью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Терпеливая и верная любовь Господа окружает твой дом этим вечером.',
      },
      {
        companionVerseRef: 'Притчи 17:17',
        companionVerseText:
          'Друг любит во всякое время и, как брат, явится во время несчастья.',
        biblicalFigureName: 'Ионафан (1 Царств 18)',
        biblicalFigureStory:
          'Ионафан полюбил Давида без тени зависти и пришёл укрепить его упование на Бога в тяжёлые дни. Истинная дружба радуется благу другого.',
        relationshipWisdom:
          'Напиши или позвони тихому другу, который, возможно, сейчас переживает непростую пору в одиночестве.',
        workWisdom:
          'Поддержи дело коллеги без соперничества: общий успех прославляет Бога и приносит мир коллективу.',
        gratitudeSeeds: [
          'Верные друзья, которых Господь подарил на твоём пути',
          'Свобода любить без зависти и сравнения',
          'Дружеские слова, укрепляющие сердце',
        ],
        peaceTip:
          'Поблагодари Бога этим вечером, назвав по имени одного-двух верных друзей.',
        eveningPrayerTitle: 'Молитва о верной дружбе',
        eveningPrayerBody:
          'Господи Иисусе, Совершенный Друг, благодарю за искреннюю дружбу в моей жизни. Сделай меня верным и чутким другом и с милостью храни всех моих любимых этой ночью. Аминь.',
        eveningBlessingLine: 'Христос, Верный Друг, бережёт тебя и всех, кто дорог твоему сердцу.',
      },
      {
        companionVerseRef: 'Луки 10:33',
        companionVerseText:
          'Самарянин же некто, проезжая, нашел на него и, увидев его, сжалился.',
        biblicalFigureName: 'Добрый самарянин (Луки 10)',
        biblicalFigureStory:
          'Не спеша мимо и не отводя взгляда, добрый самарянин остановился, чтобы помочь раненому незнакомцу. Настоящая любовь узнаётся по милосердию на деле.',
        relationshipWisdom:
          'Смотри вокруг внимательными глазами: небольшое участие способно сильно облегчить день твоего ближнего.',
        workWisdom:
          'Не позволяй спешке помешать тебе заметить коллегу или клиента, которому сейчас тяжело.',
        gratitudeSeeds: [
          'Живое милосердие, которое другие проявляли к тебе',
          'Тихая радость протянуть руку помощи ближнему',
          'Сострадание Иисуса, исцеляющее душевные раны',
        ],
        peaceTip:
          'Попроси Бога сохранить твоё сердце чутким и открытым к людям, которых встретишь завтра.',
        eveningPrayerTitle: 'Молитва о милосердном сердце',
        eveningPrayerBody:
          'Отец милосердия, благодарю за возможности делать добро, которые Ты дал мне сегодня. Исцели страждущих вокруг меня и подари всем нам мирный сон этой ночью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Сострадание Господне согревает твоё сердце и благословляет твой отдых.',
      },
      {
        companionVerseRef: 'Деяния 4:36',
        companionVerseText:
          'Иосия, прозванный от Апостолов Варнавою, что значит — сын утешения.',
        biblicalFigureName: 'Варнава (Деяния 4)',
        biblicalFigureStory:
          'Прозванный «сыном утешения», Варнава поддержал Павла, когда все ещё сомневались, и дал новый шанс Марку. Вера в человека во имя Христа способна переменить его жизнь.',
        relationshipWisdom:
          'Подари сегодня конкретное слово ободрения человеку, который незаметно и честно старается.',
        workWisdom:
          'Замечай успехи новичка или коллеги: доброе признание помогает расти всей команде.',
        gratitudeSeeds: [
          'Люди, которые когда-то поверили в тебя и ободрили',
          'Тихая сила доброго и своевременного слова',
          'Благодать всегда открывать пространство для нового начала',
        ],
        peaceTip:
          'Улыбнись, подумав о человеке, которого ты сможешь ободрить уже завтра утром.',
        eveningPrayerTitle: 'Молитва утешения и благодати',
        eveningPrayerBody:
          'Господь всякой благодати, благодарю за всех, кто поддерживал меня на пути. Наполни мои слова добротой и надеждой и сохрани мой сон в Твоём мире этой ночью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Благодать, поднимающая и утешающая, сопровождает твой отдых сегодня.',
      },
      {
        companionVerseRef: 'Деяния 9:36',
        companionVerseText:
          'Она была исполнена добрых дел и творила много милостынь.',
        biblicalFigureName: 'Тавифа / Дорка (Деяния 9)',
        biblicalFigureStory:
          'В Иоппии Тавифа с любовью шила одежду для вдов и нуждающихся. Её простые труды оставили светлое свидетельство любви, которым дорожила вся община.',
        relationshipWisdom:
          'Небольшая практическая помощь — приготовить ужин, подвезти, помочь по дому — часто говорит громче длинных речей.',
        workWisdom:
          'С радостью используй небольшую часть своих навыков или сил, чтобы облегчить ношу ближнего.',
        gratitudeSeeds: [
          'Красота простых поступков, совершённых с любовью',
          'Щедрые руки, служащие тихо и без похвалы',
          'Любовь Христа, делающая ценным каждое малое дело',
        ],
        peaceTip:
          'Поблагодари Господа этим вечером за руки всех, кто трудился и заботился вокруг тебя сегодня.',
        eveningPrayerTitle: 'Молитва о служении в любви',
        eveningPrayerBody:
          'Милосердный Отец, прими как приношение любви каждое скромное доброе дело этого дня. Обнови мои силы ночью, чтобы завтра мои руки служили с радостью. Во имя Иисуса, аминь.',
        eveningBlessingLine: 'Всякий тихий поступок любви драгоценен в очах Небесного Отца.',
      },
    ],
  },
};

// =========================================================================
// 2. TIME_RHYTHM_FR_RU — 30 matin + 30 après-midi + 30 soir = 90 / langue
//    (27 000 combinaisons uniques par langue !)
// =========================================================================

export const TIME_RHYTHM_FR_RU: Record<
  FrRu,
  { morning: string[]; afternoon: string[]; evening: string[] }
> = {
  fr: {
    morning: [
      'Ouvre la fenêtre à l’air frais du matin et murmure : « Seigneur, marche avec moi aujourd’hui » — ton esprit s’éclaircit aussitôt.',
      'Laisse derrière toi le poids des tâches inachevées d’hier et accueille avec douceur la grâce neuve que Dieu ouvre ce matin.',
      'Organiser ton emploi du temps en écoutant un chant paisible de louange apporte une clarté lumineuse à tes pensées.',
      'Prévois un petit geste de bonté avant de sortir : des sourires chaleureux accompagneront naturellement toute ta matinée.',
      'Régler dès la première heure un message ou une démarche en attente allège ton pas pour tout le reste du jour.',
      'La confiance grandit d’elle-même ce matin lorsque tu te souviens que l’Éternel guide chacun de tes pas fidèles.',
      'Comme un verre d’eau tiède bu sans hâte au réveil, une respiration calme rend ton discernement clair et posé.',
      'Regarder un proche dans les yeux pour lui offrir une courte bénédiction fait circuler une douce paix dans toute la maison.',
      'Mettre de la gratitude dans la plus petite tâche du matin transforme un début de journée ordinaire en véritable louange.',
      'Dès que l’agitation approche, ferme les yeux dix secondes pour demander la paix du Seigneur : le rythme s’apaise aussitôt.',
      'Ce matin, renonce à te comparer au rythme des autres ; accomplir fidèlement ta propre part procure une paix profonde.',
      'Même si un imprévu bouscule ton programme, fais confiance à la sage conduite de Dieu et souris avec sérénité.',
      'Note sur un petit papier une courte phrase biblique qui te touche : elle sera ton ancre solide toute la matinée.',
      'Ouvrir ta première conversation par un compliment sincère prépare une coopération lumineuse et inattendue.',
      'Si un peu de fatigue subsiste au réveil, ne te bouscule pas : appuie-toi sur la grâce de Dieu et échauffe ton corps en douceur.',
      'Cette matinée est propice aux choix clairs et à la planification ; pose tes priorités dans la prière avec calme.',
      'Souviens-toi devant le miroir que le Père pose sur toi un regard d’amour : cela illumine aussitôt la couleur de ton jour.',
      'Ranger ton bureau ou ton espace en trois minutes clarifie tes idées et réveille naturellement ta concentration.',
      'Garde un cœur ouvert ce matin : une bonne nouvelle ou une attention délicate peut venir réjouir tes premières heures.',
      'Ne cherche pas à tout porter par tes seules forces ; un simple « Seigneur, donne-moi Ta sagesse » allège déjà le fardeau.',
      'Consacrer cinq minutes de ton trajet à une prière de reconnaissance rend ton lieu de travail ou d’étude plus paisible.',
      'Ce matin, garde un temps d’avance pour soigner les détails précieux que la précipitation fait souvent oublier.',
      'Voici un matin idéal pour reprendre, même tout doucement, une bonne habitude que tu avais remise à plus tard.',
      'Si une petite inquiétude traverse ton esprit, remets-la aussitôt à Dieu ; Sa paix limpide prendra vite sa place.',
      'Remarquer le premier les efforts discrets d’un collègue ou d’un voisin tisse dès le matin une belle confiance.',
      'Limiter tes objectifs du jour à deux priorités essentielles décuple ta clarté d’esprit tout au long de la matinée.',
      'Commencer la journée avec des paroles douces comme un rayon de soleil dénoue souvent les dossiers les plus délicats.',
      'Remercie Dieu pour le souffle et la santé de ce jour, puis étire doucement ton dos et tes épaules avec reconnaissance.',
      'La droiture et la transparence sont ta plus belle force ce matin ; suis ta conscience éclairée dans chaque petit choix.',
      'Une matinée féconde pour apprendre et découvrir : en posant des questions avec humilité, tu recevras une vraie sagesse.',
    ],
    afternoon: [
      'Lorsque l’assoupissement d’après le déjeuner survient, regarde le ciel un instant par la fenêtre et respire profondément.',
      'Ralentis légèrement la cadence cet après-midi pour vérifier la direction de ton travail : cela évite bien des erreurs.',
      'Si une remarque un peu sèche t’a peiné, choisis de la recouvrir de grâce : la paix du Seigneur reviendra vite dans ton cœur.',
      'Même au cœur d’un horaire chargé, bois un verre d’eau sans hâte et offre trois minutes de gratitude silencieuse à Dieu.',
      'Si une demande imprévue arrive cet après-midi, indique avec douceur et franchise ce que tu peux réellement accomplir.',
      'Envoyer un court message d’encouragement à une personne qui travaille dans l’ombre réchauffe tout ton après-midi.',
      'Quand ta concentration s’effrite, lève-toi pour marcher quelques pas en méditant intérieurement le verset du jour.',
      'Plutôt que de nourrir une inquiétude vague, achève proprement une petite tâche concrète à ta portée dès maintenant.',
      'Prendre deux minutes pour envoyer un mot tendre à ta famille apporte un réconfort mutuel précieux en milieu de journée.',
      'En cas de désaccord, écoute d’abord le point de vue de l’autre au lieu de chercher à gagner : un terrain juste apparaîtra.',
      'Savoure une boisson chaude ou une courte collation comme un petit cadeau que Dieu glisse dans ton après-midi.',
      'Découpe le travail restant en tranches calmes de vingt minutes plutôt que de tout regarder d’un seul bloc.',
      'Plus la fatigue monte, plus parler sobrement et garder un visage doux t’épargne des tensions inutiles.',
      'Cet après-midi peut t’apporter une aide bienvenue ou un conseil utile ; accueille-le avec humilité et gratitude.',
      'Dès que l’impatience presse, murmure doucement : « Le temps de Dieu est toujours le meilleur » et reprends ton souffle.',
      'Avant une dépense non prévue, marque une courte pause pour vérifier si elle répond à un vrai besoin de ta maison.',
      'Si tu remarques un oubli de la matinée, ne t’affole pas : le corriger honnêtement et calmement renforce la confiance.',
      'À chaque passage plus difficile de l’après-midi, relâche les épaules et demande à Dieu une force renouvelée.',
      'Un sourire discret et un regard bienveillant suffisent à dissiper la tension au bureau comme à la maison.',
      'Consacre cinq minutes cet après-midi à un remerciement ou à un coup de fil remis depuis longtemps : ton cœur s’en réjouira.',
      'Si tes pensées s’emmêlent, écris l’essentiel en trois lignes simples ; le Seigneur y mettra une belle clarté.',
      'Avance à ton propre pas sans envier la vitesse d’autrui ; la fidélité calme honore toujours Dieu.',
      'Deux minutes pour ranger ton plan de travail suffisent à aérer ton esprit et à alléger la fin de l’après-midi.',
      'Dire un sincère « merci pour ton aide » cet après-midi sème une paix durable autour de toi.',
      'Souviens-toi qu’une courte pause n’est pas de la paresse mais une confiance humble en Dieu qui soutient toute chose.',
      'Ne porte pas seul une tâche trop lourde ; demander conseil à un proche ou à un collègue fidèle ouvre vite une issue.',
      'Une parole lumineuse et constructive cet après-midi redonne courage à ceux qui t’écoutent comme à toi-même.',
      'Regarde le chemin déjà parcouru depuis ce matin et remercie le Seigneur qui t’a aidé jusqu’ici.',
      'Dire doucement non aux distractions secondaires pour rester centré sur l’essentiel procure une joie solide.',
      'Avant de clore tes activités, prépare un petit détail pour demain : ta soirée gagnera aussitôt en sérénité.',
    ],
    evening: [
      'Comme on ôte un manteau lourd en rentrant chez soi, dépose doucement tous les soucis du jour aux pieds du Seigneur.',
      'Rappelle-toi le moment le plus reconnaissant de cette journée et laisse un sourire paisible éclairer ta soirée.',
      'Partager un repas chaleureux en famille en saluant les efforts de chacun nourrit profondément l’affection.',
      'Ne t’inquiète pas de ce qui est resté inachevé aujourd’hui : demain matin, Dieu t’ouvrira un chemin avec des forces neuves.',
      'Sous une lumière douce, écoute une lecture biblique ou un cantique apaisant pour dénouer les tensions de l’âme.',
      'Si une parole ou un événement t’a blessé aujourd’hui, confie cette peine à la consolation du Christ et lâche prise ce soir.',
      'Éloigne ton téléphone cinq minutes avant de dormir pour respirer en silence : une paix profonde viendra remplir ton cœur.',
      'Termine ta journée en demandant à Dieu de bénir et d’apaiser toutes les personnes que tu as croisées aujourd’hui.',
      'Se laver les mains à l’eau tiède et boire une tisane calme invite à méditer la fidélité de Dieu au fil des heures.',
      'Même si tout n’a pas été parfait, pose sur toi le regard doux du Père pour avoir marché avec sincérité aujourd’hui.',
      'Une courte promenade ou quelques étirements lents libèrent le corps tandis que tu nommes trois sujets de gratitude.',
      'S’il reste un regret envers quelqu’un, prie ce soir pour préparer la parole humble et douce que tu lui offriras demain.',
      'Celui qui a placé les étoiles dans la nuit veille aussi sur tes lendemains : repose ton cœur en toute assurance.',
      'Relire lentement à voix basse le verset de ce jour conduit doucement ton esprit vers un vrai repos.',
      'Plutôt que de repasser tes soucis en boucle, conclus ta journée par ces mots simples : « Merci, Seigneur, pour aujourd’hui. »',
      'Nommer chaque membre de ta famille dans une courte prière du soir couvre ton foyer d’une douce protection.',
      'Ne garde pas une petite amertume pour la nuit : remets-la dans le pardon de Dieu avant de fermer les yeux.',
      'Préparer tranquillement tes affaires pour demain matin libère l’esprit et favorise un sommeil paisible.',
      'Un dîner simple et un toit sûr sont de grandes grâces ; remercie le Père ce soir pour ces biens quotidiens.',
      'Écrire dans un carnet une petite leçon retenue aujourd’hui fait grandir ta sagesse au fil des saisons.',
      'En t’allongeant ce soir, garde cette promesse près de ton cœur : l’Éternel donne un doux sommeil à Ses bien-aimés.',
      'Mets de côté les nouvelles bruyantes pour laisser la Parole de Dieu rafraîchir tes dernières pensées du jour.',
      'Revois les visages de ceux qui t’ont témoigné de la bonté aujourd’hui et remercie Dieu pour chacun d’eux.',
      'Dans la présence aimante du Seigneur, toute crispation fond et laisse place à une paisible espérance pour demain.',
      'Avec la confiance simple d’un enfant, dis ce soir : « Seigneur, je dors en paix ; nous marcherons encore ensemble demain. »',
      'Remets tes mains fatiguées et ton cœur apaisé au Seigneur afin de recevoir une nuit profondément réparatrice.',
      'Offre à un proche un tendre « tu as bien travaillé aujourd’hui » pour ouvrir ensemble une soirée pleine de douceur.',
      'Dans le silence du soir, l’amour fidèle de Dieu enracine ton âme dans une paix que rien ne trouble.',
      'Fais confiance au Dieu capable de tourner même les heures difficiles en bien, et ferme les yeux le cœur léger.',
      'Que la paix du Christ veille près de ton oreiller et couvre de douceur le sommeil de toute ta maison cette nuit.',
    ],
  },
  ru: {
    morning: [
      'Приоткрой окно навстречу утреннему воздуху и тихо скажи: «Господи, иди со мной сегодня» — на душе сразу станет ясно.',
      'Оставь вчерашнюю незавершённость позади и спокойно войди в новую благодать, которую Господь открывает этим утром.',
      'Планировать день под спокойный псалом или гимн помогает удивительно быстро навести порядок в мыслях.',
      'Задумай одно небольшое доброе дело ещё до выхода из дома — и тёплые улыбки будут сопровождать всё твоё утро.',
      'Если в первый же час разобрать одно отложенное письмо или дело, шаг станет лёгким на весь день.',
      'Уверенность рождается естественно этим утром, когда помнишь, что Господь направляет каждый верный шаг.',
      'Как стакан тёплой воды без спешки на рассвете, ровное дыхание делает мысли ясными и собранными.',
      'Посмотри в глаза родным и скажи короткое доброе пожелание — тихий мир наполнит весь дом с самого утра.',
      'Вложи благодарность даже в самые мелкие утренние хлопоты, и обычное начало дня превратится в хвалу Богу.',
      'Как только подступит суета, закрой глаза на десять секунд и попроси мира у Господа — ритм сразу смягчится.',
      'Не сравнивай утром свой темп с чужим: верное исполнение своей меры дел приносит глубокое удовлетворение.',
      'Даже если планы неожиданно сдвинутся, доверься мудрому водительству Господа и прими перемены со светлой улыбкой.',
      'Запиши на небольшом листке короткую строку из Писания — она станет надёжной опорой на всё утро.',
      'Начни первый разговор дня с искренней похвалы или поддержки, и откроется доброе, неожиданное соработничество.',
      'Если с утра ещё чувствуется усталость, не торопи себя строго: обопрись на Божью благодать и мягко разомнись.',
      'Прекрасное утро для ясных решений и спокойного планирования: разложи приоритеты с короткой молитвой.',
      'Вспомни утром, что Небесный Отец смотрит на тебя с любовью, — и весь день сразу наполнится мягким светом.',
      'Три минуты на порядок на столе освобождают разум и заметно усиливают утреннюю сосредоточенность.',
      'Сохраняй открытое сердце этим утром: добрая весть или тёплое участие могут порадовать тебя в первые часы.',
      'Не пытайся вынести всё лишь на своих плечах — простое «Господи, дай мне мудрости» уже разделяет ношу.',
      'Посвяти пять минут дороги благодарственной молитве, и рабочее или учебное пространство станет гораздо мирнее.',
      'Этим утром стоит держать небольшой запас времени, чтобы не упустить в спешке важные и тонкие детали.',
      'Отличное утро, чтобы пусть с малого шага, но вновь вернуться к доброй привычке, которую давно откладывал.',
      'Если мелькнёт лёгкая тревога, сразу отдай её Господу — на освободившемся месте быстро воцарится тихий мир.',
      'Заметь первым тихий труд соседа или коллеги: тёплое признание с утра строит прочное доверие.',
      'Оставь на сегодня всего две действительно важные цели, и утренняя ясность ума приятно тебя удивит.',
      'Мягкий, солнечный тон с первых слов утра помогает распутать даже самые непростые задачи дня.',
      'Поблагодари Бога за дыхание и здоровье нового дня и сделай лёгкую потяжку с радостным сердцем.',
      'Честность и открытость — твоя главная сила сегодня утром; следуй доброй совести в каждом малом выборе.',
      'Благодатное утро для новых идей и учения: смиренный вопрос и внимательный слух принесут ценную мудрость.',
    ],
    afternoon: [
      'Когда после обеда накатывает сонливость, посмотри минуту на небо за окном и сделай глубокий вдох — ум прояснится.',
      'Днём полезно чуть сбавить скорость и спокойно проверить, верным ли путём идёт дело: это убережёт от ошибок.',
      'Если чьё-то резкое слово задело душу, покрой его милостью — и мир Господень быстро вернётся в твоё сердце.',
      'Даже посреди плотного графика выпей не спеша стакан воды и подари три минуты тихой благодарности Богу.',
      'Если днём поступит неожиданная просьба, спокойно и доброжелательно обозначь то, что действительно в твоих силах.',
      'Короткое тёплое сообщение человеку, который незаметно трудится рядом, согреет всю вторую половину дня.',
      'Когда внимание рассеивается, встань и немного пройдись, повторяя про себя сегодняшний библейский стих.',
      'Вместо того чтобы растить смутную тревогу, аккуратно доведи до конца одно небольшое дело прямо сейчас.',
      'Короткое ласковое сообщение родным в середине дня принесёт большое взаимное утешение.',
      'При расхождении во мнениях сначала внимательно выслушай другую сторону: вместо спора откроется мудрое согласие.',
      'Чашка тёплого чая или скромный полдник днём — прекрасный повод с благодарностью принять малые дары Божьи.',
      'Не смотри на все оставшиеся дела сразу: раздели их на спокойные отрезки по двадцать минут и двигайся шаг за шагом.',
      'Чем заметнее усталость, тем мудрее говорить чуть меньше и хранить мягкий взгляд — так легко избежать лишних трений.',
      'Днём к тебе может прийти добрая помощь или нужный совет — прими его со смирением и искренним «спасибо».',
      'Всякий раз, когда подступает спешка, тихо скажи: «Божье время всегда самое лучшее» и выровняй дыхание.',
      'Перед незапланированной тратой остановись на минуту и спокойно проверь, действительно ли она нужна дому.',
      'Если заметил утренний промах, не смущайся: честное и спокойное исправление только укрепит уважение к тебе.',
      'В трудную минуту дня опусти напряжённые плечи и попроси у Господа свежих сил для следующего шага.',
      'Лёгкая улыбка и добрый взгляд незаметно растапливают напряжение и на работе, и дома.',
      'Выдели сегодня днём пять минут на благодарный звонок или весточку, которую давно собирался отправить.',
      'Когда мысли путаются, запиши суть на бумаге в трёх коротких строках — Господь подарит ясное различение.',
      'Не торопись вслед за чужой суетой: честное и ровное движение в своём шаге приносит добрый плод.',
      'Две минуты на наведение порядка вокруг рабочего места освежат голову и облегчат остаток дня.',
      'Искреннее «спасибо, ты очень выручил» сегодня днём посеет вокруг тебя удивительно тёплый мир.',
      'Помни, что короткая передышка — не лень, а доверие Богу, Который держит мир в Своих руках.',
      'Если задача давит на плечи, не держи всё в себе: совет верного друга или коллеги быстро откроет выход.',
      'Светлое и ободряющее слово во второй половине дня придаст сил и тем, кто рядом, и тебе самому.',
      'Оглянись на уже пройденный с утра путь и поблагодари Господа, Который помог тебе дойти до этого часа.',
      'Мягко отложив лишние отвлечения ради главного дела, ты почувствуешь тихую радость и удовлетворение.',
      'Перед окончанием дел подготовь одну небольшую мелочь на завтра — вечер станет заметно спокойнее.',
    ],
    evening: [
      'Словно снимая тяжёлое пальто у порога, мягко сложи все заботы дня у ног Господа этим спокойным вечером.',
      'Вспомни самый светлый и благодарный миг уходящего дня и тихо улыбнись в сердце.',
      'Тёплый семейный ужин и доброе слово о трудах друг друга укрепляют любовь глубже любых подарков.',
      'Не переживай о том, что не успел закончить сегодня: завтра утром Господь откроет путь с новыми силами.',
      'При мягком свете послушай спокойное чтение Писания или тихий гимн, чтобы снять дневное напряжение души.',
      'Если за день сердце получило мелкую обиду, принеси её к утешению Христа и отпусти с миром этим вечером.',
      'Отложи телефон за пять минут до сна и спокойно подыши в тишине — мир Божий тихо наполнит душу.',
      'Заверши день короткой молитвой благословения за всех людей, с которыми ты встречался сегодня.',
      'Вымой руки тёплой водой, выпей глоток травяного чая и с благодарностью вспомни Божью верность за день.',
      'Даже если не всё вышло безупречно, взгляни на себя мягким взглядом Отца за искреннее старание сегодня.',
      'Небольшая вечерняя прогулка или лёгкая растяжка снимут усталость, пока ты перечисляешь три повода для благодарности.',
      'Если на сердце осталась вина перед кем-то, помолись вечером, готовя мягкие слова примирения на завтра.',
      'Тот, Кто зажёг звёзды в ночном небе, осветит и твой завтрашний путь — отдыхай с полным доверием.',
      'Неспешное чтение сегодняшнего библейского стиха вполголоса бережно вводит душу в глубокий покой.',
      'Вместо того чтобы перебирать тревоги, заверши день простой строкой: «Господи, благодарю Тебя за этот день».',
      'Вечерняя молитва с упоминанием имени каждого близкого надёжно укрывает дом Божьим миром.',
      'Не уноси мелкое раздражение в ночь: отдай его в Божье прощение прежде, чем закроешь глаза.',
      'Спокойно приготовив вещи и планы на завтра с вечера, ты подаришь себе лёгкий и крепкий сон.',
      'Простой ужин и мирная крыша над головой — великая милость; поблагодари Отца за это этим вечером.',
      'Запиши в дневник одну добрую мысль, которую открыл для себя сегодня, — со временем она станет ценной мудростью.',
      'Ложась спать, согрей сердце обетованием: возлюбленным Своим Господь даёт тихий и крепкий сон.',
      'Отключи шумные новости и дай тишине Слова Божьего обновить твои последние мысли перед сном.',
      'Вспомни лица тех, кто проявил к тебе сегодня доброту, и воздай им благодарной молитвой.',
      'В любящих руках Господа всякое напряжение тает, уступая место светлому и тихому ожиданию завтрашнего дня.',
      'С простой детской верой скажи перед сном: «Господи, спокойной ночи, завтра снова пойдём вместе».',
      'Предай уставшие руки и успокоенное сердце в руки Творца, принимая глубокое ночное восстановление.',
      'Скажи близкому человеку тёплое «ты сегодня так хорошо потрудился» — пусть вечер начнётся с нежности.',
      'В вечерней тишине неизменная любовь Божья глубоко укореняет душу в непоколебимом мире.',
      'Доверяя Богу, Который и трудное обращает во благо, закрой этот день с лёгким сердцем.',
      'Пусть мир Христов хранит твоё изголовье и мягко укрывает сон всей твоей семьи этой ночью.',
    ],
  },
};

// =========================================================================
// 3. HIDDEN_HEART_FR_RU — 2 par cellule × 25 cellules = 50 par langue
//    (5 tempéraments de création × 5 rythmes quotidiens × 2 lectures profondes)
// =========================================================================

export const HIDDEN_HEART_FR_RU: Record<
  FrRu,
  Record<FiveElement, Record<DailyRhythmType, string[]>>
> = {
  fr: {
    wood: {
      support: [
        'Un désir plein d’espérance de grandir pas à pas prend racine en toi ; accueille avec douceur l’encouragement et l’aide fraîche que Dieu t’envoie aujourd’hui.',
        'Tu n’as pas à tout porter par la seule force de ta volonté ; appuie-toi aujourd’hui sur la tendresse du Seigneur comme de jeunes feuilles accueillant la pluie du matin.',
      ],
      harmony: [
        'Ta fidélité discrète dans l’ombre a un grand prix devant Dieu ; l’obéissance simple d’aujourd’hui prépare déjà un fruit durable.',
        'La constance sans précipitation est ta plus belle force aujourd’hui ; marcher au pas du Christ garde une paix profonde enracinée dans ton cœur.',
      ],
      express: [
        'Un élan vivant pour bénir et relever ceux qui t’entourent déborde en toi ; associe ton action généreuse à de courtes prières silencieuses pour rester ressourcé.',
        'Des idées neuves et bienveillantes germent dans ton esprit aujourd’hui ; demande la sagesse à Dieu et partage-les avec chaleur et simplicité.',
      ],
      refine: [
        'Lorsque ta liste de tâches s’allonge, ton cœur aspire à la clarté ; élague le superflu et donne le meilleur à l’unique étape que Dieu éclaire aujourd’hui.',
        'Un beau désir de mûrir travaille doucement en toi ; échange la pression d’être parfait contre la joie simple d’apprendre auprès de Jésus.',
      ],
      growth: [
        'Même si les résultats visibles paraissent encore modestes, Dieu fortifie silencieusement tes racines profondes ; garde fermement ton espérance aujourd’hui.',
        'Comme un arbre qui se prépare à une saison nouvelle, une croissance paisible s’accomplit en toi ; quitte la hâte et fais confiance au bon temps de Dieu.',
      ],
    },
    fire: {
      support: [
        'Tu éclaires si fidèlement les autres que ta propre fatigue passe souvent au second plan ; laisse le Seigneur te porter et renouveler ton cœur aujourd’hui.',
        'Parce que tu aimes les gens avec un cœur entier, une simple marque d’attention te fait beaucoup de bien ; reçois la consolation que Dieu a préparée pour toi aujourd’hui.',
      ],
      harmony: [
        'Tu sais au fond de toi que la joie double lorsqu’elle est partagée ; un salut lumineux ou un merci sincère de ta part relèvera plusieurs cœurs aujourd’hui.',
        'Ton enthousiasme sincère répand une douce chaleur autour de toi ; laisse la joie paisible du Christ éclairer chaque pièce où tu entres.',
      ],
      express: [
        'Ton élan généreux pour encourager les autres rayonne avec beauté ; après t’être donné sans compter, offre-toi une pause silencieuse avec le Seigneur cet après-midi.',
        'Tu portes le désir sincère de partager gratitude et espérance ; unir ta chaleur à une écoute patiente donnera encore plus de profondeur à ta bonté.',
      ],
      refine: [
        'Quand le cœur s’enflamme, les paroles peuvent parfois devancer la réflexion calme ; une courte prière pour la douceur ouvrira la voie la plus sage.',
        'Après avoir donné tant d’énergie, ton âme apprécie une lumière plus tamisée ; cinq minutes calmes dans la Bible recentreront doucement tes pensées.',
      ],
      growth: [
        'Si garder toujours un visage souriant pour les autres t’a pesé récemment, dépose ce poids devant Dieu aujourd’hui : le repos sincère ouvre le vrai renouvellement.',
        'Même si ton élan semble plus discret en ce moment, ne t’inquiète pas ; l’amour fidèle de Dieu nourrit en toi une force plus profonde et plus sereine.',
      ],
    },
    earth: {
      support: [
        'Dieu voit chaque responsabilité silencieuse que tu portes pour ton foyer et ton travail ; accueille aujourd’hui Sa consolation attentive pour ton propre cœur.',
        'Tu te plains rarement même lorsque la charge est réelle ; repose-toi pleinement aujourd’hui dans la paix généreuse et l’assurance du Seigneur.',
      ],
      harmony: [
        'Ta fidélité stable et digne de confiance est un trésor discret aujourd’hui ; savoure les bontés simples et constantes tissées au fil des heures ordinaires.',
        'Ta présence accueillante nourrit naturellement la paix partout où tu vas ; tu verras aujourd’hui grandir autour de toi confiance tranquille et gratitude.',
      ],
      express: [
        'Ton écoute patiente offre aux autres un véritable abri ; accueille leurs confidences avec amour, puis remets fidèlement leurs fardeaux entre les mains de Dieu.',
        'Un désir sincère de répondre aux besoins concrets brille dans ton cœur ; le service discret offert sans bruit réjouit profondément le Seigneur.',
      ],
      refine: [
        'Même si les repères familiers te rassurent, accueillir aujourd’hui un petit pas nouveau conduit par Dieu t’apportera une bouffée d’air bienfaisante.',
        'Prends un instant pour vérifier si tu portes seul des tâches qui pourraient être partagées ; ne garder que l’essentiel restaure ta force calme.',
      ],
      growth: [
        'Si tout endurer en silence est devenu ton habitude, parle à cœur ouvert avec le Seigneur aujourd’hui : une prière honnête allégera profondément ta poitrine.',
        'Aucune semence de fidélité discrète n’est jamais perdue ; fais confiance à la main ferme de Dieu pour faire lever une joyeuse moisson au temps voulu.',
      ],
    },
    metal: {
      support: [
        'Le désir sincère de marcher avec droiture et conscience claire ancre ton cœur ; reçois aujourd’hui l’approbation douce et la paix ferme de Dieu.',
        'Tenir bon sur des principes justes peut parfois donner un sentiment de solitude ; laisse l’encouragement tendre du Seigneur rafraîchir ton esprit fidèle.',
      ],
      harmony: [
        'Honorer ta parole et accorder tes actes à tes convictions fait rayonner ta fiabilité aujourd’hui ; un sourire chaleureux joint à cette droiture met tout le monde en paix.',
        'Un discernement calme capable d’aller à l’essentiel habite ton cœur ; remercie Dieu et mets cette clarté au service du bien autour de toi.',
      ],
      express: [
        'Un fort sens des responsabilités te pousse à remettre de l’ordre et à aider avec précision ; ajouter un sincère « tu as vraiment bien fait » achève le geste dans l’amour.',
        'Ton don pour clarifier ce qui est confus brille aujourd’hui ; en unissant ton exigence à la douceur du Christ, tu gagnes à la fois le résultat et les cœurs.',
      ],
      refine: [
        'Ton exigence envers toi-même peut te faire ruminer longtemps une petite imperfection ; aujourd’hui, accueille la grâce de la croix et pardonne-toi avec bonté.',
        'Attendre la réponse parfaite peut retarder un beau départ ; avancer d’un pas confiant avec le Seigneur même sans tout savoir ouvre vite le chemin.',
      ],
      growth: [
        'Quand un plan s’écarte du tracé prévu, ton cœur peut se crisper ; respire un instant et fais confiance au dessein plus grand de Dieu où se cache une grâce imprévue.',
        'Une tendre compassion vient aujourd’hui adoucir ta fermeté intérieure ; en accueillant la fragilité d’autrui avec largeur, ton propre cœur s’épanouit.',
      ],
    },
    water: {
      support: [
        'Derrière ton sourire calme se cachent une pensée profonde et un amour très délicat ; quelques minutes de prière solitaire aujourd’hui t’apporteront un réconfort céleste limpide.',
        'Le Seigneur connaît déjà le poids silencieux que tu n’as pas su mettre en mots ; appuie-toi dans Sa présence aujourd’hui pour retrouver tranquillement tes forces.',
      ],
      harmony: [
        'Ta manière de garder un centre clair et paisible au milieu du bruit du monde est d’une grande beauté ; chaque pas silencieux avec le Seigneur porte aujourd’hui une vraie paix.',
        'Comme une eau vive qui épouse le relief avec sagesse, ta souplesse calme rayonne aujourd’hui ; au lieu de forcer, suis doucement la conduite du Seigneur.',
      ],
      express: [
        'Dieu utilise précieusement ta sensibilité capable de discerner une peine derrière un simple regard ; envoie aujourd’hui un mot tendre à la personne qui te vient à l’esprit.',
        'Une parole sincère mûrie dans le recueillement peut apporter une grande guérison à quelqu’un aujourd’hui ; partage ta vérité sans hâte et avec douceur.',
      ],
      refine: [
        'Plus la réflexion est profonde, plus il est facile d’anticiper les soucis de demain ; déclare simplement « la grâce d’aujourd’hui suffit » et laisse tes pensées s’apaiser.',
        'À force de penser aux besoins de chacun, ton cœur peut s’agiter légèrement ; fermer les yeux pour lire un seul verset rendra vite ton âme limpide comme une source.',
      ],
      growth: [
        'À trop écouter les attentes autour de toi, tu as peut-être remis à plus tard l’écoute de ton propre cœur ; aujourd’hui, prends d’abord soin de ton âme devant Dieu avec douceur.',
        'Une sagesse neuve et un courage tranquille montent aujourd’hui des profondeurs silencieuses de ton cœur ; puisque Dieu est avec toi, fais ce premier petit pas sans crainte.',
      ],
    },
  },
  ru: {
    wood: {
      support: [
        'Внутри тебя укореняется светлое желание расти шаг за шагом — прими сегодня свежее ободрение и бережную помощь, которую посылает Господь.',
        'Тебе не нужно тянуть всё только усилием воли: обопрись сегодня на заботу Господа, как молодые листья принимают утренний дождь.',
      ],
      harmony: [
        'Твоя тихая верность там, где никто не аплодирует, глубоко дорога Богу: сегодняшнее скромное послушание уже готовит добрый плод.',
        'Неспешное постоянство — твой главный дар сегодня; идя в шаг со Христом, ты сохраняешь глубокий и непоколебимый мир в сердце.',
      ],
      express: [
        'В твоей душе живёт искреннее стремление поддержать и вдохновить других — соединяй добрые дела с короткими тихими молитвами, чтобы не истощиться.',
        'Сегодня в сердце рождаются свежие и полезные мысли; попроси у Бога мудрости и делись ими с мягким теплом.',
      ],
      refine: [
        'Когда список дел кажется слишком плотным, душа ищет ясного порядка: убери лишние ветви и отдай силы тому главному шагу, на который указывает Господь.',
        'Внутри тебя живёт доброе стремление стать зрелее; смени давление безупречности на простую радость учиться у Иисуса.',
      ],
      growth: [
        'Даже если внешние плоды пока невелики, Господь сейчас тихо укрепляет твои невидимые корни — береги светлую надежду сегодня.',
        'Как дерево, готовящееся к новой весне, ты проходишь время тихого внутреннего роста; отпусти спешку и доверься доброму времени Божьему.',
      ],
    },
    fire: {
      support: [
        'Ты так преданно согреваешь других, что собственная усталость часто остаётся на потом — позволь Господу сегодня первому бережно обнять и наполнить твоё сердце.',
        'Потому что ты любишь людей всем сердцем, даже малое участие даёт тебе много сил; с радостью прими утешение, которое Бог приготовил для тебя сегодня.',
      ],
      harmony: [
        'Ты хорошо знаешь, что разделённая радость удваивается: одно светлое приветствие или искреннее «спасибо» от тебя оживит сегодня многих.',
        'Чистый и живой энтузиазм излучает вокруг тебя мягкое тепло — пусть тихая радость Христа освещает каждое место, куда ты войдёшь.',
      ],
      express: [
        'Твоё щедрое желание ободрять и вдохновлять светит особенно ярко; отдав много тепла, подари себе днём несколько тихих минут наедине с Господом.',
        'В тебе горит искреннее стремление делиться благодарностью и надеждой — соединив жар сердца с терпеливым слушанием, ты коснёшься душ ещё глубже.',
      ],
      refine: [
        'Когда сердце горит, слова порой обгоняют спокойную мысль — короткая молитва о кротости сразу откроет самый мудрый путь.',
        'После большой отдачи сил душе полезен более мягкий свет: пять тихих минут с Писанием бережно соберут твоё внимание.',
      ],
      growth: [
        'Если в последнее время было тяжело всегда держать бодрое лицо для окружающих, сложи эту усталость перед Богом сегодня — честный отдых начинает обновление.',
        'Даже если внутренний огонёк кажется сейчас тише обычного, не тревожься: верная любовь Божья разжигает в тебе более глубокую и спокойную силу.',
      ],
    },
    earth: {
      support: [
        'Господь видит каждую тихую заботу, которую ты несёшь ради дома и труда — прими сегодня Его чуткое утешение для собственного сердца.',
        'Ты редко жалуешься, даже когда ноша по-настоящему тяжела; позволь себе сегодня глубоко отдохнуть в щедром мире и опоре Господа.',
      ],
      harmony: [
        'Надёжная, ровная верность — твоё тихое сокровище сегодня; вкушай простые и неизменные милости, вплетённые в обычные часы.',
        'Твоё тёплое, принимающее присутствие естественно рождает мир вокруг; сегодня ты увидишь, как рядом расцветают тихое доверие и благодарность.',
      ],
      express: [
        'Твоё терпеливое умение выслушать даёт другим надёжную гавань — сопереживай с любовью, а затем верно передавай их ношу в руки Божьи.',
        'Искреннее сердце, готовое откликнуться на живую нужду, светится в тебе; скромное служение без шума приносит Господу большую радость.',
      ],
      refine: [
        'Хотя привычный порядок даёт чувство опоры, один небольшой новый шаг, к которому ведёт Господь сегодня, подарит тебе свежее дыхание.',
        'Остановись на минуту и проверь, не несёшь ли ты в одиночку дела, которые можно разделить; оставив лишь главное, ты вернёшь себе спокойную силу.',
      ],
      growth: [
        'Если тихое терпение вошло в привычку и трудно открыть душу, поговори сегодня с Господом начистоту — искренняя молитва снимет тяжесть с груди.',
        'Ни одно зерно тихой верности не пропало зря; доверяй верной руке Божьей, которая в своё время принесёт радостную жатву.',
      ],
    },
    metal: {
      support: [
        'Искреннее стремление жить с чистой совестью и достоинством держит твоё сердце в порядке — прими сегодня тёплое одобрение и твёрдый мир Господа.',
        'Твёрдо держаться правды и принципов порой бывает непросто; пусть мягкое ободрение Господа освежит сегодня твой верный дух.',
      ],
      harmony: [
        'Верность слову и единство мыслей с поступками особенно украшают тебя сегодня; тёплая улыбка рядом с этой твёрдостью дарит всем покой.',
        'Спокойная ясность, умеющая видеть суть посреди сложного, живёт в твоём сердце; поблагодари Бога и направь это различение на доброе дело.',
      ],
      express: [
        'Сильное чувство ответственности побуждает тебя наводить порядок и помогать точно; добавь к верному совету тёплое «ты отлично постарался» — и любовь станет полной.',
        'Твой дар приводить запутанное в стройный порядок сияет сегодня; соединив ясность с кротостью Христа, ты сбережёшь и дело, и сердца людей.',
      ],
      refine: [
        'Высокая планка к себе порой заставляет долго переживать из-за мелкого недочёта; сегодня прими благодать креста и отнесись к себе с добрым прощением.',
        'Поиски безупречного ответа могут задержать доброе начало; когда ты с доверием Богу делаешь первый шаг, дорога быстро проясняется.',
      ],
      growth: [
        'Когда намеченный план сдвигается, внутри легко возникает сжатие — выдохни спокойно и доверься большему замыслу Божьему, где скрыта тихая милость.',
        'К твоей внутренней твёрдости сегодня добавляется мягкое милосердие; снисходя к немощам других с широтой души, ты и сам становишься светлее.',
      ],
    },
    water: {
      support: [
        'За твоей тихой улыбкой скрываются глубокая вдумчивость и очень тонкая любовь; несколько минут уединённой молитвы сегодня принесут ясное небесное утешение.',
        'Господь уже знает всю тяжесть сердца, которую ты не смог выразить словами; прислонись сегодня к Его присутствию и тихо наберись новых сил.',
      ],
      harmony: [
        'Твоё умение сохранять ясную тишину внутри посреди шумного мира по-настоящему прекрасно; каждый спокойный шаг с Господом сегодня несёт глубокий мир.',
        'Как живая вода, мягко огибающая преграды, твоя спокойная гибкость приносит сегодня добрый плод — не нажимай через силу, а кротко следуй за Божьим водительством.',
      ],
      express: [
        'Господь бережно использует твою чуткость, замечающую грусть даже по лёгкой перемене взгляда; напиши сегодня тёплую весточку человеку, который вспомнился в сердце.',
        'Искреннее слово, выношенное в тишине размышлений, способно принести кому-то глубокое утешение сегодня; делись теплом не спеша и с мягкостью.',
      ],
      refine: [
        'Чем глубже мысли, тем легче заранее взять на плечи заботы завтрашнего дня — скажи тихо «благодати на сегодня довольно» и дай уму отдохнуть.',
        'Заботясь о чувствах окружающих, сердце может покрыться мелкой рябью; закрой глаза на минуту и прочти один стих Писания — душа вновь станет прозрачной, как родник.',
      ],
      growth: [
        'Прислушиваясь к нуждам других, ты, возможно, давно откладывал заботу о собственном сердце — сегодня прежде всего бережно согрей свою душу пред Богом.',
        'Из тихой глубины твоей души сегодня поднимаются новая мудрость и спокойное мужество; поскольку Господь с тобой, сделай малый первый шаг без страха.',
      ],
    },
  },
};

// =========================================================================
// 4. EXTRA_FIGURES_FR_RU — 30 figures bibliques distinctes supplémentaires / langue
//    (60 figures bibliques uniques par langue avec BONUS_BASE_FR_RU !)
// =========================================================================

export const EXTRA_FIGURES_FR_RU: Record<
  FrRu,
  Array<{ verseRef: string; verseText: string; name: string; story: string }>
> = {
  fr: [
    {
      verseRef: 'Genèse 6:22',
      verseText:
        'C’est ce que fit Noé : il exécuta tout ce que Dieu lui avait ordonné.',
      name: 'Noé (Genèse 6)',
      story:
        'Alors que nul n’imaginait encore la pluie, Noé bâtit patiemment l’arche par foi. Aujourd’hui, poursuis ta petite obéissance fidèle même lorsque le résultat tarde à paraître.',
    },
    {
      verseRef: 'Genèse 5:24',
      verseText:
        'Hénoc marcha avec Dieu ; puis il ne fut plus, parce que Dieu le prit.',
      name: 'Hénoc (Genèse 5)',
      story:
        'Plutôt que des exploits éclatants, Hénoc vécut jour après jour en amitié étroite avec Dieu. Goûte aujourd’hui la joie simple de marcher aux côtés du Seigneur dans ton quotidien.',
    },
    {
      verseRef: 'Genèse 12:2',
      verseText:
        'Je ferai de toi une grande nation, et je te bénirai ; je rendrai ton nom grand, et tu seras une source de bénédiction.',
      name: 'Abraham (Genèse 12)',
      story:
        'Appelé à partir sans connaître encore chaque détail du chemin, Abraham fit confiance à la promesse de Dieu. Lorsque tu bénis les autres aujourd’hui, tu deviens à ton tour source de bénédiction.',
    },
    {
      verseRef: 'Genèse 14:19',
      verseText:
        'Béni soit Abram par le Dieu Très-Haut, maître du ciel et de la terre !',
      name: 'Melchisédek (Genèse 14)',
      story:
        'À la rencontre d’un Abraham fatigué par la lutte, Melchisédek apporta du pain, du vin et une parole de bénédiction. Offre aujourd’hui un réconfort simple à quelqu’un qui a beaucoup peiné.',
    },
    {
      verseRef: 'Genèse 24:19',
      verseText:
        'Je puiserai aussi pour tes chameaux, jusqu’à ce qu’ils aient assez bu.',
      name: 'Rébecca (Genèse 24)',
      story:
        'La générosité joyeuse de Rébecca, prête à servir non seulement un voyageur mais tout son troupeau, ouvrit une bénédiction durable. Pratique aujourd’hui une attention qui va un peu plus loin que prévu.',
    },
    {
      verseRef: 'Genèse 30:22',
      verseText:
        'Dieu se souvint de Rachel, il l’exauça, et il la rendit féconde.',
      name: 'Rachel (Genèse 30)',
      story:
        'Au fil des longues attentes et des larmes silencieuses, Dieu n’oublia jamais Rachel et répondit à son cœur. Aujourd’hui encore, le Seigneur se souvient de tes prières les plus discrètes.',
    },
    {
      verseRef: 'Exode 33:14',
      verseText:
        'L’Éternel répondit : Je marcherai moi-même avec toi, et je te donnerai du repos.',
      name: 'Moïse (Exode 33)',
      story:
        'Avant d’avancer plus loin dans le désert, Moïse ne demanda rien d’autre que la présence même de Dieu. Cette même présence t’accompagne et t’accorde son repos aujourd’hui.',
    },
    {
      verseRef: 'Nombres 6:24-26',
      verseText:
        'Que l’Éternel te bénisse, et qu’il te garde ! Que l’Éternel fasse luire sa face sur toi, et qu’il t’accorde sa grâce !',
      name: 'Aaron (Nombres 6)',
      story:
        'Chaque jour, Aaron prononçait sur le peuple la bénédiction de lumière et de paix confiée par Dieu. Prononce aujourd’hui une parole de grâce qui éclaire le visage de tes proches.',
    },
    {
      verseRef: 'Josué 2:11',
      verseText:
        'Car c’est l’Éternel, votre Dieu, qui est Dieu en haut dans les cieux et en bas sur la terre.',
      name: 'Rahab (Josué 2)',
      story:
        'Malgré un passé difficile, Rahab reconnut avec courage le Dieu vivant et protégea toute sa maison. La grâce de Dieu sait toujours ouvrir une page neuve à un cœur qui se confie en Lui.',
    },
    {
      verseRef: 'Ruth 2:12',
      verseText:
        'Que l’Éternel te rende ce que tu as fait, et que ta récompense soit entière de la part de l’Éternel.',
      name: 'Boaz (Ruth 2)',
      story:
        'Par son respect, son équité et sa générosité discrète envers Ruth, Boaz refléta la bonté protectrice de Dieu. Traite aujourd’hui chacun avec la même délicatesse et la même intégrité.',
    },
    {
      verseRef: '1 Samuel 3:10',
      verseText:
        'Et Samuel répondit : Parle, car ton serviteur écoute.',
      name: 'Samuel (1 Samuel 3)',
      story:
        'Encore tout jeune, Samuel apprit à faire silence la nuit pour répondre avec humilité à l’appel de Dieu. Un cœur qui sait écouter devient un précieux canal de sagesse.',
    },
    {
      verseRef: '2 Rois 6:16',
      verseText:
        'Il répondit : Ne crains point, car ceux qui sont avec nous sont en plus grand nombre que ceux qui sont avec eux.',
      name: 'Élisée (2 Rois 6)',
      story:
        'Lorsque son serviteur tremblait devant l’encerclement, Élisée pria pour que ses yeux s’ouvrent sur la protection invisible de Dieu. Regarde au-delà des inquiétudes visibles aujourd’hui.',
    },
    {
      verseRef: '2 Rois 5:14',
      verseText:
        'Il descendit alors et se plongea sept fois dans le Jourdain, selon la parole de l’homme de Dieu ; et sa chair redevint comme la chair d’un jeune enfant.',
      name: 'Naaman (2 Rois 5)',
      story:
        'C’est en renonçant à son orgueil pour obéir à un conseil tout simple que Naaman reçut une guérison complète. L’humilité ouvre souvent la porte aux grâces les plus inattendues.',
    },
    {
      verseRef: '2 Rois 19:14',
      verseText:
        'Ézéchias prit la lettre de la main des messagers, et la lut. Puis il monta à la maison de l’Éternel, et la déploya devant l’Éternel.',
      name: 'Ézéchias (2 Rois 19)',
      story:
        'Face à une nouvelle menaçante, Ézéchias étala simplement la lettre devant Dieu dans la prière. Dépose toi aussi tes préoccupations précises sous le regard bienveillant du Seigneur.',
    },
    {
      verseRef: '2 Rois 23:25',
      verseText:
        'Avant Josias, il n’y eut point de roi qui, comme lui, revînt à l’Éternel de tout son cœur, de toute son âme et de toute sa force.',
      name: 'Josias (2 Rois 22)',
      story:
        'En redécouvrant la Parole de Dieu oubliée dans le temple, le jeune roi Josias entreprit un renouveau sincère. Même un seul verset accueilli de tout cœur peut renouveler ta journée.',
    },
    {
      verseRef: 'Esdras 7:10',
      verseText:
        'Car Esdras avait appliqué son cœur à étudier et à mettre en pratique la loi de l’Éternel.',
      name: 'Esdras (Esdras 7)',
      story:
        'Avant d’enseigner les autres, Esdras appliqua son propre cœur à lire et vivre la Parole de Dieu. L’exemple silencieux d’une vie cohérente touche toujours plus profondément que de grands discours.',
    },
    {
      verseRef: 'Job 19:25',
      verseText:
        'Mais je sais que mon Rédempteur est vivant, et qu’il se lèvera le dernier sur la terre.',
      name: 'Job (Job 19)',
      story:
        'Même dans l’épreuve la plus sombre, Job s’accrocha avec sincérité au Dieu vivant, sans jamais masquer ses questions. Ta foi honnête, même fragile, est précieuse devant le Seigneur.',
    },
    {
      verseRef: 'Ésaïe 6:8',
      verseText:
        'J’entendis la voix du Seigneur, disant : Qui enverrai-je, et qui marchera pour nous ? Je répondis : Me voici, envoie-moi.',
      name: 'Ésaïe (Ésaïe 6)',
      story:
        'Touché par la grâce qui pardonne et purifie, Ésaïe répondit avec disponibilité à l’appel de Dieu. Un simple « Seigneur, me voici aujourd’hui » rend fécondes les tâches les plus ordinaires.',
    },
    {
      verseRef: 'Jérémie 29:11',
      verseText:
        'Car je connais les projets que j’ai formés sur vous, dit l’Éternel, projets de paix et non de malheur, afin de vous donner un avenir et de l’espérance.',
      name: 'Jérémie (Jérémie 29)',
      story:
        'Même en temps d’exil et d’incertitude, Jérémie transmit la promesse de paix et d’espérance du Seigneur. Dieu continue de tisser le bien dans ta vie avec une fidélité patiente.',
    },
    {
      verseRef: 'Luc 1:78-79',
      verseText:
        'Grâce aux entrailles de la miséricorde de notre Dieu, en vertu de laquelle le soleil levant nous a visités d’en haut.',
      name: 'Zacharie (Luc 1)',
      story:
        'Après des mois de silence, Zacharie ouvrit les lèvres pour louer la tendre miséricorde de Dieu qui guide nos pas sur le chemin de la paix. Même les saisons silencieuses préparent la louange.',
    },
    {
      verseRef: 'Jean 3:30',
      verseText:
        'Il faut qu’il croisse, et que je diminue.',
      name: 'Jean-Baptiste (Jean 3)',
      story:
        'Loin de chercher sa propre gloire, Jean-Baptiste trouva sa plus grande joie à montrer le Christ. L’humilité libre et joyeuse allège le cœur de toute rivalité.',
    },
    {
      verseRef: 'Jean 1:41-42',
      verseText:
        'Ce fut lui qui rencontra le premier son frère Simon, et il lui dit : Nous avons trouvé le Messie. Et il le conduisit vers Jésus.',
      name: 'André (Jean 1)',
      story:
        'André ne prononçait pas de longs sermons, mais il amenait volontiers les autres auprès de Jésus, à commencer par son propre frère. Une simple invitation pleine de chaleur peut porter beaucoup de fruit.',
    },
    {
      verseRef: 'Jean 1:47',
      verseText:
        'Jésus, voyant venir à lui Nathanaël, dit de lui : Voici vraiment un Israélite, dans lequel il n’y a point de fraude.',
      name: 'Nathanaël (Jean 1)',
      story:
        'Jésus se réjouit de la transparence et de la droiture de Nathanaël. Marcher aujourd’hui sans détour ni faux-semblant attire naturellement la paix et la confiance.',
    },
    {
      verseRef: 'Jean 11:27',
      verseText:
        'Elle lui dit : Oui, Seigneur, je crois que tu es le Christ, le Fils de Dieu, qui devait venir dans le monde.',
      name: 'Marthe (Jean 11)',
      story:
        'Active et dévouée dans le service, Marthe prononça aussi au cœur de la douleur l’une des plus belles confessions de foi des Évangiles. Servir avec amour et croire avec simplicité vont de pair.',
    },
    {
      verseRef: 'Luc 19:5',
      verseText:
        'Zachée, hâte-toi de descendre ; car il faut que je demeure aujourd’hui dans ta maison.',
      name: 'Zachée (Luc 19)',
      story:
        'Accueilli par la grâce personnelle de Jésus, Zachée répara aussitôt ses torts avec joie et générosité. L’amour du Christ transforme le cœur bien plus profondément que tous les reproches.',
    },
    {
      verseRef: 'Actes 6:5',
      verseText:
        'Ils élurent Étienne, homme plein de foi et d’Esprit-Saint.',
      name: 'Étienne (Actes 7)',
      story:
        'Appelé d’abord à servir humblement aux tables, Étienne rayonna d’une grâce, d’une paix et d’un pardon remarquables. La fidélité dans un humble service forge un cœur lumineux.',
    },
    {
      verseRef: 'Actes 8:30',
      verseText:
        'Philippe accourut, et entendit l’Éthiopien qui lisait le prophète Ésaïe. Il lui dit : Comprends-tu ce que tu lis ?',
      name: 'Philippe (Actes 8)',
      story:
        'Docile à la conduite de l’Esprit, Philippe rejoignit un voyageur solitaire pour marcher un moment à son rythme et partager la Bonne Nouvelle. Sois attentif aujourd’hui à la personne placée sur ta route.',
    },
    {
      verseRef: 'Actes 10:4',
      verseText:
        'Tes prières et tes aumônes sont montées devant Dieu, et il s’en est souvenu.',
      name: 'Corneille (Actes 10)',
      story:
        'Corneille priait Dieu fidèlement et aidait généreusement les nécessiteux avec toute sa maison, et Dieu honora sa sincérité. Aucun geste discret de bonté ne passe inaperçu devant le Père.',
    },
    {
      verseRef: 'Actes 16:14',
      verseText:
        'Le Seigneur lui ouvrit le cœur, pour qu’elle fût attentive à ce que disait Paul.',
      name: 'Lydie (Actes 16)',
      story:
        'Femme d’affaires attentive à Dieu, Lydie ouvrit d’abord son cœur à l’Évangile puis sa maison aux voyageurs. Un foyer accueillant devient un havre de grâce pour toute une communauté.',
    },
    {
      verseRef: 'Actes 18:26',
      verseText:
        'Priscille et Aquilas, l’ayant entendu, le prirent avec eux, et lui exposèrent plus exactement la voie de Dieu.',
      name: 'Priscille et Aquilas (Actes 18)',
      story:
        'Artisans unis dans leur travail comme dans leur foi, Priscille et Aquilas ouvraient leur foyer pour encourager et former les croyants avec tact. Travailler et aimer ensemble honore magnifiquement le Seigneur.',
    },
  ],
  ru: [
    {
      verseRef: 'Бытие 6:22',
      verseText:
        'И сделал Ной все: как повелел ему Бог, так он и сделал.',
      name: 'Ной (Бытие 6)',
      story:
        'Когда вокруг никто ещё не видел признаков дождя, Ной терпеливо строил ковчег по слову Бога. Продолжай сегодня своё тихое и верное послушание, даже если плод пока не виден.',
    },
    {
      verseRef: 'Бытие 5:24',
      verseText:
        'И ходил Енох пред Богом; и не стало его, потому что Бог взял его.',
      name: 'Енох (Бытие 5)',
      story:
        'Вместо громких подвигов Енох просто день за днём шёл рядом с Богом в живом общении. Почувствуй сегодня тихую радость ходить вместе с Господом среди обычных дел.',
    },
    {
      verseRef: 'Бытие 12:2',
      verseText:
        'И Я произведу от тебя великий народ, и благословлю тебя, и возвеличу имя твое, и будешь ты в благословение.',
      name: 'Авраам (Бытие 12)',
      story:
        'Призванный отправиться в путь, не зная всех подробностей впереди, Авраам доверился обетованию Божьему. Благословляя сегодня других, ты сам становишься источником света.',
    },
    {
      verseRef: 'Бытие 14:19',
      verseText:
        'Благословен Аврам от Бога Всевышнего, Владыки неба и земли.',
      name: 'Мелхиседек (Бытие 14)',
      story:
        'Навстречу уставшему после битвы Аврааму Мелхиседек вышел с хлебом, вином и словом благословения. Подари сегодня простое утешение человеку, который много трудился.',
    },
    {
      verseRef: 'Бытие 24:19',
      verseText:
        'Я начерпаю и для верблюдов твоих, пока не напьются все.',
      name: 'Ревекка (Бытие 24)',
      story:
        'Радостная щедрость Ревекки, напоившей не только странника, но и всех его верблюдов, открыла дорогу к большому благословению. Сделай сегодня чуточку больше добра, чем ожидают.',
    },
    {
      verseRef: 'Бытие 30:22',
      verseText:
        'И вспомнил Бог о Рахили, и услышал ее Бог, и отверз утробу ее.',
      name: 'Рахиль (Бытие 30)',
      story:
        'Среди долгих лет ожидания и тихих слёз Господь не забыл Рахиль и ответил на её молитву. И сегодня Бог бережно помнит все твои самые сокровенные просьбы.',
    },
    {
      verseRef: 'Исход 33:14',
      verseText:
        'Господь сказал ему: Сам Я пойду пред тобою, и введу тебя в покой.',
      name: 'Моисей (Исход 33)',
      story:
        'Прежде чем сделать шаг дальше по пустыне, Моисей просил прежде всего о присутствии Самого Бога. Это же присутствие сопровождает и успокаивает тебя сегодня.',
    },
    {
      verseRef: 'Числа 6:24-26',
      verseText:
        'Да благословит тебя Господь и сохранит тебя! Да призрит на тебя Господь светлым лицем Своим и помилует тебя!',
      name: 'Аарон (Числа 6)',
      story:
        'Каждый день Аарон произносил над народом светлое благословение мира, данное Самим Богом. Скажи сегодня доброе слово благословения, от которого просветлеет лицо ближнего.',
    },
    {
      verseRef: 'Иисус Навин 2:11',
      verseText:
        'Ибо Господь, Бог ваш, есть Бог на небе вверху и на земле внизу.',
      name: 'Раав (Иисус Навин 2)',
      story:
        'Несмотря на трудное прошлое, Раав смело признала живого Бога и спасла весь свой дом. Благодать Господня всегда открывает чистую страницу сердцу, которое Ему доверяет.',
    },
    {
      verseRef: 'Руфь 2:12',
      verseText:
        'Да воздаст Господь за это дело твое, и да будет тебе полная награда от Господа.',
      name: 'Вооз (Руфь 2)',
      story:
        'Своим уважением, честностью и тихой щедростью к Руфи Вооз отразил заботливую доброту Самого Бога. Прояви сегодня ту же деликатность и порядочность к окружающим.',
    },
    {
      verseRef: '1 Царств 3:10',
      verseText:
        'И сказал Самуил: говори, Господи, ибо слышит раб Твой.',
      name: 'Самуил (1 Царств 3)',
      story:
        'Ещё юным отроком Самуил научился в тишине ночи смиренно откликаться на голос Господа. Сердце, умеющее слушать, становится драгоценным сосудом мудрости.',
    },
    {
      verseRef: '4 Царств 6:16',
      verseText:
        'И сказал он: не бойся, потому что тех, которые с нами, больше, нежели тех, которые с ними.',
      name: 'Елисей (4 Царств 6)',
      story:
        'Когда слуга испугался окружения, Елисей помолился, чтобы открылись его глаза на невидимую охрану Божью. Посмотри сегодня выше видимых тревог на верность Господа.',
    },
    {
      verseRef: '4 Царств 5:14',
      verseText:
        'И пошел он и окунулся в Иордане семь раз, по слову человека Божия, и обновилось тело его, как тело малого ребенка.',
      name: 'Нееман (4 Царств 5)',
      story:
        'Отложив гордость и послушавшись простого совета, Нееман получил полное исцеление. Смирение часто открывает дверь к самым неожиданным милостям Божьим.',
    },
    {
      verseRef: '4 Царств 19:14',
      verseText:
        'И взял Езекия письмо из руки послов и прочитал его, и пошел в дом Господень, и развернул его Езекия пред лицем Господним.',
      name: 'Езекия (4 Царств 19)',
      story:
        'Получив тревожное известие, Езекия просто принёс письмо в храм и развернул его перед Богом в молитве. Разложи и ты свои конкретные заботы пред очами Господа.',
    },
    {
      verseRef: '4 Царств 23:25',
      verseText:
        'Подобного ему не было царя прежде его, который обратился бы к Господу всем сердцем своим, и всею душею своею, и всеми силами своими.',
      name: 'Иосия (4 Царств 22)',
      story:
        'Когда в храме нашли забытую книгу Закона, юный царь Иосия откликнулся всем сердцем и обновил жизнь народа. Даже один стих Писания, принятый искренне, обновляет весь день.',
    },
    {
      verseRef: 'Ездра 7:10',
      verseText:
        'Потому что Ездра расположил сердце свое к тому, чтобы изучать закон Господень и исполнять его.',
      name: 'Ездра (Ездра 7)',
      story:
        'Прежде чем учить других, Ездра расположил собственное сердце к чтению и исполнению Слова Божьего. Тихий пример верной жизни убеждает сильнее самых красивых речей.',
    },
    {
      verseRef: 'Иов 19:25',
      verseText:
        'А я знаю, Искупитель мой жив, и Он в последний день восставит из праха распадающуюся кожу мою сию.',
      name: 'Иов (Иов 19)',
      story:
        'Даже в самой глубокой скорби Иов искренне держался за живого Бога, не скрывая от Него своих вопросов. Честная вера, даже когда сердце устало, дорога Господу.',
    },
    {
      verseRef: 'Исаия 6:8',
      verseText:
        'И услышал я голос Господа, говорящего: кого Мне послать? и кто пойдет для Нас? И я сказал: вот я, пошли меня.',
      name: 'Исаия (Исаия 6)',
      story:
        'Испытав прощающую благодать Божью, Исаия с готовностью отозвался на Его призыв. Простое «Господи, вот я сегодня» делает плодотворным даже самый скромный труд.',
    },
    {
      verseRef: 'Иеремия 29:11',
      verseText:
        'Ибо только Я знаю намерения, какие имею о вас, говорит Господь, намерения во благо, а не на зло, чтобы дать вам будущность и надежду.',
      name: 'Иеремия (Иеремия 29)',
      story:
        'Даже во времена тревоги и изгнания Иеремия передавал людям обетование мира и надежды от Господа. Бог терпеливо и верно созидает благо и в твоей жизни.',
    },
    {
      verseRef: 'Луки 1:78-79',
      verseText:
        'По благоутробному милосердию Бога нашего, которым посетил нас Восток свыше.',
      name: 'Захария (Луки 1)',
      story:
        'После месяцев молчания Захария воспел милосердие Бога, направляющего наши ноги на путь мира. Даже тихие периоды ожидания созревают в глубокую благодарность.',
    },
    {
      verseRef: 'Иоанна 3:30',
      verseText:
        'Ему должно расти, а мне умаляться.',
      name: 'Иоанн Креститель (Иоанна 3)',
      story:
        'Не ища собственной славы, Иоанн Креститель радовался тому, чтобы указывать людям на Христа. Свободное и светлое смирение освобождает душу от всякого соперничества.',
    },
    {
      verseRef: 'Иоанна 1:41-42',
      verseText:
        'Он первый находит брата своего Симона и говорит ему: мы нашли Мессию; и привел его к Иисусу.',
      name: 'Андрей (Иоанна 1)',
      story:
        'Андрей не произносил долгих речей, но с радостью приводил людей к Иисусу, начав с собственного брата. Простое тёплое приглашение порой приносит огромный плод.',
    },
    {
      verseRef: 'Иоанна 1:47',
      verseText:
        'Иисус, увидев идущего к Нему Нафанаила, говорит о нем: вот подлинно Израильтянин, в котором нет лукавства.',
      name: 'Нафанаил (Иоанна 1)',
      story:
        'Иисус с радостью отметил искренность и прямоту Нафанаила. Жить сегодня без притворства и двойного дна естественно приносит мир и глубокое доверие.',
    },
    {
      verseRef: 'Иоанна 11:27',
      verseText:
        'Она говорит Ему: так, Господи! я верую, что Ты Христос, Сын Божий, грядущий в мир.',
      name: 'Марфа (Иоанна 11)',
      story:
        'Хлопотливая и заботливая в служении, Марфа посреди горя произнесла одно из самых светлых исповеданий веры в Евангелии. Деятельная любовь и живая вера идут рука об руку.',
    },
    {
      verseRef: 'Луки 19:5',
      verseText:
        'Закхей! сойди скорее, ибо сегодня надобно Мне быть у тебя в доме.',
      name: 'Закхей (Луки 19)',
      story:
        'Принятый личной любовью Иисуса, Закхей с радостью возместил прежние обиды и открыл сердце щедрости. Благодать Христа меняет человека глубже любых упрёков.',
    },
    {
      verseRef: 'Деяния 6:5',
      verseText:
        'Избрали Стефана, мужа, исполненного веры и Духа Святого.',
      name: 'Стефан (Деяния 7)',
      story:
        'Призванный сначала к скромному служению за столами, Стефан просиял удивительным миром, мудростью и прощением. Верность в простом служении воспитывает светлое сердце.',
    },
    {
      verseRef: 'Деяния 8:30',
      verseText:
        'Филипп подошел и, услышав, что он читает пророка Исаию, сказал: разумеешь ли, что читаешь?',
      name: 'Филипп (Деяния 8)',
      story:
        'Послушный водительству Духа, Филипп подошёл к одинокому путнику, чтобы спокойно разделить с ним свет Писания. Будь внимателен сегодня к человеку, идущему рядом по пути.',
    },
    {
      verseRef: 'Деяния 10:4',
      verseText:
        'Молитвы твои и милостыни твои пришли на память пред Богом.',
      name: 'Корнилий (Деяния 10)',
      story:
        'Корнилий верно молился и щедро помогал нуждающимся вместе со всем своим домом, и Господь почтил его искренность. Ни одно тихое доброе дело не остаётся незамеченным Отцом.',
    },
    {
      verseRef: 'Деяния 16:14',
      verseText:
        'Господь отверз сердце ее внимать тому, что говорил Павел.',
      name: 'Лидия (Деяния 16)',
      story:
        'Трудолюбивая и чуткая к Богу Лидия сначала открыла сердце Евангелию, а затем широко распахнула свой дом для путников. Гостеприимный дом становится тихой гаванью благодати.',
    },
    {
      verseRef: 'Деяния 18:26',
      verseText:
        'Услышав его, Акила и Прискилла приняли его и точнее объяснили ему путь Господень.',
      name: 'Прискилла и Акила (Деяния 18)',
      story:
        'Супруги, единые в ремесле и вере, Прискилла и Акила с тактом и любовью укрепляли других в познании Бога. Совместный честный труд и гостеприимство прекрасно прославляют Господа.',
    },
  ],
};

// =========================================================================
// 5. NEIGHBOR_LOVE_FR_RU — 60 conseils d’amour du prochain par langue
//    (90 au total par langue avec BONUS_BASE_FR_RU)
// =========================================================================

export const NEIGHBOR_LOVE_FR_RU: Record<FrRu, string[]> = {
  fr: [
    'Regarde chaleureusement dans les yeux le premier membre de ta famille ou collègue croisé aujourd’hui et offre-lui un vrai sourire.',
    'Écouter quelqu’un jusqu’au bout sans l’interrompre est l’un des plus beaux cadeaux d’amour que tu puisses offrir.',
    'Si la reconnaissance monte dans ton cœur pour quelqu’un aujourd’hui, exprime-la avant le coucher du soleil par un mot ou un message.',
    'Accueille un petit retard ou une maladresse par un paisible « prends ton temps, ce n’est rien » au lieu de l’impatience.',
    'Ne rationne jamais les « merci », « je t’apprécie » et « tu as bien travaillé » auprès de tes plus proches.',
    'Si une personne qui t’irrite traverse ton esprit, remplace la plainte par une prière de bénédiction de dix secondes.',
    'Regarde la caissière, le chauffeur ou l’agent d’entretien dans les yeux aujourd’hui pour lui adresser un « merci » sincère.',
    'Laisse toute comparaison de côté et applaudis de bon cœur lorsqu’un ami ou un voisin partage une bonne nouvelle.',
    'Regarde au-delà d’un ton un peu brusque pour discerner une fatigue ou une solitude cachée : la compassion rétablit vite la paix.',
    'Quand tu remarques une belle qualité chez quelqu’un aujourd’hui, félicite-le clairement et sur-le-champ.',
    'Face à un léger malentendu, dépose l’orgueil et offre le premier un humble et doux « je suis désolé ».',
    'Un appel de trois minutes à un parent ou à un aîné aujourd’hui lui apportera plus de joie que tu ne l’imagines.',
    'Partage discrètement un café chaud ou une petite gourmandise avec un collègue appliqué pour illuminer sa journée.',
    'Lorsqu’un proche souffre, rester assis paisiblement près de lui console souvent bien davantage que de rapides conseils.',
    'Détourne avec tact une conversation qui glisse vers la médisance afin de protéger la personne absente.',
    'Rappelle-toi un petit service rendu la semaine dernière et remercie-en la personne une seconde fois à l’improviste.',
    'Arriver à l’heure à un rendez-vous est une manière simple et claire de dire : « je respecte ton temps et ta personne ».',
    'Avant de reprendre un enfant, mets-toi à sa hauteur et demande-lui d’abord ce qu’il ressent dans son cœur.',
    'Repère aujourd’hui la personne la plus fatiguée sur ton chemin et offre-lui une parole sincère d’encouragement.',
    'Si une discussion s’échauffe, prends une minute de silence calme avant de répondre avec douceur et clarté.',
    'Garder fidèlement le secret qu’on t’a confié est un parfum discret et précieux de l’amour du Christ.',
    'Remarque la personne restée légèrement à l’écart dans un groupe et accueille-la chaleureusement par son prénom.',
    'Respecte les goûts et les habitudes différents des tiens avec un paisible « c’est bien aussi » plutôt que de vouloir corriger.',
    'Mets les écrans de côté pendant le temps en famille ce soir pour écouter avec affection le récit de la journée de chacun.',
    'Même lorsque tu dois refuser une demande, entoure ta limite de bienveillance et d’un respect sincère.',
    'Souviens-toi d’une personne qui t’a fait du bien aujourd’hui et bénis-la par son nom dans ta prière du soir.',
    'Accomplis discrètement une petite tâche ménagère à la place d’un proche fatigué sans le crier sur les toits.',
    'Regarde au-delà des apparences aujourd’hui et considère chaque voisin comme une personne profondément aimée de Dieu.',
    'Accueille un compliment avec un sourire simple et un « merci beaucoup » au lieu de le repousser par gêne.',
    'Envoie à un vieil ami un court message : « J’ai pensé à toi aujourd’hui et j’ai prié pour que Dieu te bénisse. »',
    'Exprime calmement une petite peine au moment opportun plutôt que de la laisser s’accumuler en silence.',
    'Quand un voisin a besoin d’aide, propose aussitôt le geste simple et concret que tu peux faire maintenant.',
    'Servir en premier le plat préféré de quelqu’un à table est une petite délicatesse qui bâtit une chaleur durable.',
    'Lorsque le service d’un proche te semble aller de soi, arrête-toi pour remercier Dieu de tout ce qu’il allège pour toi.',
    'Prononcer chaleureusement le prénom de ton interlocuteur adoucit immédiatement le climat de l’échange.',
    'Si quelqu’un reconnaît son erreur et s’excuse sincèrement, pardonne-lui de bon cœur sans tenir de compte.',
    'Adresse à tes voisins un signe de tête amical et un bonjour lumineux au lieu de passer les yeux baissés.',
    'Lorsque tu promets de prier pour quelqu’un, fais-le sans tarder ne serait-ce que trente secondes de tout cœur.',
    'Prends une profonde inspiration devant ta porte d’entrée afin que la hâte du travail ne déborde pas sur ta famille.',
    'Un petit mot écrit à la main ou une attention modeste laisse une trace chaleureuse bien au-delà de sa valeur.',
    'Se réjouir sincèrement de la réussite d’autrui enrichit ton propre cœur d’une paix profonde.',
    'Répondre avec patience à la petite question d’un enfant construit une confiance saine qui dure des années.',
    'Accomplir avec le sourire le petit rangement final que personne ne réclame réjouit secrètement le Seigneur.',
    'Renonce à vouloir modeler les autres selon tes attentes : confie-les à Dieu et aime-les en premier.',
    'Plutôt que de dire seulement « fais-moi signe si besoin », apporte un plat chaud ou une aide toute prête.',
    'Dans chaque échange aujourd’hui, retire une remarque critique et ajoute une parole qui fait du bien.',
    'En parlant avec une autre génération, écoute avec curiosité et respect au lieu de faire la leçon.',
    'Si quelqu’un te demande un coup de main, réponds avec entrain ce que tu peux faire sans montrer d’agacement.',
    'Brise la glace dans une relation devenue distante en envoyant le premier un salut simple et amical.',
    'N’oublie pas l’anniversaire ou une date marquante d’un ami ou d’un collègue : un vœu sincère approfondit la confiance.',
    'Chercher d’abord à comprendre avant d’exiger d’être compris dissout les tensions avec une rapidité étonnante.',
    'Pratique une générosité discrète sans chercher d’applaudissements : il suffit que le Père céleste le voie.',
    'Offre une boisson chaude et une présence calme avant d’essayer de raisonner une personne contrariée.',
    'Glisse aujourd’hui à une âme fatiguée un vrai « tu comptes beaucoup et tu fais du bon travail ».',
    'Ris volontiers de la petite joie d’un voisin et demeure doucement auprès de lui dans sa peine silencieuse.',
    'Respecter les temps de repos et les loisirs de chaque membre de la famille rend la vie commune encore plus douce.',
    'Regarde les autres avec l’espérance de ce que Dieu fait grandir en eux plutôt qu’à travers leurs erreurs passées.',
    'Dire à sa famille le soir « merci d’avoir partagé cette journée avec moi » transforme la maison en havre de paix.',
    'Te rappeler combien le Christ t’a pardonné gratuitement te donne la grâce de supporter ton prochain avec patience.',
    'Laisse aujourd’hui un doux reflet de la bonté de Jésus auprès de chaque personne que tu rencontreras.',
  ],
  ru: [
    'Посмотри с теплом в глаза первому близкому или коллеге, которого встретишь сегодня, и подари искреннюю улыбку.',
    'Выслушать человека до конца, не перебивая, — один из самых глубоких даров любви, который ты можешь преподнести.',
    'Если сегодня в сердце поднялась благодарность кому-то, выскажи её до заката в коротком слове или сообщении.',
    'Встречай чьё-то мелкое опоздание или оплошность мягким «не торопись, всё хорошо» вместо раздражения.',
    'Не скупись на слова «спасибо», «я тебя ценю» и «ты хорошо потрудился» среди самых родных людей.',
    'Если вспомнился человек, который тебя задел, замени недовольство десятисекундной молитвой о его благе.',
    'Посмотри сегодня в глаза кассиру, водителю или уборщику и скажи тёплое, искреннее «спасибо».',
    'Отложи сравнения и от всей души порадуйся, когда друг или сосед делится доброй новостью.',
    'За резким тоном собеседника попробуй разглядеть скрытую усталость или одиночество — сострадание быстро возвращает мир.',
    'Заметив сегодня в человеке настоящее доброе качество, скажи ему об этом ясно и сразу.',
    'При небольшом недоразумении отложи гордость и первым произнеси мягкое «прости меня».',
    'Трёхминутный звонок родителям или старшим родственникам сегодня подарит им больше радости, чем кажется.',
    'Незаметно угости усердного коллегу чашкой тёплого чая или небольшим лакомством просто ради улыбки.',
    'Когда близкому больно, тихо посидеть рядом с ним часто утешает гораздо глубже, чем быстрые советы.',
    'Деликатно переведи разговор в сторону от сплетен, чтобы защитить добрым словом того, кого нет в комнате.',
    'Вспомни небольшую услугу, которую тебе оказали на прошлой неделе, и неожиданно поблагодари за неё ещё раз.',
    'Приходить вовремя на встречу — один из самых понятных повседневных способов сказать: «я тебя уважаю».',
    'Прежде чем поправлять ребёнка, присядь на уровень его глаз и сначала спроси, что у него на сердце.',
    'Заметь сегодня самого уставшего человека вокруг и подари ему одно искреннее слово ободрения.',
    'Если спор накаляется, возьми одну спокойную минуту тишины, прежде чем ответить мягко и ясно.',
    'Верно хранить доверенную тебе тайну — тихое и чистое благоухание Христовой любви.',
    'Заметь того, кто держится немного в стороне в компании, и тепло поприветствуй его по имени.',
    'Уважай чужие вкусы и привычки спокойным «так тоже хорошо» вместо желания всё исправить по-своему.',
    'Отложи экраны во время семейного вечера, чтобы с любовью послушать рассказ каждого о прошедшем дне.',
    'Даже когда нужно отказать в просьбе, облеки свой отказ в доброту и искреннее уважение.',
    'Запомни одного человека, который проявил к тебе доброту сегодня, и благослови его по имени в вечерней молитве.',
    'Тихо выполни одно небольшое домашнее дело вместо уставшего родного человека, не ожидая похвалы.',
    'Смотри сегодня глубже внешности и видь в каждом ближнем драгоценную душу, любимую Богом.',
    'Принимай добрую похвалу светлым «большое спасибо», не отмахиваясь от неё со смущением.',
    'Напиши старому другу короткую строку: «Вспомнил о тебе сегодня и помолился о твоём мире и радости».',
    'Делись небольшими обидами мягко и спокойно вовремя, не позволяя им копиться в тишине.',
    'Когда ближнему нужна помощь, предложи сразу то простое и посильное дело, которое можешь сделать сейчас.',
    'Первым подать за столом любимое блюдо близкого — маленькое внимание, создающее глубокое тепло.',
    'Всякий раз, когда забота другого кажется привычной, остановись и поблагодари Бога за то, как он облегчает твой день.',
    'Ласковое обращение к человеку по имени мгновенно делает тон беседы теплее и ближе.',
    'Если человек искренне признал ошибку и попросил прощения, прости его свободно и без упрёков.',
    'Приветствуй соседей дружелюбным кивком и светлым «здравствуйте» вместо того, чтобы спешить мимо с опущенными глазами.',
    'Если пообещал помолиться за человека, не откладывай — вознеси за него искреннюю молитву прямо сейчас.',
    'Сделай спокойный вдох у порога дома, чтобы рабочая спешка не вылилась резкими словами на семью.',
    'Короткая записка от руки или скромный знак внимания согревают сердце намного дольше своей цены.',
    'Искренняя радость за успех другого человека наполняет твою собственную душу глубоким миром.',
    'Терпеливый ответ на простой детский вопрос закладывает здоровое доверие на долгие годы вперёд.',
    'С улыбкой взять на себя незаметную уборку, которую никто не замечает, особенно радует Господа.',
    'Отпусти стремление переделать людей под свой вкус — доверь их Богу и начни с бескорыстной любви.',
    'Вместо привычного «пиши, если что понадобится» принеси тёплый ужин или конкретную помощь.',
    'В каждой беседе сегодня убери одно критическое замечание и добавь одно живое слово благословения.',
    'Общаясь с людьми другого поколения, слушай с живым интересом и почтением вместо поучений.',
    'Когда тебя просят о помощи, откликнись доброжелательно на то, что в твоих силах, без усталого вздоха.',
    'Смягчи неловкую паузу в остывших отношениях, отправив первым простое и тёплое приветствие.',
    'Помнить о дне рождения или важной дате друга и коллеги с искренним пожеланием крепко растит доверие.',
    'Стремление сначала понять другого, прежде чем требовать понимания к себе, удивительно быстро гасит разлад.',
    'Твори тихое добро без желания быть замеченным — довольно того, что Небесный Отец видит втайне.',
    'Предложи чашку тёплого чая и спокойное участие прежде, чем пытаться убедить огорчённого человека доводами.',
    'Скажи сегодня одному уставшему человеку искренне: «Ты очень важен, и ты делаешь хорошее дело».',
    'От души улыбнись малой радости соседа и тихо побудь рядом, когда на его сердце ложится печаль.',
    'Уважение к отдыху и увлечениям каждого члена семьи делает совместное время дома ещё теплее.',
    'Смотри на людей через Божью надежду на то, кем они становятся, а не через их прошлые промахи.',
    'Привычка говорить родным вечером «спасибо, что ты был со мной сегодня» превращает дом в тихую пристань.',
    'Память о том, как щедро Христос простил тебя, даёт свежие силы терпеливо принимать ближних.',
    'Оставь сегодня тихий свет Христовой доброты в сердце каждого человека, с которым сведёт тебя дорога.',
  ],
};

// =========================================================================
// 6. STEWARDSHIP_WORK_FR_RU — 60 conseils de travail et gestion fidèle / langue
//    (90 au total par langue avec BONUS_BASE_FR_RU)
// =========================================================================

export const STEWARDSHIP_WORK_FR_RU: Record<FrRu, string[]> = {
  fr: [
    'Avant de commencer ton travail ou tes études, prie une minute en silence : « Seigneur, bénis l’ouvrage de mes mains par Ta sagesse. »',
    'Commencer dès le matin par la tâche la plus redoutée rend tout le reste de la journée étonnamment plus léger.',
    'Laisse les besoins réels de ta maison et la gratitude — et non le regard des autres — guider tes dépenses.',
    'Annoncer honnêtement et sans délai un fait difficile à tes collègues ou clients bâtit une confiance durable.',
    'Poser une question humble quand tu bloques est toujours plus sage et plus rapide que de deviner par orgueil.',
    'Mettre à part en premier une petite part reconnaissante pour la générosité apporte une vraie liberté à ton budget.',
    'Fermer les onglets superflus pour te concentrer vingt-cinq minutes sur un seul sujet améliore à la fois la qualité et le calme.',
    'Si une contrariété éclate au travail, prends dix minutes de prière et de recul avant de rédiger ta réponse.',
    'Considère ton temps et ton énergie comme des biens précieux confiés par Dieu : investis-les aujourd’hui avec soin.',
    'Face à une envie d’achat impulsif, laisse l’article de côté quarante-huit heures : la sagesse l’emporte presque toujours.',
    'Mets en valeur la contribution discrète d’un collègue en réunion plutôt que de chercher à attirer toute la lumière.',
    'Viser d’achever quatre-vingts pour cent d’un travail la veille de l’échéance remplace la panique par la sérénité.',
    'Un point hebdomadaire calme de dix minutes sur tes comptes, fait avec gratitude, évite bien des fuites inutiles.',
    'Mettre du soin dans les tâches répétitives comme pour le Seigneur ennoblit même le devoir le plus simple.',
    'Note aujourd’hui un enseignement pratique ou un conseil utile : ces petites notes deviennent une vraie maîtrise au fil des mois.',
    'Lorsqu’un revenu supplémentaire arrive, remercie d’abord Dieu puis décide calmement de l’épargne et du partage.',
    'Apporter un regard constructif quand les plaintes s’installent au bureau assainit doucement l’atmosphère.',
    'Lève-toi et étire-toi deux minutes chaque heure avant que la fatigue des yeux et du dos ne s’accumule.',
    'Relire attentivement un accord ou un contrat — même entre amis — est une gestion sage qui protège la confiance.',
    'Même lorsque les fruits poussent lentement, Dieu honore chaque journée où tu sèmes avec fidélité.',
    'Remplace la comparaison des salaires ou des titres par la joie d’exceller calmement à la place où Dieu t’a mis.',
    'Ajouter une ligne cordiale à un courriel professionnel un peu bref rend la collaboration bien plus fluide.',
    'Quand un long objectif d’étude intimide, concentre-toi simplement sur la seule page à maîtriser aujourd’hui.',
    'Rendre un objet ou une somme empruntés un jour avant la date prévue avec un merci fait briller ton intégrité.',
    'Vérifier une fois par mois les abonnements inutilisés libère une marge appréciable pour épargner et donner.',
    'Dans un choix délicat, fais passer « cela honore-t-il Dieu et ma conscience ? » avant le gain rapide.',
    'Ranger ton bureau et tes dossiers avant de quitter le travail double ta clarté dès le lendemain matin.',
    'Être constant, bienveillant et fiable au quotidien ouvre des portes plus durables que le seul brio.',
    'Regarde un interlocuteur exigeant comme une école silencieuse où Dieu fortifie ta patience et ton tact.',
    'Constituer pas à pas une modeste réserve de précaution protège la paix du foyer les jours d’imprévu.',
    'Si une autre idée que la tienne est retenue, soutiens l’objectif commun avec générosité et largeur d’esprit.',
    'Honore un vrai repos lors de ton jour de congé, en faisant confiance à Dieu pour soutenir le monde pendant ta pause.',
    'Résumer un dossier complexe en trois points limpides respecte le temps et l’attention de tes interlocuteurs.',
    'Rester humble dans les petites victoires en disant « par la grâce de Dieu » garde ton cœur ouvert à plus de sagesse.',
    'Aider discrètement un collègue à corriger un faux pas au lieu de le pointer du doigt transforme le travail en bénédiction.',
    'Consolider une compétence de base chaque mois construit peu à peu une assurance calme et solide.',
    'L’argent est un bon serviteur mais un maître dur : garde le Christ solidement au centre de ta paix.',
    'Quand un problème semble noué, couche les faits et les options simplement sur une feuille blanche en priant.',
    'Inscrire tes engagements aussitôt dans ton agenda au lieu de te fier à ta seule mémoire honore chaque promesse.',
    'Choisir la droiture plutôt que les raccourcis douteux au travail invite la bénédiction sûre de Dieu sur ta route.',
    'Montrer par l’exemple une diligence joyeuse et reconnaissante enseigne aux plus jeunes bien plus que de longs discours.',
    'Avant un achat important ou un changement professionnel, demande conseil à deux personnes sages et dignes de confiance.',
    'Rends grâces en silence aujourd’hui pour le travail honnête qui permet de garnir la table de ta famille.',
    'En cas d’erreur, laisse tomber les excuses et propose d’emblée une solution claire et responsable.',
    'Couper les notifications non urgentes durant tes plages de travail redonne une concentration nette et apaisée.',
    'Partager gratuitement une petite part de ton savoir-faire ouvre souvent une joie inattendue et de beaux liens.',
    'Consacrer cinq minutes de plus à soigner la finition d’un travail rehausse visiblement toute sa qualité.',
    'L’intendant sage demeure humble dans l’abondance et reconnaissant dans les saisons plus serrées.',
    'Lorsque l’on te félicite au travail, associe volontiers à cet éloge tous ceux qui t’ont aidé en chemin.',
    'Cocher au fur et à mesure les petites étapes accomplies le matin entretient un élan sain toute la journée.',
    'Les jours où l’étude ou le métier résiste, évite les reproches durs envers toi-même et encourage-toi à apprendre encore demain.',
    'Prendre soin de tes biens et réparer ce qui peut durer honore la belle création confiée par Dieu.',
    'Avant une négociation ou un entretien important, cherche d’abord à comprendre le besoin de l’autre et prie pour un accord juste.',
    'Ne saute pas tes repas et ne néglige pas ta santé sous prétexte d’urgence : veiller sur ton corps fait aussi partie de ta mission.',
    'Un différend au travail se règle bien plus proprement par un échange calme avec la personne concernée que par des plaintes derrière son dos.',
    'Même si ton poste paraît discret aujourd’hui, le Seigneur confie de grandes choses à celui qui est fidèle dans les petites.',
    'Au lieu de céder aux nouvelles économiques anxiogènes, concentre-toi sur une gestion honnête et sur la prière aujourd’hui.',
    'En achevant ta journée, confie ton labeur au Seigneur : « Reçois mon effort d’aujourd’hui et complète ce qui manque. »',
    'Un lieu de travail où s’unissent honnêteté et bienveillance devient par lui-même un beau témoignage du Royaume de Dieu.',
    'Savoir que ton véritable pourvoyeur est le Dieu fidèle et non ce monde pose une paix durable sur ton travail et tes finances.',
  ],
  ru: [
    'Перед началом работы или учёбы помолись одну тихую минуту: «Господи, благослови труд рук моих Своей мудростью».',
    'Если взяться с утра за самую неприятную задачу, которую хотелось отложить, весь остальной день станет заметно легче.',
    'Пусть расходами руководят реальные нужды семьи и благодарность, а не стремление произвести впечатление на других.',
    'Честно и заранее сообщить коллегам или заказчикам о непростых фактах строит по-настоящему прочное доверие.',
    'Смиренно задать вопрос, когда зашёл в тупик, всегда быстрее и мудрее, чем угадывать из гордости.',
    'Отделив сначала скромную долю благодарности для добрых дел и помощи, ты обретёшь тихую свободу в бюджете.',
    'Закрой лишние вкладки и сосредоточься на одном деле на двадцать пять минут — вырастут и качество, и спокойствие.',
    'Если на работе вспыхнуло раздражение, возьми десятиминутную паузу с молитвой, прежде чем писать ответ.',
    'Относись ко времени и силам как к драгоценному вкладу от Бога: вкладывай их сегодня бережно и осмысленно.',
    'Когда тянет на поспешную покупку, оставь вещь в стороне на двое суток — чаще всего побеждает спокойная трезвость.',
    'Отметь на встрече тихий вклад коллеги вместо того, чтобы спешить присвоить все заслуги себе.',
    'Привычка завершать основную часть дела за день до срока заменяет суету спокойным качеством.',
    'Спокойный десятиминутный разбор расходов раз в неделю с благодарностью незаметно закрывает лишние утечки.',
    'Исполняя даже привычные, однообразные дела тщательно, как для Господа, ты поднимаешь достоинство любого труда.',
    'Запиши сегодня один полезный приём или вывод — за несколько месяцев эти заметки сложатся в крепкое мастерство.',
    'Получив дополнительный доход, сначала поблагодари Бога и спокойно определи долю сбережений и щедрости.',
    'Добавив одно конструктивное слово там, где в коллективе началось ворчание, ты мягко оздоровишь обстановку.',
    'Вставай и разминайся по две минуты каждый час, пока не накопилась усталость в глазах и спине.',
    'Внимательно читать договорённости даже со знакомыми — разумная бережливость, сохраняющая мир и дружбу.',
    'Даже если плоды зреют медленно, Господь видит и ценит каждый день твоего верного посева.',
    'Смени сравнение доходов и должностей на радость расти в мастерстве именно там, куда поставил тебя Господь.',
    'Одна тёплая строка приветствия в деловом письме делает сотрудничество ощутимо мягче и плодотворнее.',
    'Когда большая учебная цель кажется далёкой, спокойно сосредоточься на одной странице, которую освоишь сегодня.',
    'Возвращать одолженные вещи или деньги на день раньше срока со словами благодарности хранит чистоту доброго имени.',
    'Раз в месяц пересматривая ненужные подписки и привычные траты, ты освобождаешь заметный запас для добрых целей.',
    'В трудном выборе ставь вопрос «угодно ли это Богу и чистой совести?» выше сиюминутной выгоды.',
    'Навести порядок на столе и в файлах перед уходом — значит удвоить ясность ума завтрашним утром.',
    'Надёжность, доброжелательность и честность в работе открывают более прочные двери, чем один лишь блеск способностей.',
    'Смотри на требовательного клиента или руководителя как на тихую школу, где Бог укрепляет твоё терпение.',
    'Постепенно собирая скромный запас на непредвиденный день, ты хранишь спокойствие дома в любую непогоду.',
    'Если выбрали не твоё предложение, поддержи общее дело великодушно и без обиды.',
    'Почитай настоящий отдых в выходной день, доверяя Богу держать мир, пока ты восстанавливаешь силы.',
    'Умение свести сложный отчёт к трём ясным мыслям бережёт время и силы всех участников.',
    'Смирение в малых победах со словами «по милости Божьей» оставляет сердце открытым для большей мудрости.',
    'Тихо помочь коллеге исправить промах вместо упрёков превращает рабочее место в пространство благодати.',
    'Укрепляя каждый месяц один базовый навык в своём деле, ты шаг за шагом обретаешь спокойную уверенность.',
    'Деньги — хороший слуга, но жёсткий господин: держи Христа в самом центре своего сердечного мира.',
    'Когда задача кажется запутанной, выпиши факты и варианты просто на чистом листе и помолись над ними.',
    'Сразу заносить договорённости в календарь, не полагаясь только на память, помогает верно держать слово.',
    'Выбор прямой честности вместо сомнительных обходных путей в делах привлекает надёжное Божье благословение.',
    'Подавать младшим пример спокойного усердия и благодарности учит гораздо сильнее долгих наставлений.',
    'Перед крупной покупкой или сменой работы не спеши: выслушай совет двух мудрых и надёжных людей.',
    'Поблагодари Бога тихо сегодня за честный труд, который приносит хлеб на стол твоей семьи.',
    'Если случилась ошибка, оставь оправдания и сразу предложи ясный, ответственный шаг для исправления.',
    'Отключив лишние уведомления на время сосредоточенной работы, ты вернёшь уму чистоту и тишину.',
    'Бескорыстно поделившись небольшой частью своих знаний, ты часто обретаешь неожиданную радость и добрые связи.',
    'Пять дополнительных минут на аккуратную доводку дела заметно поднимают уровень всего результата.',
    'Мудрый домостроитель остаётся скромным в достатке и благодарным в более тесное время.',
    'Когда тебя хвалят за результат, с радостью раздели доброе слово со всеми, кто помогал на пути.',
    'Отмечать выполненные утренние шаги один за другим создаёт ровный и светлый ритм на весь день.',
    'В трудный день учёбы или работы не ругай себя сурово — ободри сердце, что завтра сможешь понять ещё лучше.',
    'Бережное отношение к вещам и привычка чинить то, что ещё служит, прославляет мудрое творение Божье.',
    'Перед важными переговорами сначала постарайся понять нужду другой стороны и помолись о честном согласии.',
    'Не пропускай обед и не жертвуй здоровьем ради спешки: забота о теле — тоже часть вверенного тебе служения.',
    'Недоразумение на работе чище всего решается спокойным личным разговором, а не жалобами за спиной.',
    'Даже если сегодняшнее поручение кажется малым, верному в малом Господь доверяет большее.',
    'Вместо тревоги от беспокойных экономических новостей сосредоточься сегодня на честном порядке и молитве.',
    'Завершая рабочий день, передай свой труд Господу: «Прими сегодняшнее старание и восполни недостающее».',
    'Труд, в котором соединяются честность и доброе отношение к людям, сам по себе становится светлым свидетельством веры.',
    'Уверенность в том, что твой истинный Податель благ — верный Господь, дарует глубокий мир в работе и финансах.',
  ],
};
