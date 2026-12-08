import { DailyRhythmType, FiveElement, GraceColorInfo } from '../types/bible';

export type FrRu = 'fr' | 'ru';

// =========================================================================
// 1. Badges de tempérament créé / Бейджи сотворённого темперамента (5 par langue)
// =========================================================================
export const TEMPERAMENT_BADGE_FR_RU: Record<FrRu, Record<FiveElement, string>> = {
  fr: {
    wood: 'Croissance de Printemps',
    fire: 'Chaleur Solaire',
    earth: 'Terre Ferme',
    metal: 'Clarté d’Esprit',
    water: 'Sagesse Profonde',
  },
  ru: {
    wood: 'Весенний рост',
    fire: 'Солнечное тепло',
    earth: 'Надёжная опора',
    metal: 'Ясное различение',
    water: 'Глубокая мудрость',
  },
};

// =========================================================================
// 2. Titres de la météo spirituelle / Заголовки духовной погоды (15 × 5 = 75 par langue)
// =========================================================================
export const WEATHER_TITLES_FR_RU: Record<FrRu, Record<DailyRhythmType, string[]>> = {
  fr: {
    support: [
      'Pluie Douce de Renouveau',
      'Lumière Chaleureuse sur Votre Âme',
      'Force Paisible qui Vous Renouvelle',
      'Pluie de Grâce sur un Cœur Ouvert',
      'Paix du Christ Enveloppant Vos Pas',
      'Repos Paisible en de Verts Pâturages',
      'Tendre Provision pour Cette Journée',
      'Aube Fraîche d’une Ferme Espérance',
      'Abri Sûr dans la Bonté du Père',
      'Rosée Douce sur les Pensées Fatiguées',
      'Réponses Bienveillantes aux Prières Discrètes',
      'Miséricorde Illuminant Votre Matinée',
      'Réconfort Abondant Tout au Long du Chemin',
      'Souffle de Grâce qui Relève l’Esprit',
      'Douce Consolation dans la Présence de Dieu',
    ],
    harmony: [
      'Harmonie Sereine et Paix Intérieure',
      'Eaux Paisibles et Cœur Affermi',
      'Enraciné dans une Grâce Tranquille',
      'Cœur Calme Près des Eaux Claires',
      'Marcher au Rythme de la Grâce',
      'Gratitude et Paix au Même Pas',
      'Joie Discrète dans le Quotidien',
      'Centré dans la Présence du Seigneur',
      'Douce Obéissance Guidant la Journée',
      'Foi Simple Gardant Votre Cadence',
      'Assurance Paisible à Chaque Étape',
      'Heures Ordinaires Changées en Cadeaux',
      'Louange Sereine qui Monte du Cœur',
      'Équilibre Paisible Sous le Regard de Dieu',
      'Tranquille Fidélité qui Porte du Fruit',
    ],
    express: [
      'Chaleur et Bonté qui Rayonnent',
      'Partager la Lumière Autour de Vous',
      'Pas Féconds d’Amour Fraternel',
      'Porter la Douceur du Christ Aujourd’hui',
      'Sourires Bienveillants Ouvrant les Cœurs',
      'Paroles Reconnaissantes qui Éclairent',
      'Service Joyeux Portant un Bon Fruit',
      'Bonnes Œuvres dans une Joie Paisible',
      'Devenir un Canal de Réconfort',
      'Générosité Joyeuse qui Enrichit ce Jour',
      'Encouragement Sincère qui Réchauffe',
      'Petits Gestes Remplis de Grâce',
      'Paroles Douces Semant la Paix',
      'Tendre Attention Offerte au Prochain',
      'Amour Pratique qui Illumine la Maison',
    ],
    refine: [
      'Clarté d’Esprit et Bon Discernement',
      'Regard Limpide pour Vos Choix Clés',
      'Sagesse Sereine Mise en Pratique',
      'Sagesse de Dieu Éclairant le Sentier',
      'Déposer les Fardeaux Inutiles',
      'Réflexion Paisible pour Bien Choisir',
      'Cœur Ordonné Affermissant la Journée',
      'Humble Discernement Gardant la Paix',
      'Cap Clair sur l’Essentiel Aujourd’hui',
      'Douce Maîtrise Portant un Fruit Durable',
      'Yeux Clairs Tournés vers ce qui Est Vrai',
      'Courte Prière Réglant Votre Boussole',
      'Pensées Pures qui Apaisent l’Esprit',
      'Priorités Simples Guidées par la Parole',
      'Calme Lucidité au Cœur de l’Action',
    ],
    growth: [
      'Mûrir dans une Patience Paisible',
      'Une Pause pour une Sagesse Plus Profonde',
      'Grandir en Force dans l’Humilité',
      'Foi qui Mûrit au Fil de l’Attente',
      'Racines Plus Profondes en Christ',
      'Un Temps d’Arrêt qui Ouvre un Chemin',
      'Apprendre la Grâce dans la Simplicité',
      'Pas Sans Hâte aux Côtés du Seigneur',
      'Échanger la Précipitation Contre la Paix',
      'Semences de Patience Germant en Espérance',
      'Grandir en Confiance au Temps de Dieu',
      'Consolation sur les Petites Épreuves',
      'Endurance Paisible qui Vous Fortifie',
      'Cœur Façonné avec Douceur par le Père',
      'Persévérance Calme Sous une Main Fidèle',
    ],
  },
  ru: {
    support: [
      'Тихий дождь духовного обновления',
      'Тёплый свет над вашей душой',
      'Мирная сила, наполняющая сердце',
      'Весенний дождь Божьей милости',
      'Мир Христов, хранящий ваши шаги',
      'Покой у тихих вод и зелёных пажитей',
      'Заботливое провидение на этот день',
      'Свежий рассвет твёрдой надежды',
      'Надёжный покров Отчей любви',
      'Мягкая роса для уставших мыслей',
      'Тёплый отклик на тихую молитву',
      'Милость Божья, озаряющая утро',
      'Щедрое утешение на жизненном пути',
      'Дыхание благодати, укрепляющее дух',
      'Тихая поддержка в присутствии Господа',
    ],
    harmony: [
      'Спокойная гармония и внутренний мир',
      'Тихие воды и устойчивое сердце',
      'Укоренённость в мирной благодати',
      'Ясный покой в сердце сегодня',
      'Шаг в такт с Божьей добротой',
      'Благодарность и мир идут рядом',
      'Тихая радость в привычных делах',
      'Уверенность в близости Господа',
      'Кроткое послушание, украшающее день',
      'Простая вера, берегущая ваш ритм',
      'Спокойное доверие на каждом шагу',
      'Обычные часы, ставшие даром',
      'Тихая хвала в глубине души',
      'Мирное равновесие под взором Творца',
      'Ровная верность, приносящая добрый плод',
    ],
    express: [
      'Тепло и доброта, льющиеся к людям',
      'Делиться светом с окружающими',
      'Плодотворные шаги искренней любви',
      'Нести мягкое тепло Христа сегодня',
      'Добрая улыбка, открывающая сердца',
      'Благодарные слова, согревающие дом',
      'Радостный труд с добрым плодом',
      'Тихие дела милосердия и заботы',
      'Стать источником утешения для ближних',
      'Щедрость сердца, обогащающая день',
      'Искреннее ободрение, дарящее свет',
      'Малое служение с большой радостью',
      'Кроткая речь, сеющая согласие',
      'Внимательная забота о тех, кто рядом',
      'Живая доброта, украшающая общение',
    ],
    refine: [
      'Ясное различение и здравый выбор',
      'Чёткий взгляд на важные решения',
      'Спокойная мудрость в действии',
      'Божья премудрость, освещающая путь',
      'Освобождение от лишних тревог',
      'Тихое размышление для верного шага',
      'Упорядоченное сердце — опора дня',
      'Смиренное рассуждение, хранящее мир',
      'Ясное внимание к самому главному',
      'Спокойная сдержанность с добрым плодом',
      'Чистый взгляд на истинную ценность',
      'Краткая молитва, задающая верный курс',
      'Светлые мысли, укрепляющие ум',
      'Простые приоритеты в свете Писания',
      'Трезвая ясность посреди дневных забот',
    ],
    growth: [
      'Зрелость через спокойное терпение',
      'Пауза для более глубокой мудрости',
      'Возрастание в силе и смирении',
      'Вера, крепнущая в тихом ожидании',
      'Глубокие корни доверия Христу',
      'Короткая остановка, открывающая новый путь',
      'Урок благодати в простых обстоятельствах',
      'Неспешные шаги рядом с Господом',
      'Спокойствие вместо суетливой спешки',
      'Семена терпения, прорастающие надеждой',
      'Укрепление сердца в Божье время',
      'Утешение среди малых испытаний',
      'Тихая стойкость, закаляющая дух',
      'Бережное созидание сердца Отцом',
      'Спокойное постоянство под верной рукой',
    ],
  },
};

// =========================================================================
// 3. Climat du cœur (5 tempéraments × 5 rythmes × 3 = 75 par langue)
// =========================================================================
export const HEART_CLIMATE_FR_RU: Record<
  FrRu,
  Record<FiveElement, Record<DailyRhythmType, string[]>>
> = {
  fr: {
    wood: {
      support: [
        'Dieu a déposé en vous un élan de vie semblable au printemps, et cette journée apporte une grâce fraîche comme une pluie douce sur la terre. Recevez cette force nouvelle avec un cœur reconnaissant.',
        'La main du Créateur qui fait germer les bourgeons après l’hiver ravive aujourd’hui votre énergie intérieure. Confiez-Lui un projet cher dans la prière et avancez avec joie.',
        'Un soutien discret et bienveillant accompagne vos pas aujourd’hui. Déposez les soucis trop lourds devant le Seigneur et accueillez ce jour avec gratitude.',
      ],
      harmony: [
        'Votre goût naturel pour la croissance s’accorde paisiblement au rythme de cette journée. Des pas réguliers et sans hâte porteront un fruit durable et joyeux.',
        'Votre fidélité à faire grandir ce qui vous est confié trouve aujourd’hui un calme profond. Savourez chaque petit progrès comme un don de Dieu.',
        'Sans précipitation, la main bienveillante du Seigneur guide chacun de vos gestes. Semez aujourd’hui avec constance et paix là où vous êtes placé.',
      ],
      express: [
        'De bonnes idées et des paroles d’encouragement jaillissent facilement de votre cœur aujourd’hui. Prenez de courtes pauses pour que votre enthousiasme demeure paisible.',
        'Votre créativité et votre dynamisme donnés par Dieu peuvent devenir une aide précieuse pour quelqu’un aujourd’hui. Respirez entre deux tâches avec une brève prière de merci.',
        'Un petit geste d’attention posé avec amour apportera plus de joie que vous ne l’imaginez. Laissez la grâce de Dieu rayonner simplement autour de vous.',
      ],
      refine: [
        'Comme on taille un rameau vigoureux pour qu’il porte un fruit plus riche, choisir aujourd’hui vos vraies priorités devant Dieu vous apportera une grande clarté.',
        'Lorsque mille projets se bousculent, arrêtez-vous sur un seul verset d’Écriture. Une obéissance simple met de l’ordre dans une journée bien remplie.',
        'Ralentir un instant pour demander la sagesse du Seigneur rend l’essentiel beaucoup plus net. Un programme allégé vous ouvrira une vraie paix intérieure.',
      ],
      growth: [
        'Même si certains projets avancent plus lentement que prévu, souvenez-vous que le vent affermit les racines de l’arbre. Dieu fortifie silencieusement votre cœur.',
        'Quand un imprévu bouscule votre rythme, le Seigneur prépare parfois un chemin plus sûr. Quittez la hâte et appuyez-vous humblement sur Sa fidélité.',
        'Votre patience d’aujourd’hui fait grandir votre foi en profondeur. Tenez la main du Seigneur et avancez un pas après l’autre sans crainte.',
      ],
    },
    fire: {
      support: [
        'Votre nature chaleureuse et lumineuse reçoit aujourd’hui un souffle frais d’encouragement. Laissez votre joie sincère éclairer doucement votre foyer et votre travail.',
        'Le Seigneur connaît votre ardeur et votre franchise, et Il vous renouvelle aujourd’hui dans une paix apaisante. Accueillez Son amour avant de le partager.',
        'Une douce chaleur revient aujourd’hui sur un cœur peut-être un peu fatigué. Chaque merci prononcé devant Dieu ravive la lumière en vous.',
      ],
      harmony: [
        'Votre sincérité et votre bienveillance rayonnent avec naturel tout au long de cette journée. Offrez un mot chaleureux à un proche ou à un collègue.',
        'La lumière que Dieu a mise dans votre cœur demeure calme et constante aujourd’hui. Votre simple sourire peut apporter une vraie paix autour de vous.',
        'Sans effort excessif, votre cœur vrai touche positivement les personnes que vous croisez. Prenez le temps de compter les grâces discrètes de ce jour.',
      ],
      express: [
        'Votre cœur généreux désire soutenir et encourager chacun autour de vous aujourd’hui. Veillez aussi à garder un court moment de repos silencieux pour votre propre âme.',
        'Votre joie de servir fleurit naturellement et réchauffe l’atmosphère. Une brève pause de prière en milieu de journée gardera votre cœur frais jusqu’au soir.',
        'Une parole sincère de reconnaissance dite par vous peut redonner courage à quelqu’un aujourd’hui. Reflétez la tendresse du Christ dans vos échanges.',
      ],
      refine: [
        'L’élan va vite aujourd’hui : faire une pause de dix secondes pour prier avant une réponse importante transforme la vivacité en douce sagesse.',
        'Même si vous aimeriez tout accomplir d’un coup, demandez au Seigneur un ordre clair et paisible. La douceur et la mesure protègent la paix de la journée.',
        'Comme une lampe brille le mieux quand sa flamme est abritée, un enthousiasme guidé par la prière éclaire avec justesse et réconfort.',
      ],
      growth: [
        'Si votre entrain semble plus discret que d’habitude, ne forcez rien. Reposez-vous près du Seigneur et laissez-Le renouveler doucement votre élan.',
        'Les journées plus calmes ne sont pas perdues : Dieu y restaure les forces profondes de votre cœur. Accordez-vous de la bienveillance aujourd’hui.',
        'Lorsque l’impatience frappe à la porte, confiez votre rythme au Christ. Sa paix calme le cœur bien mieux que tous nos efforts pressés.',
      ],
    },
    earth: {
      support: [
        'Dieu vous a façonné avec un esprit solide et accueillant, et cette journée enveloppe votre foyer et vos responsabilités d’une sérénité rassurante.',
        'Votre cœur fidèle trouve aujourd’hui un appui solide dans la bonté du Père. Vous avez toute la grâce nécessaire pour accomplir paisiblement ce qui vous attend.',
        'Comme un soleil doux réchauffe une terre fertile, la présence de Dieu apporte aujourd’hui repos et stabilité à votre esprit.',
      ],
      harmony: [
        'Votre constance tranquille s’accorde merveilleusement avec l’allure de cette journée. Remarquez les petites bénédictions fidèles qui fleurissent près de vous.',
        'Votre sens du service et de la fiabilité apporte de la paix à votre entourage aujourd’hui. Restez ancré dans la gratitude pour les choses simples.',
        'Un pas régulier et paisible vaut mieux que mille courses inquiètes. Aujourd’hui, votre fidélité discrète honore profondément le Seigneur.',
      ],
      express: [
        'Les autres se sentent en sécurité grâce à votre écoute bienveillante aujourd’hui. Remplissez d’abord votre cœur de la grâce de Dieu, puis donnez avec liberté.',
        'Votre hospitalité et votre attention pratique deviennent un véritable abri pour quelqu’un aujourd’hui. Partagez sans vous oublier devant le Seigneur.',
        'Une main tendue et une présence calme valent parfois plus qu’un long discours. Laissez la bonté du Père passer simplement par votre accueil.',
      ],
      refine: [
        'Si les habitudes semblent un peu lourdes aujourd’hui, demandez à Dieu un regard neuf et souple. Un léger ajustement allégera aussitôt votre fardeau.',
        'Votre désir de bien faire est précieux, mais confiez au Seigneur ce que vous ne pouvez pas porter seul. Sa sagesse dénoue ce qui paraissait figé.',
        'Prenez un moment pour distinguer ce qui est vraiment nécessaire de ce qui relève seulement de l’habitude. La simplicité rend le cœur léger.',
      ],
      growth: [
        'Les changements autour de vous peuvent sembler rapides, mais comme la pluie assouplit la terre avant les semailles, ce jour prépare une belle récolte.',
        'Même lorsque les repères bougent un peu, le Seigneur reste votre Rocher immuable. Appuyez-vous sur Sa fidélité pour traverser la nouveauté en paix.',
        'Accepter un petit changement avec confiance élargit votre cœur. Dieu fait souvent germer Ses meilleures bénédictions dans une terre renouvelée.',
      ],
    },
    metal: {
      support: [
        'Votre esprit clair et ordonné reçoit aujourd’hui un appui paisible : les idées complexes se démêlent et les choix droits deviennent limpides.',
        'Dieu honore votre recherche de droiture et de vérité en vous accordant aujourd’hui une grande paix intérieure. Avancez avec une assurance tranquille.',
        'Une clarté bienfaisante accompagne vos réflexions aujourd’hui. Remerciez le Seigneur qui guide votre jugement avec douceur et justesse.',
      ],
      harmony: [
        'Votre attachement à l’honnêteté et à la clarté s’accorde bien avec le calme de ce jour. Joignez à vos exigences un sourire patient et miséricordieux.',
        'Votre sens de l’ordre apporte sérénité et confiance dans tout ce que vous entreprenez aujourd’hui. Laissez aussi une place à la tendresse dans chaque échange.',
        'Lorsque la droiture marche avec la grâce, le cœur demeure en paix. Profitez aujourd’hui de cette belle harmonie intérieure.',
      ],
      express: [
        'Votre discernement juste et votre sens pratique aideront concrètement votre entourage aujourd’hui. Offrez toujours la vérité avec tact et chaleur.',
        'Vos paroles claires peuvent éclairer une situation confuse. Quand elles sont portées par la bienveillance du Christ, elles ouvrent vraiment les cœurs.',
        'Votre sérieux et votre fidélité inspirent confiance aujourd’hui. Ajoutez un mot d’encouragement à vos conseils pour édifier ceux qui vous écoutent.',
      ],
      refine: [
        'Prenez un instant avant de juger un détail contrariant : regarder la situation avec la miséricorde du Christ protège la paix dans chaque conversation.',
        'Votre exigence est une qualité, mais la grâce rappelle que nul n’est parfait. Choisissez aujourd’hui la patience avant la critique.',
        'En remettant votre besoin de tout maîtriser entre les mains de Dieu, votre esprit retrouve une clarté douce et apaisée.',
      ],
      growth: [
        'Si un imprévu dérange vos plans soigneusement préparés, gardez confiance : comme l’or affiné avec soin, la patience rend le cœur plus pur et plus fort.',
        'Les moments qui échappent à notre contrôle nous invitent à nous appuyer davantage sur le Christ. Laissez Sa grâce combler ce qui vous échappe.',
        'Relâcher un peu l’idée de la façon dont tout devrait se dérouler ouvre les yeux sur un chemin plus paisible préparé par Dieu.',
      ],
    },
    water: {
      support: [
        'Dieu vous a offert une sagesse profonde et réfléchie, et cette journée apporte une clarté nouvelle dans vos courts instants de prière.',
        'Le Seigneur comprend la finesse de votre cœur et vous donne aujourd’hui des pensées limpides pour aborder chaque rencontre avec paix.',
        'Comme une source claire rafraîchit une vallée paisible, la grâce de Dieu renouvelle aujourd’hui votre esprit. Respirez calmement et faites confiance.',
      ],
      harmony: [
        'Votre rythme calme et attentif vous sert d’ancre au milieu de l’agitation quotidienne. Marchez aujourd’hui dans une gratitude simple et profonde.',
        'Votre écoute discrète et votre regard juste brillent avec douceur aujourd’hui. Prenez le temps de remarquer les petites bontés semées sur votre route.',
        'Observer avec sérénité convient parfaitement à cette journée. Avancez sans précipitation, porté par la présence paisible du Seigneur.',
      ],
      express: [
        'Votre empathie est un cadeau précieux pour une personne proche aujourd’hui. Transformez une pensée bienveillante en un petit geste concret.',
        'Ne gardez pas pour vous seul la chaleur de votre cœur : un court message d’affection ou une écoute patiente apportera un vrai réconfort.',
        'Votre douceur aide les autres à déposer leurs soucis. Laissez la compassion du Christ couler naturellement à travers vos paroles aujourd’hui.',
      ],
      refine: [
        'Si vos pensées tournent trop vite, remettez l’inquiétude entre les mains de Dieu et concentrez-vous simplement sur le pas juste devant vous.',
        'Laissez de côté les scénarios compliqués pour reposer votre esprit sur un court verset biblique. La simplicité ramène aussitôt la paix.',
        'Quand le bruit intérieur grandit, murmurez : « Seigneur, donne-moi Ta paix », et laissez les eaux de votre cœur redevenir calmes.',
      ],
      growth: [
        'À force de vous adapter à tout le monde, votre esprit peut se fatiguer en silence. Accordez-vous aujourd’hui un vrai moment de repos dans les soins de Dieu.',
        'Même si tout le sentier n’est pas encore visible, la Parole de Dieu éclaire largement votre prochain pas fidèle. Avancez dans cette lumière.',
        'Les prières silencieuses offertes dans les jours incertains deviennent plus tard une source de consolation pour vous et pour d’autres.',
      ],
    },
  },
  ru: {
    wood: {
      support: [
        'Господь вложил в вас живое стремление к росту, подобное весне, и сегодня на ваше сердце сходит свежая благодать, как мягкий дождь на землю. Примите эти силы с благодарностью.',
        'Рука Творца, пробуждающая молодые ростки после зимы, сегодня обновляет ваш внутренний настрой. Принесите доброе начинание в молитве и смело сделайте первый шаг.',
        'Сегодня рядом с вами ощущается тихая и надёжная поддержка свыше. Отложите тяжёлые заботы и взгляните на этот день глазами благодарности.',
      ],
      harmony: [
        'Ваше естественное желание расти и созидать спокойно совпадает с ритмом сегодняшнего дня. Неспешные и верные шаги принесут радостный плод.',
        'Стремление бережно взращивать доверенное дело сегодня обретает глубокий внутренний мир. Радуйтесь каждому малому сдвигу как дару Божьему.',
        'Без спешки и суеты добрая рука Господа направляет ваши труды. Сейте сегодня верность и мир там, где вы находитесь.',
      ],
      express: [
        'Добрые идеи и слова ободрения легко рождаются в вашем сердце сегодня. Делайте короткие паузы между делами, чтобы усердие оставалось мирным.',
        'Творческий и деятельный склад, подаренный Богом, сегодня станет для кого-то настоящей поддержкой. Сохраняйте тишину души короткой благодарностью в течение дня.',
        'Небольшой шаг любви и внимания отзовётся гораздо большей радостью, чем кажется сначала. Щедро делитесь светом, который Господь дал вам.',
      ],
      refine: [
        'Как садовник бережно подрезает ветвь ради лучшего плода, так и сегодня выбор главных приоритетов перед Богом принесёт удивительную ясность.',
        'Когда мыслей и планов становится слишком много, остановите взгляд на одном стихе Писания. Простое послушание наведёт порядок в делах.',
        'Замедлиться на минуту и попросить мудрости у Господа поможет отделить главное от второстепенного. Упорядоченный день подарит глубокий покой.',
      ],
      growth: [
        'Если дела движутся медленнее, чем хотелось бы, помните: ветер укрепляет корни дерева. Господь тихо созидает вашу внутреннюю стойкость.',
        'Даже когда планы меняются, Бог готовит для вас более надёжный путь. Отпустите спешку и смиренно доверьтесь Его водительству.',
        'Сегодняшнее терпение растит вашу веру вглубь. Держитесь за руку Господа и спокойно делайте один верный шаг за другим.',
      ],
    },
    fire: {
      support: [
        'Ваше светлое и тёплое сердце сегодня получает свежий приток бодрости и утешения. Пусть искренняя радость согреет ваш дом и тех, кто рядом.',
        'Господь ценит вашу открытость и живое участие, даруя сегодня тихий мир и новые силы. Примите Его заботу с благодарной улыбкой.',
        'В уставшее сердце сегодня мягко возвращается тепло. Каждое искреннее «спасибо» Богу наполняет душу светом и радостью.',
      ],
      harmony: [
        'Ваша искренность и доброжелательность естественно сияют в течение всего дня. Подарите тёплое слово родным или коллеге.',
        'Светлый настрой, подаренный Богом, сегодня держится ровно и мягко. Ваша добрая улыбка способна принести мир в любое общение.',
        'Без лишних усилий ваша душевная открытость располагает к себе людей. Найдите минуту, чтобы пересчитать тихие милости этого дня.',
      ],
      express: [
        'Ваше щедрое сердце стремится поддержать и согреть окружающих сегодня. Не забудьте сберечь небольшой островок тихого отдыха и для собственной души.',
        'Желание помочь и послужить сегодня расцветает особенно ярко. Короткая молитвенная пауза днём поможет сохранить радость до самого вечера.',
        'Искреннее слово благодарности или похвалы из ваших уст придаст кому-то смелости. Пусть в ваших словах звучит мягкость Христа.',
      ],
      refine: [
        'Энергия дня движется быстро: десятисекундная молитва перед важным ответом превратит порыв в спокойную и добрую мудрость.',
        'Даже если хочется успеть всё сразу, попросите у Господа ясной последовательности. Мягкая сдержанность сохранит мир в сердце и в отношениях.',
        'Как пламя свечи светит ровнее в тихом укрытии, так и усердие, соединённое с молитвой, приносит больше всего тепла.',
      ],
      growth: [
        'Если сил и бодрости сегодня меньше обычного, не заставляйте себя через силу. Отдохните в присутствии Господа и позвольте Ему бережно обновить ваш дух.',
        'Тихие и сдержанные дни не проходят напрасно: в них Бог восстанавливает глубокие силы души. Отнеситесь к себе сегодня с кротостью.',
        'Когда нетерпение торопит вас вперёд, отдайте свой темп в руки Христа. Его мир успокаивает лучше любой поспешности.',
      ],
    },
    earth: {
      support: [
        'Бог наделил вас надёжным и заботливым сердцем, и сегодня Он окутывает ваш дом и дела тихим чувством уверенности и покоя.',
        'Ваша верность в повседневном сегодня получает прочную опору в Отчей доброте. Вам хватит сил спокойно исполнить всё намеченное.',
        'Как мягкое солнце согревает добрую почву, так присутствие Господа дарует сегодня вашему уму ясность и уютный покой.',
      ],
      harmony: [
        'Ваше спокойное постоянство прекрасно созвучно размеренному течению этого дня. Заметьте простые и верные благословения вокруг себя.',
        'Надёжность и забота, с которыми вы относитесь к делам, приносят мир вашим близким. Храните благодарность за тихую красоту обычного дня.',
        'Ровный и верный шаг надёжнее любой суеты. Ваше незаметное усердие сегодня глубоко угодно Господу.',
      ],
      express: [
        'Людям спокойно и тепло рядом с вашим внимательным сердцем. Наполните сначала собственную душу Божьей благодатью, а затем щедро делитесь ею.',
        'Ваше гостеприимство и практическая забота сегодня станут для кого-то настоящим утешением. Служите с радостью и без внутреннего надрыва.',
        'Спокойное присутствие и готовность выслушать подчас дороже длинных советов. Пусть Отцовская доброта проявляется через вашу теплоту.',
      ],
      refine: [
        'Если привычный порядок кажется сегодня тяжеловатым, попросите у Бога свежий взгляд и мягкую гибкость. Небольшая перемена облегчит ношу.',
        'Ваша ответственность ценна, но не пытайтесь нести в одиночку то, что принадлежит Господу. Его мудрость мягко развяжет затянувшийся узел.',
        'Отделите сегодня действительно нужное от того, что держится лишь по привычке. Простота вернёт сердцу лёгкость и мир.',
      ],
      growth: [
        'Перемены вокруг могут казаться быстрыми, но как дождь размягчает землю перед всходами, так этот день готовит добрый урожай.',
        'Даже когда привычные обстоятельства сдвигаются, Господь остаётся вашей неизменной Скалой. Опирайтесь на Его верность с миром.',
        'Спокойное принятие малых перемен расширяет сердце. Бог нередко взращивает лучшие плоды там, где мы учимся доверять Ему заново.',
      ],
    },
    metal: {
      support: [
        'Ваш ясный и собранный ум сегодня получает надёжную поддержку: сложные мысли выстраиваются в порядок, а верные решения становятся очевидными.',
        'Господь благословляет ваше стремление к честности и чистоте, даруя сегодня глубокий покой. Двигайтесь вперёд со спокойной уверенностью.',
        'Светлая ясность сопровождает сегодня ваши размышления. Поблагодарите Бога за мудрость, соединяющую правду и доброту.',
      ],
      harmony: [
        'Ваша любовь к честности и порядку гармонично сочетается со спокойствием этого дня. Дополните высокие требования мягкой и великодушной улыбкой.',
        'Ясность в словах и делах приносит уверенность всем, кто трудится рядом с вами. Пусть строгость всегда идёт рука об руку с милостью.',
        'Когда принципиальность согрета благодатью, в душе царит тихий мир. Проживите этот день в светлой собранности.',
      ],
      express: [
        'Ваша трезвая проницательность и аккуратность помогут другим решить непростую задачу. Говорите правду мягко, с уважением и теплом.',
        'Точное и спокойное слово сегодня внесёт ясность туда, где царила путаница. Произнесённое с любовью Христовой, оно откроет сердца.',
        'Ваша верность слову вдохновляет окружающих. Добавьте к делу доброе ободрение, чтобы поддержать тех, кто рядом.',
      ],
      refine: [
        'Сделайте короткую паузу, прежде чем строго оценивать чужую ошибку: взгляд, полный милосердия Христа, сбережёт мир в любом разговоре.',
        'Стремление к совершенству полезно, но благодать напоминает о терпении к человеческой немощи. Выберите сегодня снисходительность вместо упрёка.',
        'Отдав стремление всё проконтролировать в руки Божьи, вы почувствуете, как уходит внутреннее напряжение и возвращается ясность.',
      ],
      growth: [
        'Если неожиданность нарушит тщательно составленные планы, сохраняйте мир: как золото очищается в горниле, так терпение углубляет вашу силу.',
        'Обстоятельства, неподвластные нашему расчёту, учат крепче опираться на Христа. Позвольте Его благодати восполнить то, что не в ваших силах.',
        'Отпустив жёсткое представление о том, как всё должно сложиться, вы увидите более добрый путь, уже приготовленный Богом.',
      ],
    },
    water: {
      support: [
        'Бог одарил вас глубокой и вдумчивой мудростью, и сегодня в тихие минуты молитвы к вам приходит свежая ясность.',
        'Господь знает чуткость вашего сердца и дарует сегодня нужные мысли и мир для каждого разговора.',
        'Как чистый родник освежает тихую долину, так Божий мир обновляет сегодня ваши размышления. Сделайте глубокий вдох и доверьтесь Ему.',
      ],
      harmony: [
        'Ваш спокойный и созерцательный ритм хранит вас посреди дневного шума. Идите сегодня вперёд с тихой и глубокой благодарностью.',
        'Ваша деликатная чуткость и внимательный взгляд сегодня особенно уместны. Замечайте тихие милости, вплетённые в обычный ход дня.',
        'Спокойное наблюдение прекрасно подходит к сегодняшнему темпу. Не торопитесь и храните мир в присутствии Господа.',
      ],
      express: [
        'Ваше искреннее сочувствие сегодня способно утешить человека, мимо которого прошли другие. Превратите добрую мысль в маленький тёплый поступок.',
        'Не оставляйте заботу только в мыслях: короткое тёплое сообщение или внимательное выслушивание станут живым даром для ближнего.',
        'Рядом с вашей мягкостью людям легче выдохнуть и обрести покой. Позвольте состраданию Христа свободно проявляться через вас.',
      ],
      refine: [
        'Когда мысли начинают кружиться слишком быстро, передайте тревоги о завтрашнем дне в молитве и сосредоточьтесь только на одном текущем шаге.',
        'Отпустите воображаемые опасения и дайте уму отдохнуть на коротком стихе из Писания. Простота веры быстро возвращает тишину.',
        'Если внутри нарастает шум, тихо прошепчите: «Господи, даруй мне Твой мир», — и позвольте волнам сердца улечься.',
      ],
      growth: [
        'Постоянное стремление подстроиться под всех вокруг незаметно утомляет душу. Позвольте Господу сегодня позаботиться прежде всего о вашем покое.',
        'Даже если впереди виден не весь путь, Слово Божье даёт достаточно света для следующего верного шага. Доверьтесь этому свету.',
        'Тихие молитвы, вознесённые в дни неясности, со временем превращаются в живой источник утешения для вас и для других.',
      ],
    },
  },
};

// =========================================================================
// 4. Méditations saisonnières du ciel / Сезонные размышления о творении (12 par langue)
// =========================================================================
export const NIGHT_SKY_BASE_FR_RU: Record<FrRu, Array<{ title: string; body: string }>> = {
  fr: [
    {
      title: 'Étoile du Premier Printemps · Nouveaux Commencements',
      body: 'Comme les premières étoiles claires qui annoncent le printemps, Dieu se réjouit de faire une chose nouvelle dans votre vie. Ouvrez cette journée en faisant confiance au Créateur qui renouvelle toute chose.',
    },
    {
      title: 'Pléiades du Printemps · Ordre Fidèle',
      body: 'Tout comme les Pléiades mentionnées dans le livre de Job gardent fidèlement leur place dans le ciel, l’ordre bienveillant de Dieu soutient aujourd’hui votre persévérance discrète.',
    },
    {
      title: 'Lumières Jumelles d’Été · Fraternité et Partage',
      body: 'Comme deux étoiles qui brillent côte à côte dans la nuit, Dieu nous a créés pour l’encouragement mutuel et la communion. Soyez une présence chaleureuse dans vos conversations aujourd’hui.',
    },
    {
      title: 'Voie Lactée d’Été · Abri du Foyer',
      body: 'Souvenez-vous de Dieu montrant le ciel étoilé à Abraham pour bénir sa maison. Priez aujourd’hui pour que la douce protection du Seigneur repose sur votre foyer et sur vos proches.',
    },
    {
      title: 'Soleil et Étoiles · Appel à Rayonner',
      body: 'Le Psaume 19 chante que les cieux racontent la gloire de Dieu et que le soleil s’élance avec joie sur sa course. Laissez votre bonté constante illuminer discrètement cette journée.',
    },
    {
      title: 'Ciel de Moisson · Fruits Fidèles',
      body: 'Comme le ciel de fin d’été veille sur la moisson qui mûrit, aucune de vos prières silencieuses ni aucun de vos efforts sincères n’échappe au regard attentif de Dieu.',
    },
    {
      title: 'Équinoxe d’Automne · Équilibre et Paix',
      body: 'À l’image de la lumière équilibrée de l’automne, Dieu est un Dieu d’ordre et de paix. Accueillez aujourd’hui un juste équilibre entre votre travail, votre repos et vos relations.',
    },
    {
      title: 'Étoiles d’Automne · Clarté Intérieure',
      body: 'Plus la nuit est profonde, plus la clarté des étoiles se révèle. Prenez du recul sur le bruit extérieur aujourd’hui et reposez-vous dans la vérité paisible de Dieu.',
    },
    {
      title: 'Étoile d’Hiver · Vision Guidée par l’Espérance',
      body: 'Comme l’étoile qui a guidé les mages vers le Christ, Dieu place des repères d’espérance sur votre chemin. Élevez votre regard au-delà des petits soucis de l’heure.',
    },
    {
      title: 'Orion au Cœur de l’Hiver · Endurance Fidèle',
      body: 'Comme la constellation d’Orion citée dans le livre de Job, la fidélité constante brille davantage dans les saisons exigeantes. Marchez aujourd’hui avec une patience sereine.',
    },
    {
      title: 'Étoile du Matin · Sagesse Fraîche',
      body: 'Comme l’étoile du matin qui se lève avant l’aurore, le Christ apporte une clarté nouvelle aux esprits fatigués. Demandez-Lui aujourd’hui une sagesse simple et lumineuse.',
    },
    {
      title: 'Ciel vers le Printemps · Douce Compassion',
      body: 'Portant déjà la promesse discrète du printemps, le ciel nocturne rappelle que Dieu console d’abord les cœurs sensibles. Laissez votre compassion bénir quelqu’un aujourd’hui.',
    },
  ],
  ru: [
    {
      title: 'Звезда ранней весны · Новое начало',
      body: 'Как первые ясные звёзды возвещают приход весны, так Господь с радостью творит новое в вашей жизни. Начните этот день с доверием Творцу, обновляющему всё.',
    },
    {
      title: 'Плеяды поздней весны · Верный порядок',
      body: 'Как Плеяды, упомянутые в книге Иова, неизменно хранят своё место на небе, так верный порядок Божий поддерживает сегодня ваше тихое и честное усердие.',
    },
    {
      title: 'Парные огни начала лета · Свет общения',
      body: 'Подобно двум звёздам, сияющим рядом в ночном небе, Бог создал нас для взаимной поддержки и дружбы. Станьте сегодня тёплым светом для собеседников.',
    },
    {
      title: 'Летний Млечный Путь · Покров над домом',
      body: 'Вспомните, как Господь показал Аврааму звёздное небо, обещая благословить его дом. Помолитесь сегодня о тихом покрове Божьем над вашей семьёй и близкими.',
    },
    {
      title: 'Летнее солнце и звёзды · Светлое призвание',
      body: 'Псалом 18 воспевает, что небеса проповедуют славу Божью, а солнце радостно совершает свой путь. Пусть ваша спокойная доброта светло сияет сегодня.',
    },
    {
      title: 'Небо жатвы · Верные плоды',
      body: 'Как небо над созревающим полем хранит время жатвы, так ни одна ваша тихая молитва и ни один искренний труд не остаются незамеченными перед Богом.',
    },
    {
      title: 'Осеннее равноденствие · Гармония и мир',
      body: 'Как уравновешенный свет осени, Господь есть Бог мира и согласия. Примите сегодня здоровое равновесие между трудом, отдыхом и общением.',
    },
    {
      title: 'Глубокое осеннее небо · Внутренняя ясность',
      body: 'Чем спокойнее и глубже вечернее небо, тем отчётливее сияют звёзды. Отойдите ненадолго от внешнего шума и отдохните в ясной истине Божьей.',
    },
    {
      title: 'Зимняя звезда надежды · Верный ориентир',
      body: 'Как звезда, указавшая мудрецам путь ко Христу, Бог ставит знаки надежды на вашей дороге. Поднимите взгляд выше мелких забот сегодняшнего дня.',
    },
    {
      title: 'Зимний Орион · Твёрдое постоянство',
      body: 'Как созвездие Ориона, названное в книге Иова, верность особенно ярко светит в непростое время года. Идите сегодня с тихим и крепким терпением.',
    },
    {
      title: 'Утренняя звезда · Свежая мудрость',
      body: 'Подобно утренней звезде перед самым рассветом, Христос приносит свежее прояснение уставшему уму. Попросите у Него сегодня чистой и своевременной мудрости.',
    },
    {
      title: 'Небо на пороге весны · Тихое милосердие',
      body: 'Храня в себе близкое дыхание весны, ночное небо напоминает, что Господь прежде всего утешает чуткие сердца. Пусть ваше сочувствие благословит кого-то сегодня.',
    },
  ],
};

// =========================================================================
// 5. Méditations bibliques du ciel et de la création (48 par langue; 60 total)
// =========================================================================
export const NIGHT_SKY_ROTATING_FR_RU: Record<FrRu, Array<{ title: string; body: string }>> = {
  fr: [
    {
      title: 'Job 38 · Quand les Étoiles du Matin Chantaient',
      body: 'Lorsque Dieu posa les fondations de la terre, les étoiles du matin éclatèrent en chants d’allégresse. Entrez dans cette journée en sachant que la création naît dans la joie du Créateur.',
    },
    {
      title: 'Genèse 9 · L’Arc-en-Ciel d’une Alliance Fidèle',
      body: 'Dieu a placé Son arc dans la nuée comme signe durable de Sa fidélité après l’orage. Derrière chaque nuage passager aujourd’hui demeure Sa promesse inchangée.',
    },
    {
      title: 'Exode 13 · Colonne de Nuée et de Feu',
      body: 'Le Seigneur a guidé Son peuple par une nuée le jour et une lumière chaleureuse la nuit. Faites-Lui confiance pour rester proche de votre matinée active jusqu’au soir paisible.',
    },
    {
      title: 'Psaume 104 · Revêtu de Lumière et de Majesté',
      body: 'Le Dieu qui déploie les cieux comme une tenture est votre Père attentif. Laissez Sa grandeur apaiser aujourd’hui chacune de vos petites inquiétudes.',
    },
    {
      title: 'Psaume 33 · Les Cieux Faits par Sa Parole',
      body: 'Les cieux ont été faits par la parole du Seigneur, et toute leur armée d’étoiles par Son souffle. Un seul verset fidèle garde aujourd’hui le pouvoir de relever votre cœur.',
    },
    {
      title: 'Psaume 148 · Le Chœur du Soleil, de la Lune et des Étoiles',
      body: 'Le soleil, la lune et toutes les étoiles lumineuses unissent leurs voix pour louer leur Créateur. Ajoutez aujourd’hui votre merci discret à ce grand chant de la création.',
    },
    {
      title: 'Psaume 139 · Sur les Ailes de l’Aurore',
      body: 'Même si vous preniez les ailes de l’aurore pour aller habiter au bout de la mer, la main droite de Dieu vous y tiendrait. Marchez aujourd’hui sans jamais vous croire seul.',
    },
    {
      title: 'Psaume 57 · Une Bonté qui Atteint les Cieux',
      body: 'Le psalmiste chante que la bonté de Dieu s’élève jusqu’aux cieux et Sa fidélité jusqu’aux nues. Reposez-vous dans une miséricorde plus vaste que toute faiblesse.',
    },
    {
      title: 'Jérémie 31 · Un Amour Ferme Comme l’Ordre du Ciel',
      body: 'Aussi sûrement que Dieu règle le soleil pour éclairer le jour et la lune pour la nuit, Son amour envers vous ne faillira jamais. Appuyez-vous sur la grâce fidèle du Christ.',
    },
    {
      title: 'Amos 5 · Celui qui Change l’Ombre en Matin',
      body: 'Celui qui a façonné les étoiles change l’ombre épaisse en matin lumineux. Invitez-Le aujourd’hui à éclairer toute pensée pesante dans votre cœur.',
    },
    {
      title: 'Malachie 4 · La Guérison dans Ses Rayons',
      body: 'Pour ceux qui honorent le Seigneur se lève le soleil de justice portant la guérison dans ses rayons. Priez pour un doux renouvellement de votre corps et de votre esprit.',
    },
    {
      title: '2 Pierre 1 · L’Étoile du Matin dans le Cœur',
      body: 'S’attacher à l’Écriture, c’est suivre une lampe qui brille jusqu’à ce que l’étoile du matin se lève dans le cœur. Laissez la Parole éclairer nettement votre prochain pas.',
    },
    {
      title: 'Apocalypse 22 · Là Où Il n’y Aura Plus de Nuit',
      body: 'Dans la cité éternelle de Dieu, il n’y aura plus de nuit car le Seigneur Lui-même sera la lumière. Portez cette espérance vivante au cœur de vos tâches simples.',
    },
    {
      title: 'Ésaïe 60 · Lève-toi et Sois Éclairé',
      body: 'Parce que la gloire du Seigneur se lève sur vous, vous pouvez répandre une clarté douce même dans les lieux fatigués. Réchauffez la journée de quelqu’un par une attention sincère.',
    },
    {
      title: 'Proverbes 4 · Un Sentier qui Brille Comme l’Aurore',
      body: 'Le sentier des justes est comme la lumière resplendissante dont l’éclat augmente jusqu’au milieu du jour. Confiez à Dieu un seul pas fidèle à la fois.',
    },
    {
      title: 'Matthieu 5 · Une Lumière Placée sur la Montagne',
      body: 'Jésus appelle Ses disciples la lumière du monde. Un travail honnête et un accueil bienveillant brillent aujourd’hui plus loin que vous ne le pensez.',
    },
    {
      title: 'Matthieu 6 · Les Oiseaux du Ciel Nourris Chaque Jour',
      body: 'Votre Père céleste nourrit chaque matin les oiseaux du ciel ; combien plus veillera-t-Il aujourd’hui avec fidélité sur vos besoins réels.',
    },
    {
      title: 'Néhémie 9 · Celui qui Conserve Chaque Étoile',
      body: 'Le Seigneur n’a pas seulement créé les cieux et toutes les étoiles ; Il les garde toutes en vie. Votre vie et votre famille reposent en sécurité dans ces mêmes mains.',
    },
    {
      title: 'Job 26 · La Sagesse qui Étend le Ciel du Nord',
      body: 'Dieu suspend la terre dans l’espace et maintient le ciel en parfait équilibre par une sagesse invisible. Demandez-Lui aujourd’hui une lumière qui dépasse vos limites.',
    },
    {
      title: 'Psaume 65 · La Joie du Levant au Couchant',
      body: 'Des portes du matin jusqu’à celles du soir, Dieu fait retentir des chants d’allégresse. Cherchez aujourd’hui un motif de gratitude au début comme à la fin du jour.',
    },
    {
      title: 'Psaume 103 · Une Compassion Haute Comme les Cieux',
      body: 'Autant les cieux sont élevés au-dessus de la terre, autant la bonté de Dieu est grande pour Ses enfants. Déposez les regrets d’hier et avancez librement.',
    },
    {
      title: 'Genèse 1 · Des Luminaires pour le Jour et le Repos',
      body: 'Dieu a placé le soleil et la lune pour harmoniser le travail du jour et le repos de la nuit. Honorez-Le aujourd’hui autant dans votre effort fidèle que dans votre calme.',
    },
    {
      title: 'Genèse 15 · Sortir de la Tente pour Regarder le Ciel',
      body: 'Dieu invita Abraham à sortir de sa tente étroite pour contempler le vaste ciel étoilé. Levez aujourd’hui votre regard au-dessus des soucis étroits vers Ses promesses.',
    },
    {
      title: 'Psaume 19 · Parcourir le Jour Comme le Soleil Levant',
      body: 'Comme le soleil du matin parcourt avec joie sa route d’un bout du ciel à l’autre, engagez-vous aujourd’hui dans vos tâches avec gratitude et sérénité.',
    },
    {
      title: 'Psaume 8 · Qui Est l’Homme pour que Tu Te Souviennes de Lui',
      body: 'En contemplant la lune et les étoiles façonnées par les doigts de Dieu, le psalmiste s’émerveille que le Créateur pense à chacun de nous. Vous êtes précieux à Ses yeux.',
    },
    {
      title: 'Ésaïe 40 · Il Appelle Chaque Étoile par Son Nom',
      body: 'Le Seigneur compte les étoiles et appelle chacune par son nom ; pas une seule ne manque. Il connaît aussi votre nom, votre fatigue et votre espoir aujourd’hui.',
    },
    {
      title: 'Psaume 147 · Il Guérit les Cœurs Brisés et Compte les Astres',
      body: 'Le même Dieu qui mesure l’immensité des cieux s’approche tout près pour panser les blessures du cœur. Apportez-Lui en toute confiance ce qui vous pèse.',
    },
    {
      title: 'Psaume 121 · Le Secours du Créateur du Ciel et de la Terre',
      body: 'Quand vous levez les yeux vers les montagnes et vers le ciel, souvenez-vous que votre secours vient du Seigneur qui a fait le ciel et la terre. Il ne sommeille jamais.',
    },
    {
      title: 'Lamentations 3 · Des Bontés Nouvelles Chaque Matin',
      body: 'Comme l’aube revient fidèlement après chaque nuit, les compassions du Seigneur se renouvellent chaque matin. Recevez ce jour comme une page fraîche de grâce.',
    },
    {
      title: 'Jean 1 · La Lumière Luit dans les Ténèbres',
      body: 'Le Christ est la vraie lumière qui éclaire tout homme, et l’obscurité ne peut l’éteindre. Marchez aujourd’hui dans la clarté paisible de Sa présence.',
    },
    {
      title: 'Jean 8 · Celui qui Me Suit Ne Marchera Pas dans le Noir',
      body: 'Jésus promet la lumière de la vie à ceux qui marchent à Sa suite. Lorsque le choix semble flou, un regard tourné vers Lui éclaire le bon chemin.',
    },
    {
      title: '2 Corinthiens 4 · La Lumière qui Brille dans Nos Cœurs',
      body: 'Le Dieu qui a dit que la lumière brille du sein des ténèbres a fait luire Sa clarté dans nos cœurs. Laissez cette paix intérieure rayonner sur vos proches.',
    },
    {
      title: 'Philippiens 2 · Briller Comme des Flambeaux dans le Monde',
      body: 'Sans murmures ni agitation, une vie simple et reconnaissante brille comme une lampe dans la nuit. Votre calme aujourd’hui est un témoignage silencieux de grâce.',
    },
    {
      title: 'Daniel 12 · La Clarté de Ceux qui Montrent la Justice',
      body: 'Ceux qui encouragent les autres sur un chemin droit brilleront comme l’éclat du ciel. Une parole juste et aimante aujourd’hui porte un écho durable.',
    },
    {
      title: 'Deutéronome 33 · Les Cieux Distillent la Rosée',
      body: 'Dans la bénédiction de Moïse, le ciel fait descendre sa douce rosée sur la terre qui se repose. Demandez au Seigneur d’arroser discrètement votre journée de Sa paix.',
    },
    {
      title: '1 Rois 19 · Un Murmure Doux et Léger',
      body: 'Dieu n’était ni dans l’ouragan ni dans le feu, mais dans un murmure doux et léger. Prenez quelques instants de silence aujourd’hui pour entendre Sa paix.',
    },
    {
      title: 'Psaume 36 · Dans Ta Lumière Nous Voyons la Lumière',
      body: 'Auprès du Seigneur se trouve la source de la vie, et c’est dans Sa lumière que nous voyons clair. Demandez-Lui aujourd’hui de guider votre regard.',
    },
    {
      title: 'Psaume 84 · Le Seigneur Est un Soleil et un Bouclier',
      body: 'Dieu est à la fois un soleil qui éclaire et un bouclier qui protège. Il ne refuse aucun bien à ceux qui marchent aujourd’hui dans la droiture.',
    },
    {
      title: 'Psaume 90 · D’Éternité en Éternité Tu Es Dieu',
      body: 'Avant que les montagnes ne naissent et que le ciel ne s’étende, Dieu était déjà fidèle. Enracinez votre journée pressée dans la paix de Son éternité.',
    },
    {
      title: 'Psaume 97 · La Lumière Est Semée pour le Juste',
      body: 'Le psalmiste déclare que la lumière est semée comme une graine sur le chemin des cœurs droits. Même discrète au matin, la joie finit par lever.',
    },
    {
      title: 'Psaume 113 · Du Levant au Couchant, Loué Soit le Seigneur',
      body: 'Du lever du soleil jusqu’à son coucher, la bonté de Dieu mérite notre louange. Transformez un moment ordinaire de votre après-midi en prière de merci.',
    },
    {
      title: 'Ésaïe 55 · Comme la Pluie et la Neige Descendent du Ciel',
      body: 'La pluie venue du ciel arrose la terre et fait germer le pain ; de même, la Parole de Dieu accomplit toujours Son œuvre bonne dans votre cœur.',
    },
    {
      title: 'Habacuc 3 · Sa Splendeur Couvre les Cieux',
      body: 'Même quand les saisons semblent incertaines, la gloire du Seigneur couvre les cieux et soutient nos pas. Gardez aujourd’hui une confiance sereine en Sa force.',
    },
    {
      title: 'Sophonie 3 · Il Se Réjouit à Ton Sujet avec des Chants',
      body: 'Le Créateur du ciel et de la terre est au milieu de vous et renouvelle votre cœur par Son amour. Accueillez aujourd’hui la douceur de cette certitude.',
    },
    {
      title: 'Romains 1 · La Création Révèle Sa Fidélité',
      body: 'En observant un nuage, un arbre ou la lumière du soir, le cœur attentif reconnaît la sagesse du Créateur. Prenez une minute pour admirer Son œuvre.',
    },
    {
      title: 'Colossiens 1 · Tout Subsiste en Christ',
      body: 'Toutes les choses visibles dans les cieux et sur la terre tiennent ensemble en Christ. Votre journée aussi repose entre des mains sages et sûres.',
    },
    {
      title: 'Hébreux 1 · Il Soutient l’Univers par Sa Parole',
      body: 'Celui qui soutient l’univers par Sa parole puissante veille aussi sur les détails simples de votre quotidien. Remettez-Lui vos projets en paix.',
    },
    {
      title: 'Jacques 1 · Le Père des Lumières Sans Ombre de Changement',
      body: 'Tout don excellent vient d’en haut, du Père des lumières chez qui il n’y a ni variation ni ombre. Appuyez-vous aujourd’hui sur Sa constance parfaite.',
    },
  ],
  ru: [
    {
      title: 'Иов 38 · Когда ликовали утренние звёзды',
      body: 'Когда Бог полагал основания земли, утренние звёзды вместе пели от радости. Вступите в этот день с мыслью, что всё творение рождено в радости Творца.',
    },
    {
      title: 'Бытие 9 · Радуга верного завета в облаках',
      body: 'Господь положил Свою радугу в облаке как вечный знак верности после дождя. За любой проходящей тучей сегодня остаётся Его неизменное обещание.',
    },
    {
      title: 'Исход 13 · Столп облачный днём и огненный ночью',
      body: 'Господь вёл Свой народ облаком при свете дня и тёплым огнём в темноте ночи. Доверьтесь Его близости от хлопотного утра до тихого вечера.',
    },
    {
      title: 'Псалом 103 · Одеяние из света и величия',
      body: 'Бог, простирающий небеса как шатёр, — ваш заботливый Отец. Пусть Его величие успокоит сегодня каждую мелкую тревогу в вашем сердце.',
    },
    {
      title: 'Псалом 32 · Небеса, сотворённые Словом Божьим',
      body: 'Словом Господа сотворены небеса, и духом уст Его — все звёзды. Один верный стих Писания и сегодня способен обновить и укрепить вашу душу.',
    },
    {
      title: 'Псалом 148 · Хор солнца, луны и сияющих звёзд',
      body: 'Солнце, луна и все звёзды света объединяются в дружной хвале своему Создателю. Добавьте сегодня тихое «благодарю» к этой великой песне творения.',
    },
    {
      title: 'Псалом 138 · На крыльях зари под рукой Господа',
      body: 'Даже если подняться на крыльях зари до края моря, и там правая рука Божья будет держать вас. Идите сегодня с покоем, зная, что вы не одни.',
    },
    {
      title: 'Псалом 56 · Милость, достигающая небес',
      body: 'Псалмопевец поёт, что милость Господа велика до небес и истина Его — до облаков. Отдохните сегодня под покровом прощения, шире любой ошибки.',
    },
    {
      title: 'Иеремия 31 · Любовь, верная как ход светил',
      body: 'Как верно Бог установил солнце для дня, а луну и звёзды для ночи, так неизменна Его любовь к вам. Обопритесь сегодня на верную благодать Христа.',
    },
    {
      title: 'Амос 5 · Творец звёзд, обращающий тьму в утро',
      body: 'Тот, Кто сотворил созвездия, превращает глубокую тень в ясное утро. Попросите Его озарить светом любую тяжёлую мысль в вашем сердце.',
    },
    {
      title: 'Малахия 4 · Исцеление в лучах правды',
      body: 'Для чтущих имя Господа восходит Солнце правды, несущее исцеление в лучах Своих. Помолитесь о мягком обновлении для тела и духа сегодня.',
    },
    {
      title: '2 Петра 1 · Утренняя звезда в сердце',
      body: 'Держаться Писания — значит идти за светильником, пока в сердце не взойдёт утренняя звезда. Пусть сегодняшнее Слово ясно осветит ваш следующий шаг.',
    },
    {
      title: 'Откровение 22 · Там, где не будет больше ночи',
      body: 'В вечном граде Божьем не будет ночи, потому что Сам Господь осветит его. Пронесите эту живую надежду через все простые дела сегодняшнего дня.',
    },
    {
      title: 'Исаия 60 · Восстань и светись Его светом',
      body: 'Поскольку слава Господа взошла над вами, вы можете мягко светить даже там, где люди устали. Согрейте чей-то день одним искренним добрым поступком.',
    },
    {
      title: 'Притчи 4 · Путь, светлеющий подобно заре',
      body: 'Стезя праведных — как светило лучезарное, которое светит всё ярче до полного дня. Доверьте Богу сегодня один спокойный и верный шаг.',
    },
    {
      title: 'Матфея 5 · Свет, поставленный на вершине горы',
      body: 'Иисус называет Своих учеников светом мира. Честный труд и доброжелательное приветствие сегодня светят гораздо дальше, чем вы думаете.',
    },
    {
      title: 'Матфея 6 · Небесный Отец питает птиц небесных',
      body: 'Ваш Небесный Отец каждое утро заботится о птицах в небе — тем более Он верно позаботится сегодня о ваших насущных нуждах.',
    },
    {
      title: 'Неемия 9 · Хранитель каждой звезды на небе',
      body: 'Господь не только сотворил небеса и всё воинство звёзд, но и сохраняет каждое творение. Ваша жизнь и ваш дом бережно хранятся в тех же руках.',
    },
    {
      title: 'Иов 26 · Мудрость, простёршая северное небо',
      body: 'Невидимой премудростью Бог держит землю и сохраняет совершенный порядок неба. Попросите у Него сегодня ясности, превосходящей ваши собственные силы.',
    },
    {
      title: 'Псалом 64 · Радость от рассвета до заката',
      body: 'От врат утра до врат вечера Господь наполняет день тихим ликованием. Найдите повод поблагодарить Его и в начале дня, и перед сном.',
    },
    {
      title: 'Псалом 102 · Милость, высокая как небеса',
      body: 'Как высоко небо над землёй, так велика милость Господа к Своим детям. Отпустите вчерашние сожаления и идите сегодня со свободным сердцем.',
    },
    {
      title: 'Бытие 1 · Светила для труда дня и покоя ночи',
      body: 'Бог поставил солнце и луну, чтобы гармонично чередовать дневной труд и ночной отдых. Почтите Его сегодня и верной работой, и мирным покоем.',
    },
    {
      title: 'Бытие 15 · Выйти из шатра и взглянуть на небо',
      body: 'Господь вывел Авраама из тесного шатра, чтобы он увидел бескрайнее звёздное небо. Поднимите сегодня взгляд от тесных забот к щедрым Божьим обещаниям.',
    },
    {
      title: 'Псалом 18 · Пройти день, как утреннее солнце',
      body: 'Как утреннее солнце с радостью проходит свой путь от края до края неба, так приступайте к сегодняшним делам с благодарностью и ясной целью.',
    },
    {
      title: 'Псалом 8 · Создатель звёзд помнит о человеке',
      body: 'Глядя на луну и звёзды, сотворённые перстами Божьими, псалмопевец удивляется, как бережно Творец помнит о каждом из нас. Вы дороги Его сердцу.',
    },
    {
      title: 'Исаия 40 · Он называет каждую звезду по имени',
      body: 'Господь выводит звёзды счётом и каждую зовёт по имени — ни одна не теряется. Так же точно Он знает ваше имя, усталость и надежду сегодня.',
    },
    {
      title: 'Псалом 146 · Исцеляющий сердца и знающий звёзды',
      body: 'Тот же Бог, Который исчисляет количество звёзд, бережно исцеляет сокрушённых сердцем. Принесите Ему в тихой молитве всё, что тревожит душу.',
    },
    {
      title: 'Псалом 120 · Помощь от Творца неба и земли',
      body: 'Поднимая взгляд к горам и небу, вспомните: ваша помощь приходит от Господа, сотворившего небо и землю. Он не дремлет, храня ваш путь.',
    },
    {
      title: 'Плач Иеремии 3 · Милость, обновляющаяся каждое утро',
      body: 'Как рассвет неизменно приходит после ночи, так милосердие Господа обновляется каждое утро. Примите этот день как чистую страницу благодати.',
    },
    {
      title: 'Иоанна 1 · Свет, который сияет во тьме',
      body: 'Христос есть истинный свет, просвещающий всякого человека, и никакая тень не может погасить его. Идите сегодня в мирном свете Его присутствия.',
    },
    {
      title: 'Иоанна 8 · Идущий за Мной будет иметь свет жизни',
      body: 'Иисус обещает свет жизни каждому, кто следует за Ним. Когда решение кажется неясным, один взгляд к Нему освещает верный шаг.',
    },
    {
      title: '2 Коринфянам 4 · Свет, озаривший наши сердца',
      body: 'Бог, повелевший свету воссиять из тьмы, озарил наши сердца Своим миром. Позвольте этому тихому внутреннему свету согревать ваших близких.',
    },
    {
      title: 'Филиппийцам 2 · Сиять, как светила в мире',
      body: 'Спокойная и благодарная жизнь без ропота светит, как чистая лампа в сумерках. Ваш мирный дух сегодня — тихое свидетельство Божьей любви.',
    },
    {
      title: 'Даниил 12 · Сияние тех, кто укрепляет правду',
      body: 'Направляющие других к добру и истине будут сиять, как свет небосвода. Одно честное и тёплое слово сегодня оставляет добрый след.',
    },
    {
      title: 'Второзаконие 33 · Небеса, кропящие тихой росой',
      body: 'В благословении Моисея небеса мягко орошают землю утренней росой. Попросите Господа незаметно напоить ваш день Своим тихим миром.',
    },
    {
      title: '3 Царств 19 · Веяние тихого ветра',
      body: 'Господь открылся пророку Илии не в буре и не в огне, а в веянии тихого ветра. Найдите сегодня несколько спокойных мгновений, чтобы услышать Его мир.',
    },
    {
      title: 'Псалом 35 · В Твоём свете мы видим свет',
      body: 'У Господа источник жизни, и в Его свете становятся ясными наши пути. Попросите Его сегодня направить ваш взгляд и мысли.',
    },
    {
      title: 'Псалом 83 · Господь есть солнце и щит',
      body: 'Бог одновременно и солнце, дарящее тепло, и щит, хранящий в дороге. Он щедро благословляет тех, кто идёт сегодня путём честности.',
    },
    {
      title: 'Псалом 89 · От века и до века Ты — Бог',
      body: 'Прежде чем родились горы и простёрлись небеса, Господь уже был верен. Укрепите свой занятой день в покое Его вечности.',
    },
    {
      title: 'Псалом 96 · Свет, посеянный для праведного',
      body: 'Писание говорит, что свет посеян, как доброе зерно, на пути чистых сердцем. Даже если утро сдержанное, тихая радость непременно взойдёт.',
    },
    {
      title: 'Псалом 112 · От восхода солнца до запада хвала Господу',
      body: 'От утренней зари до вечернего заката доброта Господа достойна благодарности. Превратите одну обычную минуту дня в тихую молитву хвалы.',
    },
    {
      title: 'Исаия 55 · Как дождь и снег сходят с неба',
      body: 'Небесный дождь питает землю и взращивает хлеб — так и Слово Божье неизменно совершает доброе дело в вашем сердце.',
    },
    {
      title: 'Аввакум 3 · Величие Его покрывает небеса',
      body: 'Даже когда времена кажутся непростыми, слава Господа покрывает небеса и укрепляет наши шаги. Храните сегодня спокойное доверие Его силе.',
    },
    {
      title: 'Софония 3 · Он обновит тебя Своей любовью',
      body: 'Творец неба и земли пребывает посреди вас и тихо обновляет сердце Своей любовью. Примите сегодня покой этой светлой истины.',
    },
    {
      title: 'Римлянам 1 · Творение свидетельствует о мудрости Божьей',
      body: 'Вглядываясь в облака, листву или вечерний свет, внимательное сердце узнаёт руку Создателя. Остановитесь на минуту, чтобы полюбоваться Его делом.',
    },
    {
      title: 'Колоссянам 1 · Всё держится Христом',
      body: 'Всё видимое на небесах и на земле сохраняет порядок и смысл во Христе. И ваш сегодняшний день надёжно покоится в Его мудрых руках.',
    },
    {
      title: 'Евреям 1 · Держащий вселенную Своим словом',
      body: 'Тот, Кто могущественным словом держит всю вселенную, бережно заботится и о простых подробностях вашей жизни. Доверьте Ему свои дела с миром.',
    },
    {
      title: 'Иакова 1 · Отец светов, у Которого нет перемены',
      body: 'Всякий добрый дар нисходит свыше, от Отца светов, у Которого нет тени перемен. Опирайтесь сегодня на Его совершенное постоянство.',
    },
  ],
};

// =========================================================================
// 6. Couleurs de grâce / Цвета благодати (36 couleurs distinctes par langue)
// =========================================================================
export const GRACE_COLORS_FR_RU: Record<FrRu, GraceColorInfo[]> = {
  fr: [
    {
      name: 'Vert Forêt',
      hex: '#22c55e',
      meaning: 'Verts pâturages et repos',
      reminderText: 'Chaque fois que vous voyez du vert aujourd’hui, rappelez-vous doucement : « L’Éternel est mon berger : je ne manquerai de rien. »',
    },
    {
      name: 'Bleu Saphir',
      hex: '#3b82f6',
      meaning: 'Paix céleste et confiance',
      reminderText: 'À chaque nuance de bleu aperçue aujourd’hui, souvenez-vous de la promesse de Jésus : « Je vous donne Ma paix. »',
    },
    {
      name: 'Ambre Doré',
      hex: '#f59e0b',
      meaning: 'Lumière et direction',
      reminderText: 'Quand une touche dorée attire votre regard, rappelez-vous : « Ta parole est une lampe à mes pieds et une lumière sur mon sentier. »',
    },
    {
      name: 'Feuille d’Olivier',
      hex: '#84cc16',
      meaning: 'Paix et espérance renouvelée',
      reminderText: 'Comme le rameau d’olivier après l’orage, laissez le vert tendre vous inviter à prier pour la paix dans votre foyer.',
    },
    {
      name: 'Azur Serein',
      hex: '#38bdf8',
      meaning: 'Souffle clair et calme',
      reminderText: 'Chaque regard vers le bleu clair vous invite à relâcher les épaules et à murmurer : « Seigneur, marche avec moi. »',
    },
    {
      name: 'Rose Aurore',
      hex: '#f43f5e',
      meaning: 'Amour chaleureux et miséricorde',
      reminderText: 'Lorsque vous voyez des tons rosés aujourd’hui, choisissez une parole supplémentaire de douceur envers quelqu’un près de vous.',
    },
    {
      name: 'Émeraude Vive',
      hex: '#10b981',
      meaning: 'Vie nouvelle et croissance',
      reminderText: 'Que le vert émeraude vous rappelle que chaque petite semence fidèle grandit sûrement au temps de Dieu.',
    },
    {
      name: 'Lavande de Grâce',
      hex: '#a855f7',
      meaning: 'Prière paisible et recueillement',
      reminderText: 'À la vue d’un violet doux aujourd’hui, arrêtez-vous dix secondes pour offrir à Dieu une courte prière de gratitude.',
    },
    {
      name: 'Terre Cuite Douce',
      hex: '#ea580c',
      meaning: 'Constance et fidélité',
      reminderText: 'Les teintes chaudes de la terre vous rappellent d’honorer Dieu avec droiture dans votre travail ordinaire.',
    },
    {
      name: 'Indigo Royal',
      hex: '#6366f1',
      meaning: 'Discernement et calme assurance',
      reminderText: 'L’indigo profond vous invite à vous appuyer aujourd’hui sur la sagesse stable et le courage paisible du Seigneur.',
    },
    {
      name: 'Ivoire Pur',
      hex: '#e2e8f0',
      meaning: 'Cœur pur et nouveau départ',
      reminderText: 'Le blanc ivoire vous rappelle que les bontés du Seigneur sont toutes nouvelles pour vous dès ce matin.',
    },
    {
      name: 'Corail du Soir',
      hex: '#fb7185',
      meaning: 'Gratitude et chaleur fraternelle',
      reminderText: 'Quand une note corail paraît aujourd’hui, pensez à une personne chère et priez une courte bénédiction sur elle.',
    },
    {
      name: 'Vert Cèdre',
      hex: '#15803d',
      meaning: 'Racines profondes et stabilité',
      reminderText: 'En voyant un vert profond aujourd’hui, imaginez la paix solide d’une vie plantée dans la maison de Dieu.',
    },
    {
      name: 'Rose du Matin',
      hex: '#fda4af',
      meaning: 'Tendre miséricorde matinale',
      reminderText: 'Que ce rose pâle vous rappelle que la compassion de Dieu vous accueille fraîchement après chaque nuit.',
    },
    {
      name: 'Bleu Céruléen',
      hex: '#0284c7',
      meaning: 'Large regard vers le ciel',
      reminderText: 'Le bleu limpide vous invite à élever votre regard au-dessus des petits tracas vers la providence fidèle de Dieu.',
    },
    {
      name: 'Soleil de Souci',
      hex: '#d97706',
      meaning: 'Gratitude joyeuse',
      reminderText: 'Les tons dorés lumineux vous encouragent à compter aujourd’hui trois bénédictions simples avec un cœur joyeux.',
    },
    {
      name: 'Lilas Doux',
      hex: '#c084fc',
      meaning: 'Douceur et pardon',
      reminderText: 'Le lilas tendre vous rappelle de choisir d’abord la patience, la grâce et la compréhension bienveillante.',
    },
    {
      name: 'Bleu Source',
      hex: '#7dd3fc',
      meaning: 'Eau vive qui rafraîchit',
      reminderText: 'Ce bleu clair évoque l’eau vive du Christ venant apaiser chaque endroit fatigué ou assoiffé de votre âme.',
    },
    {
      name: 'Or des Blés',
      hex: '#ca8a04',
      meaning: 'Pain quotidien et moisson',
      reminderText: 'La couleur du blé mûr vous invite à remercier le Père qui pourvoit fidèlement à votre pain de chaque jour.',
    },
    {
      name: 'Jeune Pousse',
      hex: '#a3e635',
      meaning: 'Premiers bourgeons d’espérance',
      reminderText: 'Ce vert printanier rappelle que Dieu prend plaisir à faire grandir chaque petit commencement fidèle.',
    },
    {
      name: 'Prune Paisible',
      hex: '#86198f',
      meaning: 'Silence respectueux',
      reminderText: 'Cette teinte profonde vous invite à calmer vos pensées pressées et à demeurer un instant en présence de Dieu.',
    },
    {
      name: 'Lueur Abricot',
      hex: '#fdba74',
      meaning: 'Hospitalité chaleureuse',
      reminderText: 'Les reflets abricot vous rappellent d’accueillir aujourd’hui chaque visage rencontré avec une vraie bienveillance.',
    },
    {
      name: 'Gris Rocher',
      hex: '#475569',
      meaning: 'Rocher ferme de la foi',
      reminderText: 'La teinte solide de la pierre rappelle que le Christ est votre Rocher sûr à travers tous les vents du jour.',
    },
    {
      name: 'Eau Vive',
      hex: '#06b6d4',
      meaning: 'Renouveau par l’Esprit',
      reminderText: 'Ce bleu lumineux vous invite à déposer les tensions passées et à commencer l’heure qui vient avec fraîcheur.',
    },
    {
      name: 'Cannelle Chaleureuse',
      hex: '#b45309',
      meaning: 'Foyer et soin fidèle',
      reminderText: 'Cette teinte chaleureuse vous rappelle de murmurer aujourd’hui une brève prière de bénédiction pour votre famille.',
    },
    {
      name: 'Blanc Perle',
      hex: '#f8fafc',
      meaning: 'Trésor du Royaume',
      reminderText: 'L’éclat doux de la perle rappelle la joie sans prix de connaître le Christ au-dessus de toute autre chose.',
    },
    {
      name: 'Cœur Rubis',
      hex: '#be123c',
      meaning: 'Amour fidèle et dévoué',
      reminderText: 'Le rouge rubis rappelle l’amour fidèle du Christ et vous encourage à aimer votre prochain avec sincérité.',
    },
    {
      name: 'Mousse de Vallée',
      hex: '#4d7c0f',
      meaning: 'Paix dans l’humilité',
      reminderText: 'Le vert mousse rappelle que l’humilité discrète ouvre souvent les portes les plus profondes vers la paix.',
    },
    {
      name: 'Brume Pervenche',
      hex: '#818cf8',
      meaning: 'Prière confiante et calme',
      reminderText: 'Ce bleu-violet délicat vous invite à poser les réflexions excessives et à demander au Seigneur une direction claire.',
    },
    {
      name: 'Lumière de Miel',
      hex: '#fde047',
      meaning: 'Joie simple d’un enfant',
      reminderText: 'Ce jaune doux vous invite à accueillir les petites joies d’aujourd’hui avec une reconnaissance simple et fraîche.',
    },
    {
      name: 'Crique Turquoise',
      hex: '#14b8a6',
      meaning: 'Paix sur les vagues',
      reminderText: 'Le turquoise limpide rappelle Jésus disant « Silence ! Tais-toi ! » sur les eaux agitées et les cœurs inquiets.',
    },
    {
      name: 'Argile du Potier',
      hex: '#c2410c',
      meaning: 'Confiance entre les mains du Potier',
      reminderText: 'Cette couleur d’argile rappelle que le divin Potier façonne votre vie avec patience, soin et tendresse.',
    },
    {
      name: 'Bleu de Minuit',
      hex: '#1e3a8a',
      meaning: 'Protection qui veille toujours',
      reminderText: 'Le bleu profond de la nuit rappelle que le Seigneur ne sommeille ni ne dort jamais lorsqu’Il veille sur vous.',
    },
    {
      name: 'Rose Camélia',
      hex: '#db2777',
      meaning: 'Courage en saison fraîche',
      reminderText: 'Ce rose vif rappelle qu’une espérance fidèle peut fleurir même au cœur des saisons exigeantes.',
    },
    {
      name: 'Lin Naturel',
      hex: '#e7e5e4',
      meaning: 'Simplicité reconnaissante',
      reminderText: 'Le ton calme du lin invite à un esprit simple, sans hâte, reconnaissant pour les bons dons de Dieu.',
    },
    {
      name: 'Jardin de Jade',
      hex: '#059669',
      meaning: 'Arbre planté près d’un courant d’eau',
      reminderText: 'Le vert jade rappelle le Psaume 1 : une vie enracinée dans la Parole qui donne son fruit en sa saison.',
    },
  ],
  ru: [
    {
      name: 'Лесной зелёный',
      hex: '#22c55e',
      meaning: 'Зелёные пажити и покой',
      reminderText: 'Заметив зелёный цвет сегодня, тихо вспомните: «Господь — Пастырь мой; я ни в чём не буду нуждаться».',
    },
    {
      name: 'Глубокий сапфир',
      hex: '#3b82f6',
      meaning: 'Небесный мир и доверие',
      reminderText: 'Всякий раз, видя синий оттенок, вспоминайте обещание Иисуса: «Мир Мой даю вам».',
    },
    {
      name: 'Золотой янтарь',
      hex: '#f59e0b',
      meaning: 'Свет Слова и водительство',
      reminderText: 'Когда взгляд коснётся тёплого золотого цвета, повторите в сердце: «Слово Твоё — светильник ноге моей».',
    },
    {
      name: 'Оливковый лист',
      hex: '#84cc16',
      meaning: 'Примирение и новая надежда',
      reminderText: 'Как оливковый лист после бури, мягкий зелёный оттенок пусть напомнит помолиться о мире в доме.',
    },
    {
      name: 'Небесная лазурь',
      hex: '#38bdf8',
      meaning: 'Лёгкое дыхание и ясность',
      reminderText: 'Каждый взгляд на светло-голубой приглашает опустить плечи и прошептать: «Господи, иди со мной».',
    },
    {
      name: 'Утренняя роза',
      hex: '#f43f5e',
      meaning: 'Тёплая любовь и милосердие',
      reminderText: 'Увидев розовые тона сегодня, подарите одно лишнее доброе слово тому, кто рядом с вами.',
    },
    {
      name: 'Живой изумруд',
      hex: '#10b981',
      meaning: 'Рост и обновление жизни',
      reminderText: 'Пусть изумрудный цвет напомнит, что каждое малое доброе семя прорастает в Божье время.',
    },
    {
      name: 'Лаванда благодати',
      hex: '#a855f7',
      meaning: 'Тихая молитва и размышление',
      reminderText: 'Заметив мягкий фиолетовый оттенок, остановитесь на десять секунд для короткой благодарственной молитвы.',
    },
    {
      name: 'Тёплая терракота',
      hex: '#ea580c',
      meaning: 'Верность и усердный труд',
      reminderText: 'Тёплые земные оттенки напоминают честно и с радостью прославлять Бога в обычных делах.',
    },
    {
      name: 'Глубокий индиго',
      hex: '#6366f1',
      meaning: 'Различение и спокойная смелость',
      reminderText: 'Глубокий индиго напоминает опираться сегодня на твёрдую Божью мудрость и мирное мужество.',
    },
    {
      name: 'Чистая слоновая кость',
      hex: '#e2e8f0',
      meaning: 'Чистое сердце и новое начало',
      reminderText: 'Мягкий светлый тон напоминает, что милосердие Господа обновляется для вас этим утром.',
    },
    {
      name: 'Закатный коралл',
      hex: '#fb7185',
      meaning: 'Благодарность и душевное тепло',
      reminderText: 'Увидев коралловый оттенок, вспомните дорогого человека и произнесите о нём краткое благословение.',
    },
    {
      name: 'Кедровый зелёный',
      hex: '#15803d',
      meaning: 'Глубокие корни и стойкость',
      reminderText: 'Глубокий хвойный цвет напоминает о крепком мире человека, укоренённого в доме Господнем.',
    },
    {
      name: 'Рассветный розовый',
      hex: '#fda4af',
      meaning: 'Нежная утренняя милость',
      reminderText: 'Светло-розовый тон зари напоминает, что сострадание Божье встречает вас после каждой ночи.',
    },
    {
      name: 'Ясная синева',
      hex: '#0284c7',
      meaning: 'Широкий взгляд к небу',
      reminderText: 'Чистая небесная синева зовёт поднять взгляд выше мелких тревог к верному Божьему провидению.',
    },
    {
      name: 'Солнечный шафран',
      hex: '#d97706',
      meaning: 'Радостная благодарность',
      reminderText: 'Яркий золотистый оттенок приглашает сегодня с радостью насчитать три простых дара от Бога.',
    },
    {
      name: 'Нежная сирень',
      hex: '#c084fc',
      meaning: 'Кротость и прощение',
      reminderText: 'Мягкий сиреневый цвет напоминает выбрать сегодня терпение, милость и доброе понимание.',
    },
    {
      name: 'Родниковый голубой',
      hex: '#7dd3fc',
      meaning: 'Освежение живой водой',
      reminderText: 'Чистый голубой тон напоминает о живой воде Христа, утоляющей жажду уставшей души.',
    },
    {
      name: 'Золотая пшеница',
      hex: '#ca8a04',
      meaning: 'Хлеб насущный и жатва',
      reminderText: 'Цвет спелой пшеницы приглашает поблагодарить Отца, верно дающего хлеб на каждый день.',
    },
    {
      name: 'Весенний росток',
      hex: '#a3e635',
      meaning: 'Свежие всходы надежды',
      reminderText: 'Светлый цвет молодой листвы напоминает, что Бог с радостью растит всякое малое доброе начинание.',
    },
    {
      name: 'Тихая слива',
      hex: '#86198f',
      meaning: 'Благоговейная тишина',
      reminderText: 'Спокойный сливовый оттенок зовёт утишить спешные мысли и немного побыть в присутствии Божьем.',
    },
    {
      name: 'Тёплый абрикос',
      hex: '#fdba74',
      meaning: 'Сердечное гостеприимство',
      reminderText: 'Мягкий абрикосовый тон напоминает встречать каждого человека сегодня с искренней теплотой.',
    },
    {
      name: 'Каменный утёс',
      hex: '#475569',
      meaning: 'Непоколебимая Скала веры',
      reminderText: 'Спокойный серый цвет камня напоминает, что Христос — ваша прочная Скала при любом ветре.',
    },
    {
      name: 'Живая бирюза',
      hex: '#06b6d4',
      meaning: 'Обновление Духом Святым',
      reminderText: 'Светлая бирюза приглашает смыть накопившееся напряжение и начать новый час со свежим сердцем.',
    },
    {
      name: 'Тёплая корица',
      hex: '#b45309',
      meaning: 'Уют дома и верная забота',
      reminderText: 'Тёплый оттенок корицы напоминает прошептать сегодня краткое благословение о семье и доме.',
    },
    {
      name: 'Жемчужный белый',
      hex: '#f8fafc',
      meaning: 'Сокровище Небесного Царства',
      reminderText: 'Сияние жемчуга напоминает о бесценной радости знать Христа превыше всего на свете.',
    },
    {
      name: 'Глубокий рубин',
      hex: '#be123c',
      meaning: 'Верная и преданная любовь',
      reminderText: 'Насыщенный рубиновый цвет напоминает о неизменной любви Христа и побуждает любить искренне.',
    },
    {
      name: 'Долинный мох',
      hex: '#4d7c0f',
      meaning: 'Мир в смирении',
      reminderText: 'Спокойный цвет мха напоминает, что тихое смирение открывает самые глубокие двери к миру.',
    },
    {
      name: 'Тихий барвинок',
      hex: '#818cf8',
      meaning: 'Молитвенное доверие',
      reminderText: 'Нежный сине-лиловый тон приглашает оставить лишние сомнения и попросить ясного водительства.',
    },
    {
      name: 'Медовый свет',
      hex: '#fde047',
      meaning: 'Простая детская радость',
      reminderText: 'Тёплый светло-жёлтый цвет зовёт принимать малые радости дня с простой и светлой благодарностью.',
    },
    {
      name: 'Спокойный аквамарин',
      hex: '#14b8a6',
      meaning: 'Тишина над волнами',
      reminderText: 'Чистый аквамарин напоминает слова Иисуса «Умолкни, перестань» над бурным морем и тревожным сердцем.',
    },
    {
      name: 'Глина горшечника',
      hex: '#c2410c',
      meaning: 'Доверие рукам Горшечника',
      reminderText: 'Тёплый цвет глины напоминает, что мудрый Горшечник бережно и с любовью созидает вашу жизнь.',
    },
    {
      name: 'Полуночный синий',
      hex: '#1e3a8a',
      meaning: 'Недремлющая охрана Божья',
      reminderText: 'Глубокий ночной синий напоминает: Господь не дремлет и не спит, храня вас днём и ночью.',
    },
    {
      name: 'Зимняя камелия',
      hex: '#db2777',
      meaning: 'Бодрость в прохладную пору',
      reminderText: 'Яркий розовый цвет камелии напоминает, что верная надежда цветёт даже в непростое время года.',
    },
    {
      name: 'Светлый лён',
      hex: '#e7e5e4',
      meaning: 'Благодарная простота',
      reminderText: 'Спокойный оттенок льна приглашает прожить этот день просто, без суеты и с довольством в сердце.',
    },
    {
      name: 'Нефритовый сад',
      hex: '#059669',
      meaning: 'Дерево при потоках вод',
      reminderText: 'Богатый нефритовый цвет напоминает Первый псалом: жизнь у потоков Слова приносит плод в своё время.',
    },
  ],
};

// =========================================================================
// 7. Pauses du cœur / Паузы для сердца (48 habitudes pratiques par langue)
// =========================================================================
export const ANCHORS_FR_RU: Record<FrRu, Array<{ title: string; guide: string }>> = {
  fr: [
    {
      title: 'Pause de 3 Minutes avec une Tasse Chaude',
      guide: 'En tenant une tasse de thé ou d’eau chaude, remettez durant trois minutes paisibles chaque souci entre les mains de Dieu.',
    },
    {
      title: 'Regard vers le Ciel de 30 Secondes',
      guide: 'Levez les yeux vers le ciel en milieu de journée et murmurez : « Mon secours vient du Seigneur qui a fait le ciel et la terre. »',
    },
    {
      title: 'Respiration en Relâchant les Épaules',
      guide: 'Abaissez les épaules, inspirez quatre secondes puis expirez six secondes en répétant doucement une phrase du verset du jour.',
    },
    {
      title: 'Une Ligne d’Écriture sur Votre Bureau',
      guide: 'Notez les quelques mots les plus marquants du verset d’aujourd’hui sur un papier ou sur votre téléphone pour les relire.',
    },
    {
      title: '5 Secondes de Merci Avant le Repas',
      guide: 'Avant de manger, faites cinq secondes de silence sincère pour remercier Dieu de Sa provision et de vos proches.',
    },
    {
      title: 'Prière en Passant le Seuil d’une Porte',
      guide: 'Chaque fois que vous ouvrez une porte aujourd’hui, murmurez : « Seigneur, garde mon départ et mon arrivée. »',
    },
    {
      title: 'Un Verre d’Eau pour Éclaircir l’Esprit',
      guide: 'Buvez lentement un verre d’eau fraîche en demandant à Dieu de dissiper le brouhaha et de rafraîchir vos pensées.',
    },
    {
      title: '1 Minute de Marche Sans Précipitation',
      guide: 'Ralentissez volontairement votre pas durant une minute entière en choisissant la paix de Dieu plutôt que la hâte.',
    },
    {
      title: 'Sourire Paisible Devant le Miroir',
      guide: 'En croisant un miroir aujourd’hui, souriez doucement et rappelez-vous que vous êtes profondément aimé du Père.',
    },
    {
      title: 'Pause Gratitude en Milieu d’Après-Midi',
      guide: 'Arrêtez-vous vers quinze heures pour nommer une grâce discrète qui vous a déjà porté depuis ce matin.',
    },
    {
      title: 'Marche Priante de 5 Minutes',
      guide: 'Faites quelques pas dehors ou dans un couloir calme en parlant simplement à Jésus comme à un ami fidèle à vos côtés.',
    },
    {
      title: 'Déposer la Journée en Se Lavant le Visage',
      guide: 'Ce soir, en vous rafraîchissant à l’eau tiède, remettez symboliquement toute fatigue restante entre les mains de Dieu.',
    },
    {
      title: '5 Secondes de Merci en Ouvrant les Rideaux',
      guide: 'En ouvrant vos rideaux à la lumière du matin, dites d’abord : « Merci, Seigneur, pour le cadeau de cette journée. »',
    },
    {
      title: 'Main sur le Cœur et Trois Souffles de Paix',
      guide: 'Posez doucement la main sur votre poitrine, respirez lentement trois fois et dites : « La paix du Christ garde mon cœur. »',
    },
    {
      title: 'Garder un Seul Mot du Verset du Jour',
      guide: 'Choisissez un seul mot réconfortant du texte d’aujourd’hui et repensez-y en passant d’une tâche à une autre.',
    },
    {
      title: '10 Secondes à Savourer l’Arôme du Matin',
      guide: 'Prenez dix secondes pour sentir votre café ou votre infusion en remerciant Dieu pour les bontés simples de la vie.',
    },
    {
      title: 'Grand Étirement et Remise au Seigneur',
      guide: 'Étirez doucement les bras vers le haut pour dénouer le dos tout en confiant vos grandes et petites tâches à Dieu.',
    },
    {
      title: '3 Secondes de Calme Avant d’Ouvrir les Messages',
      guide: 'Accordez-vous trois secondes de silence avant de consulter vos messages afin que la douceur guide vos réponses.',
    },
    {
      title: 'Compter des Grâces en Montant les Marches',
      guide: 'À chaque marche d’escalier, nommez un don discret : la santé, un proche, un toit ou un travail fidèle.',
    },
    {
      title: 'Murmurer Lentement le Psaume 23, Verset 1',
      guide: 'Quand l’heure s’agite, répétez doucement : « L’Éternel est mon berger : je ne manquerai de rien. »',
    },
    {
      title: '20 Secondes les Yeux Fermés dans le Calme',
      guide: 'Détournez le regard des écrans et fermez les yeux vingt secondes pour vous reposer dans la présence paisible de Dieu.',
    },
    {
      title: 'Se Laver les Mains en Relâchant la Tension',
      guide: 'En sentant l’eau couler sur vos mains, imaginez la crispation de l’heure précédente qui s’en va simplement.',
    },
    {
      title: 'Prière de Bénédiction Avant une Rencontre',
      guide: 'Avant un appel ou un rendez-vous, pensez à la personne que vous allez voir et priez discrètement la paix sur sa journée.',
    },
    {
      title: 'Une Phrase de Merci Avant le Déjeuner',
      guide: 'À midi, rappelez-vous une tâche achevée sans encombre ce matin et dites : « Jusqu’ici le Seigneur m’a secouru. »',
    },
    {
      title: '15 Secondes à Regarder au Loin',
      guide: 'Quittez l’écran des yeux pour observer l’horizon ou les arbres au loin afin d’élargir à la fois la vue et le cœur.',
    },
    {
      title: 'Détendre la Mâchoire et Sourire Doucement',
      guide: 'Relâchez la tension dans la mâchoire et la nuque, esquissez un sourire calme et rappelez-vous la bonté du Père.',
    },
    {
      title: 'Envoyer un Court Message Bienveillant',
      guide: 'Écrivez une ligne simple à un proche ou un ami : « Je prie que vous passiez une journée paisible et lumineuse. »',
    },
    {
      title: '5 Secondes de Sagesse Avant de Commencer',
      guide: 'Juste avant une tâche importante, priez brièvement : « Seigneur, donne-moi une sagesse claire et un cœur joyeux. »',
    },
    {
      title: 'Remarquer et Remercier un Effort Discret',
      guide: 'Repérez un petit service rendu par un collègue ou un membre de votre foyer et dites-lui un merci sincère à voix haute.',
    },
    {
      title: '5 Secondes de Pause Avant de Déverrouiller l’Écran',
      guide: 'Avant de faire défiler votre téléphone, laissez passer cinq secondes avec une courte pensée de gratitude.',
    },
    {
      title: 'Une Phrase de Cantique en Attendant le Transport',
      guide: 'Pendant l’attente d’un bus ou d’un train, fredonnez intérieurement une phrase d’un chant chrétien qui vous relève.',
    },
    {
      title: 'Alléger d’une Tâche Non Urgente',
      guide: 'Reportez sereinement une petite tâche qui peut attendre demain afin d’offrir à votre cœur un espace pour respirer.',
    },
    {
      title: 'Gorgée d’Eau Tiède pour des Paroles Douces',
      guide: 'En buvant une gorgée d’eau tiède, priez pour que des paroles bienveillantes et constructives sortent de votre bouche.',
    },
    {
      title: 'Remercier pour une Petite Victoire de l’Après-Midi',
      guide: 'Même sans grand résultat, remerciez Dieu pour une action simple que vous avez accomplie avec fidélité aujourd’hui.',
    },
    {
      title: 'Sentir Ses Pieds au Sol Pendant 10 Secondes',
      guide: 'Prenez appui sur vos deux pieds et rappelez-vous : « Le Seigneur est mon Rocher, Il me soutient aujourd’hui. »',
    },
    {
      title: 'Méditer une Phrase du Notre Père',
      guide: 'Répétez lentement : « Donne-nous aujourd’hui notre pain quotidien », en faisant confiance à la fidélité du Père.',
    },
    {
      title: 'Prière de Paix en Prenant Ses Clés',
      guide: 'Au moment de sortir, murmurez : « Seigneur, conduis mes pas aujourd’hui sur un chemin droit et paisible. »',
    },
    {
      title: 'Changer une Plainte en un Merci',
      guide: 'Dès qu’un murmure monte en vous, faites une courte pause et formulez à la place un motif sincère de reconnaissance.',
    },
    {
      title: 'Regarder la Lumière du Soir en Relâchant l’Effort',
      guide: 'Observez quelques instants le ciel en fin de journée et remettez au Seigneur tout le travail accompli aujourd’hui.',
    },
    {
      title: 'Partager un Merci à la Table du Soir',
      guide: 'Seul ou en famille au dîner, nommez le moment le plus reconnaissant que vous ayez vécu depuis ce matin.',
    },
    {
      title: 'Ranger Ses Chaussures et Laisser le Bruit Dehors',
      guide: 'En rentrant chez vous, rangez vos chaussures calmement et laissez symboliquement l’agitation sur le pas de la porte.',
    },
    {
      title: 'Cinq Cercles d’Épaules pour Libérer la Fatigue',
      guide: 'Faites rouler lentement vos épaules cinq fois en déposant le poids accumulé dans le repos du Seigneur.',
    },
    {
      title: 'Se Souvenir d’une Gentillesse Reçue Aujourd’hui',
      guide: 'Rappelez-vous un sourire ou un geste aimable reçu aujourd’hui et priez une courte bénédiction pour cette personne.',
    },
    {
      title: 'Lire un Verset à Voix Douce Avant de Dormir',
      guide: 'Clôturez la journée en lisant calmement un seul verset d’Écriture afin que la paix accompagne votre sommeil.',
    },
    {
      title: 'Confier un Souci de Demain dès Ce Soir',
      guide: 'Choisissez la chose qui vous préoccupe le plus pour demain et dites : « Seigneur, précède-moi déjà là-bas. »',
    },
    {
      title: '5 Secondes de Gratitude Avant d’Éteindre la Lumière',
      guide: 'Juste avant d’éteindre la lampe, remerciez doucement Dieu de vous avoir gardé en sécurité tout au long de ce jour.',
    },
    {
      title: 'S’Endormir sur le Psaume 4',
      guide: 'En vous couvrant pour la nuit, murmurez : « En paix je me couche et aussitôt je m’endors, car Toi seul, Seigneur, me gardes. »',
    },
    {
      title: '10 Minutes de Promenade Sans Écouteurs',
      guide: 'Marchez quelques minutes sans écran ni écouteurs, attentif au vent et aux sons de la création, en cœur à cœur avec Dieu.',
    },
  ],
  ru: [
    {
      title: 'Три минуты тишины с тёплой чашкой',
      guide: 'Держа в руках чашку чая или тёплой воды, на три спокойные минуты отдайте все тревоги в руки Господа.',
    },
    {
      title: 'Тридцать секунд взгляда на небо',
      guide: 'Поднимите глаза к небу посреди дня и прошепчите: «Помощь моя от Господа, сотворившего небо и землю».',
    },
    {
      title: 'Спокойный выдох и мягкие плечи',
      guide: 'Опустите напряжённые плечи, вдохните на четыре счёта и выдохните на шесть, повторяя ключевую фразу сегодняшнего стиха.',
    },
    {
      title: 'Одна строка Писания на рабочем столе',
      guide: 'Запишите самую короткую фразу из сегодняшнего стиха на листок или в заметку телефона, чтобы перечитывать днём.',
    },
    {
      title: 'Пять секунд благодарности перед едой',
      guide: 'Перед тем как приступить к трапезе, остановитесь на пять спокойных секунд и от сердца поблагодарите Бога.',
    },
    {
      title: 'Краткая молитва на пороге двери',
      guide: 'Переступая сегодня порог дома или офиса, тихо скажите: «Господи, храни мой выход и мой вход».',
    },
    {
      title: 'Стакан чистой воды для ясности ума',
      guide: 'Медленно выпейте стакан свежей воды, прося Бога очистить мысли от суеты и освежить дух.',
    },
    {
      title: 'Одна минута неспешной ходьбы',
      guide: 'Замедлите шаг ровно на одну минуту, сознательно выбирая Божий покой вместо суетливой спешки.',
    },
    {
      title: 'Добрая улыбка перед зеркалом',
      guide: 'Проходя сегодня мимо зеркала, мягко улыбнитесь и вспомните, как глубоко вы любимы Небесным Отцом.',
    },
    {
      title: 'Дневная пауза благодарности',
      guide: 'Остановитесь около трёх часов дня и назовите одну тихую милость, которая уже поддержала вас сегодня.',
    },
    {
      title: 'Пятиминутная прогулка в молитве',
      guide: 'Пройдитесь спокойно пять минут, просто и искренне беседуя с Иисусом как с близким Другом рядом.',
    },
    {
      title: 'Отпустить день во время вечернего умывания',
      guide: 'Умываясь вечером тёплой водой, мысленно отдайте всю накопившуюся усталость и заботы в руки Господа.',
    },
    {
      title: 'Пять секунд благодарности у утреннего окна',
      guide: 'Открывая утром шторы навстречу свету, первым делом скажите: «Благодарю Тебя, Господи, за дар нового дня».',
    },
    {
      title: 'Ладонь на сердце и три мирных вдоха',
      guide: 'Положите ладонь на грудь, сделайте три медленных выдоха и прошепчите: «Мир Христов хранит моё сердце».',
    },
    {
      title: 'Одно слово из Писания в сердце',
      guide: 'Выберите одно утешительное слово из сегодняшнего стиха и возвращайтесь к нему при смене дел.',
    },
    {
      title: 'Десять секунд аромата утреннего напитка',
      guide: 'Перед первым глотком кофе или чая остановитесь на десять секунд и поблагодарите Бога за простые радости.',
    },
    {
      title: 'Потянуться вверх и доверить день Богу',
      guide: 'Мягко потянитесь руками вверх, снимая усталость со спины, и поручите большие и малые дела Господу.',
    },
    {
      title: 'Три секунды тишины перед чтением сообщений',
      guide: 'Прежде чем открыть почту или мессенджер, сделайте короткую паузу, чтобы отвечать с кротостью.',
    },
    {
      title: 'Благодарность на каждой ступеньке',
      guide: 'Поднимаясь по лестнице, на каждом шагу вспоминайте один Божий дар: здоровье, близких, кров или труд.',
    },
    {
      title: 'Тихо прочесть Псалом 22, стих 1',
      guide: 'Когда день становится слишком шумным, медленно повторите: «Господь — Пастырь мой; я ни в чём не буду нуждаться».',
    },
    {
      title: 'Двадцать секунд с закрытыми глазами',
      guide: 'Отведите взгляд от экрана и закройте глаза на двадцать секунд, отдыхая в мирном присутствии Божьем.',
    },
    {
      title: 'Смыть напряжение вместе с мытьём рук',
      guide: 'Когда вода течёт по вашим ладоням, представьте, как вместе с ней уходит напряжение минувшего часа.',
    },
    {
      title: 'Благословение перед встречей или звонком',
      guide: 'Перед разговором или встречей вспомните собеседника и тихо попросите у Бога мира для его дня.',
    },
    {
      title: 'Одна строка благодарности перед обедом',
      guide: 'Вспомните одно утреннее дело, завершённое благополучно, и тихо скажите: «До сего места помог мне Господь».',
    },
    {
      title: 'Пятнадцать секунд взгляда вдаль',
      guide: 'Переведите взгляд с близкого экрана на далёкое небо или деревья, чтобы отдохнули и глаза, и сердце.',
    },
    {
      title: 'Расслабить челюсть и мягко улыбнуться',
      guide: 'Отпустите зажим в челюсти и шее, тихо улыбнитесь и вспомните о доброте Отца к вам.',
    },
    {
      title: 'Отправить одно тёплое короткое сообщение',
      guide: 'Напишите близкому или другу простую строку: «Молюсь, чтобы у вас сегодня был мирный и светлый день».',
    },
    {
      title: 'Пять секунд о мудрости перед началом дела',
      guide: 'Прежде чем взяться за важную работу, кратко помолитесь: «Господи, даруй мне ясную мудрость и радостное сердце».',
    },
    {
      title: 'Заметить и поблагодарить за тихий труд',
      guide: 'Увидев небольшую помощь коллеги или домашнего, искренне поблагодарите человека вслух.',
    },
    {
      title: 'Пять секунд тишины перед экраном телефона',
      guide: 'Прежде чем листать ленту на телефоне, подарите первые пять секунд тихой благодарной мысли о Боге.',
    },
    {
      title: 'Строка гимна в ожидании транспорта',
      guide: 'Ожидая автобус или поезд, про себя вспомните одну ободряющую строку из любимого христианского гимна.',
    },
    {
      title: 'Отложить одно несрочное дело с миром',
      guide: 'Спокойно перенесите на завтра одно необязательное дело, чтобы подарить сердцу немного простора.',
    },
    {
      title: 'Глоток тёплой воды для мягкой речи',
      guide: 'Делая глоток тёплой воды, попросите, чтобы сегодня из ваших уст выходили добрые и созидательные слова.',
    },
    {
      title: 'Благодарность за малый итог дня',
      guide: 'Даже без громких результатов поблагодарите Господа за одно честное дело, которое вы сегодня довели до конца.',
    },
    {
      title: 'Десять секунд опоры под ногами',
      guide: 'Почувствуйте твёрдую опору под стопами и успокойтесь мыслью: «Господь — моя Скала, Он держит меня сегодня».',
    },
    {
      title: 'Размышление над строкой молитвы Отче наш',
      guide: 'Медленно произнесите: «Хлеб наш насущный дай нам на сей день», доверяя верной заботе Отца.',
    },
    {
      title: 'Молитва о мире, беря ключи перед выходом',
      guide: 'Собираясь выйти из дома, прошепчите: «Господи, направь сегодня мои шаги добрым и мирным путём».',
    },
    {
      title: 'Заменить одну жалобу словом благодарности',
      guide: 'Как только внутри поднимется недовольство, остановитесь и назовите один искренний повод сказать «спасибо».',
    },
    {
      title: 'Вечерний свет и отпускание забот',
      guide: 'Посмотрите немного на вечернее небо и с благодарностью передайте Богу все дневные труды.',
    },
    {
      title: 'Одно слово благодарности за ужином',
      guide: 'Ужиная с семьёй или наедине, вспомните самый светлый и благодарный момент этого дня.',
    },
    {
      title: 'Оставить дневную суету у порога',
      guide: 'Вернувшись домой и аккуратно поставив обувь, мысленно оставьте внешнюю спешку за закрытой дверью.',
    },
    {
      title: 'Пять плавных кругов плечами',
      guide: 'Медленно сделайте пять круговых движений плечами, мягко отдавая накопившуюся тяжесть в Божий покой.',
    },
    {
      title: 'Вспомнить одну доброту, полученную сегодня',
      guide: 'Припомните тёплую улыбку или внимание, оказанное вам сегодня, и кратко благословите этого человека.',
    },
    {
      title: 'Один стих Писания тихо перед сном',
      guide: 'Завершите день, спокойно прочтя вслух один короткий библейский стих, чтобы уснуть в мире Слова.',
    },
    {
      title: 'Доверить завтрашнюю заботу уже сегодня',
      guide: 'Назовите одно дело завтрашнего дня, которое тревожит сильнее всего, и скажите: «Господи, иди впереди меня».',
    },
    {
      title: 'Пять секунд благодарности перед выключением света',
      guide: 'Перед тем как погасить лампу, тихо поблагодарите Бога за то, что Он берёг вас весь этот день.',
    },
    {
      title: 'Засыпать со словами Псалма 4',
      guide: 'Укрываясь на ночь, прошепчите: «Спокойно ложусь я и сплю, ибо Ты, Господи, един даёшь мне жить в безопасности».',
    },
    {
      title: 'Десять минут прогулки без наушников',
      guide: 'Пройдитесь немного без экрана и наушников, слушая ветер и звуки творения в тихой беседе с Богом.',
    },
  ],
};
