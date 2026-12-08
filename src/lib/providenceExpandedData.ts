import { DailyRhythmType, FiveElement, GraceColorInfo, CoreLanguage } from '../types/bible';

// =========================================================================
// 오늘의 영적 기상도 대폭 확장 데이터 (KO / EN / ES)
// - 추가 마음 날씨 제목 (+35개 -> 총 50개)
// - 추가 마음 날씨 본문 (+50개 -> 총 75개, 동일 사용자도 매일 다른 풀이)
// - 계절별 밤하늘 창조 묵상 로테이션 풀 (+36개 -> 총 48개, 같은 생일 사용자도 매일 새 묵상!)
// - 추가 묵상 컬러 (+12개 -> 총 24개)
// - 추가 오늘의 마음 쉼표 (+24개 -> 총 36개)
// ※ 100% 기독교적 창조 섭리·은혜·감사 언어 사용 (타고난·기운·운세 등 배제)
// =========================================================================

export const EXTRA_WEATHER_TITLES: Record<CoreLanguage, Record<DailyRhythmType, string[]>> = {
  ko: {
    support: [
      '아침 이슬처럼 은혜가 내려앉는 날',
      '마음에 넉넉한 위로가 차오르는 날',
      '주님의 돌보심이 가까이 느껴지는 날',
      '지친 어깨가 가볍게 풀리는 날',
      '따스한 봄빛처럼 소망이 밝아지는 날',
      '메마른 마음에 촉촉한 평안이 스미는 날',
      '감사할 작은 선물이 곳곳에 숨어 있는 날',
    ],
    harmony: [
      '발걸음마다 잔잔한 평온이 따라오는 날',
      '마음과 일상이 부드럽게 어우러지는 날',
      '주님과 발맞추어 걷기 좋은 날',
      '차분한 믿음이 하루를 지켜주는 날',
      '익숙한 자리에서 깊은 감사가 피어나는 날',
      '흔들림 없이 고요한 중심을 누리는 날',
      '소소한 일상 속에 미소가 번지는 날',
    ],
    express: [
      '따뜻한 말 한마디가 빛을 발하는 날',
      '이웃에게 주님의 사랑을 전하기 좋은 날',
      '작은 친절이 큰 기쁨으로 돌아오는 날',
      '선한 나눔으로 마음이 더 풍성해지는 날',
      '밝은 격려가 주변을 환하게 만드는 날',
      '정성 어린 섬김이 열매를 맺는 날',
      '감사와 칭찬이 자연스레 흘러가는 날',
    ],
    refine: [
      '복잡한 생각이 맑게 정돈되는 날',
      '지혜로운 우선순위가 선명해지는 날',
      '한 박자 여유가 좋은 선택을 부르는 날',
      '고요한 분별로 바른 길을 찾는 날',
      '말과 마음에 맑은 절제가 빛나는 날',
      '핵심에 집중하며 평안을 지키는 날',
      '차분한 기도가 해답을 열어주는 날',
    ],
    growth: [
      '인내 속에서 믿음이 깊어지는 날',
      '잠시 숨을 고르며 주님을 바라보는 날',
      '작은 어려움이 성숙의 디딤돌이 되는 날',
      '겸손한 기도로 새 힘을 얻는 날',
      '내려놓을수록 마음이 자유로워지는 날',
      '주님의 선하신 인도를 신뢰하는 날',
      '한 걸음 더 단단해지는 은혜의 날',
    ],
  },
  en: {
    support: [
      'Morning Dew of Fresh Grace',
      'Comfort Filling Every Quiet Corner',
      'God’s Nearness Carrying You Today',
      'Lighter Shoulders & Gentle Relief',
      'Warm Dawn of Renewed Hope',
      'Refreshing Calm for a Weary Heart',
      'Hidden Mercies Along Your Path',
    ],
    harmony: [
      'Quiet Peace Matching Every Step',
      'Gentle Rhythm & Grateful Heart',
      'Walking in Step with the Lord',
      'Steady Faith Guarding Your Day',
      'Deep Gratitude in Ordinary Places',
      'Anchored in Calm Assurance',
      'Soft Joy Woven Through Today',
    ],
    express: [
      'Kind Words Shining Brightly Today',
      'Passing Christ’s Warmth to Others',
      'Small Kindnesses Bearing Rich Joy',
      'Generous Love Enriching Your Day',
      'Bright Encouragement Lifting Rooms',
      'Faithful Service Bearing Quiet Fruit',
      'Gratitude Flowing Naturally Outward',
    ],
    refine: [
      'Cluttered Thoughts Settling Clear',
      'Wise Priorities Coming Into Focus',
      'Unhurried Pauses Leading Well',
      'Calm Discernment Lighting the Way',
      'Gentle Self-Control Bringing Peace',
      'Focused Simplicity Over Noise',
      'Quiet Prayer Opening Clear Doors',
    ],
    growth: [
      'Faith Deepening Through Patience',
      'Pausing to Look Up to the Lord',
      'Small Stretches Building Quiet Grit',
      'Fresh Strength Found in Humility',
      'Lighter Heart Through Surrender',
      'Trusting God’s Good Direction',
      'Steadier Faith Step by Step',
    ],
  },
  es: {
    support: [
      'Rocío Fresco de Gracia Hoy',
      'Consuelo Llenando Tu Corazón',
      'Cercanía de Dios en Cada Paso',
      'Alivio Suave para Tus Hombros',
      'Amanecer Cálido de Esperanza',
      'Paz que Refresca el Alma Cansada',
      'Pequeñas Bendiciones en el Camino',
    ],
    harmony: [
      'Paz Serena en Cada Paso',
      'Ritmo Suave y Corazón Agradecido',
      'Caminando al Paso del Señor',
      'Fe Firme Guardando Tu Jornada',
      'Gratitud Profunda en lo Cotidiano',
      'Anclado en Serena Confianza',
      'Alegría Sencilla Durante el Día',
    ],
    express: [
      'Palabras Amables que Iluminan Hoy',
      'Compartiendo el Amor de Cristo',
      'Pequeñas Bondades con Gran Fruto',
      'Amor Generoso que Enriquece Hoy',
      'Ánimo Luminoso para Tu Entorno',
      'Servicio Fiel que Da Buen Fruto',
      'Gratitud que Fluye con Naturalidad',
    ],
    refine: [
      'Pensamientos Claros y Ordenados',
      'Prioridades Sabias Bien Definidas',
      'Pausas Serenas para Decidir Mejor',
      'Discernimiento que Ilumina el Paso',
      'Templanza Amable que Trae Paz',
      'Sencillez Clara Sobre el Ruido',
      'Oración Tranquila Abriendo Caminos',
    ],
    growth: [
      'Fe Creciendo en la Paciencia',
      'Pausa para Mirar al Señor',
      'Pequeños Retos que Fortalecen',
      'Nuevas Fuerzas en la Humildad',
      'Corazón Libre al Confiar en Dios',
      'Confiando en Su Buena Guía',
      'Fe Más Firme Paso a Paso',
    ],
  },
};

// 동일 사용자도 매일 다른 '오늘의 마음 날씨' 본문을 받도록 추가 변형 풀 (25 × 2 = +50개)
export const EXTRA_HEART_CLIMATE_KO: Record<FiveElement, Record<DailyRhythmType, string[]>> = {
  wood: {
    support: [
      '새싹이 아침 햇살을 받듯, 하나님께서 당신 안에 심어주신 밝은 성장의 성품 위로 오늘은 따뜻한 격려와 새 힘이 넉넉히 찾아옵니다.',
      '주님께서 주신 생기 있는 마음 위에 단비 같은 평안이 더해지는 날입니다. 작은 기대감을 품고 감사함으로 하루를 열어 보세요.',
    ],
    harmony: [
      '하나님이 허락하신 성실한 성장의 걸음이 오늘의 차분한 흐름과 기분 좋게 맞아떨어집니다. 조급하지 않아도 충분히 좋은 열매가 자랍니다.',
      '새 일을 향해 나아가는 당신의 마음이 오늘 평안 속에 안정됩니다. 익숙한 일상 속에서도 감사할 새 포인트를 발견해 보세요.',
    ],
    express: [
      '주님이 주신 따뜻한 격려와 좋은 아이디어를 가족과 이웃에게 나누기 좋은 날입니다. 나눌수록 마음의 기쁨도 함께 커집니다.',
      '마음속 선한 열정이 자연스럽게 말과 행동으로 흘러가는 날입니다. 바쁜 틈에도 3분 쉼표를 챙기며 부드러운 호흡을 지키세요.',
    ],
    refine: [
      '하고 싶은 좋은 일들이 많을수록 오늘은 주님께 지혜를 구해 꼭 필요한 2~3가지에 집중해 보세요. 단순해질수록 평안이 깊어집니다.',
      '포도나무 가지를 정성껏 가꾸듯 오늘의 일정을 깔끔하게 정돈하면, 훨씬 가볍고 보람찬 하루가 열립니다.',
    ],
    growth: [
      '내 기대보다 속도가 조금 느리게 느껴져도 괜찮습니다. 하나님은 눈에 보이지 않는 믿음의 뿌리를 오늘 더 깊고 단단하게 키워 가십니다.',
      '잠시 멈춰 서서 주님을 바라볼 때 더 선명한 길이 열리는 날입니다. 서두르지 말고 겸손히 주님의 때를 신뢰해 보세요.',
    ],
  },
  fire: {
    support: [
      '하나님이 주신 따뜻한 햇살 같은 성품 위로 오늘 든든한 평안과 새 힘이 채워집니다. 환한 미소로 주변을 축복하는 하루가 되어 보세요.',
      '주님께서 당신의 밝은 마음을 기뻐하시며 필요한 힘을 넉넉히 더해주시는 날입니다. 감사로 하루를 시작할 때 기쁨이 배가 됩니다.',
    ],
    harmony: [
      '마음속 따뜻한 진심과 감사가 오늘의 흐름 속에서 아름답게 빛납니다. 가까운 사람에게 고맙다는 말을 먼저 건네 보세요.',
      '주님이 주신 밝은 온기가 하루 종일 편안하게 이어지는 날입니다. 작은 일에도 감사하며 즐거운 마음으로 걸어가 보세요.',
    ],
    express: [
      '주변을 밝히고 섬기고 싶은 선한 마음이 활짝 열리는 날입니다. 남을 도울수록 내 마음도 주님의 쉼으로 함께 돌보아 주세요.',
      '다정한 말 한마디와 환한 표정이 누군가의 지친 하루를 살리는 통로가 됩니다. 주님의 사랑을 기쁘게 흘려보내 보세요.',
    ],
    refine: [
      '마음이 빠르게 움직이기 쉬운 오늘, 중요한 대답이나 결정 전에 짧게 기도하며 한 박자 쉬어가면 훨씬 따뜻한 지혜가 열립니다.',
      '열정에 온유함을 한 스푼 더할 때 가장 아름다운 열매가 맺힙니다. 오늘 하루 부드러운 어조와 여유를 선택해 보세요.',
    ],
    growth: [
      '열심히 애써온 마음이 잠시 쉬고 싶다는 신호를 보내는 날입니다. 무리해서 애쓰지 말고 주님 품에서 편안히 숨을 고르세요.',
      '잠시 속도를 낮추어도 하나님의 은혜는 멈추지 않습니다. 오늘은 스스로를 다독이며 조용한 감사에 머물러 보세요.',
    ],
  },
  earth: {
    support: [
      '하나님이 빚으신 든든하고 포근한 성품 위로 오늘 따뜻한 위로와 공급이 채워집니다. 가정과 일터에서 편안한 안심을 누려 보세요.',
      '묵묵히 자리를 지켜온 당신의 수고를 주님께서 알아주시며 새 힘을 부어주시는 날입니다. 감사함으로 평안히 걸어가세요.',
    ],
    harmony: [
      '변함없는 성실함과 신뢰의 마음이 오늘의 잔잔한 흐름과 잘 어우러집니다. 평범해 보이는 일상 속에서 큰 감사를 발견하게 됩니다.',
      '흔들리지 않는 차분한 중심이 오늘 당신과 주변 사람 모두에게 큰 안정감을 선물합니다. 여유롭게 하루를 채워 보세요.',
    ],
    express: [
      '누군가의 이야기를 넉넉히 품어주고 다독여 줄 복된 기회가 찾아옵니다. 먼저 주님의 은혜로 내 마음을 채운 뒤 따뜻하게 나눠 보세요.',
      '세심한 배려와 든든한 손길이 주변에 큰 힘이 되는 날입니다. 작은 섬김 하나에 주님의 기쁨이 가득 담깁니다.',
    ],
    refine: [
      '익숙한 방식만 붙잡다 마음이 무거워질 때는 주님께 새 지혜를 여쭤 보세요. 작은 유연함이 막힌 매듭을 부드럽게 풀어줍니다.',
      '오늘 꼭 챙겨야 할 일과 잠시 내려놓아도 될 일을 차분히 구분하면 어깨가 훨씬 가벼워집니다.',
    ],
    growth: [
      '주변 상황이 조금 빠르게 변하는 듯 보여도 걱정하지 마세요. 비 온 뒤 땅이 더욱 굳어지듯 주님 안에서 마음이 한층 성숙해집니다.',
      '내 힘으로 모든 것을 떠받치려 하기보다 하나님께 맡길 때 놀라운 평안과 새 길이 열립니다.',
    ],
  },
  metal: {
    support: [
      '하나님이 주신 맑고 단정한 분별력에 오늘 든든한 평안이 더해집니다. 고민되던 일들이 차분하게 정리되며 선명한 길이 보입니다.',
      '정직하고 바른 것을 소중히 여기는 당신의 마음을 주님께서 기뻐하시며 지혜와 힘으로 뒷받침해 주시는 날입니다.',
    ],
    harmony: [
      '깔끔하고 신실한 마음의 결이 오늘의 맑은 흐름과 조화롭게 이어집니다. 바른 원칙 위에 따뜻한 미소를 더해 보세요.',
      '생각이 명료하고 집중이 잘 되는 하루입니다. 오늘 맡겨진 일들을 감사함으로 정갈하게 마무리해 보세요.',
    ],
    express: [
      '분명한 통찰과 성실한 태도가 주변 사람들에게 든든한 도움이 되는 날입니다. 다정한 말투를 곁들이면 사랑까지 함께 전해집니다.',
      '주님이 주신 맑은 지혜를 나누며 누군가의 복잡한 고민을 풀어줄 수 있는 복된 하루입니다.',
    ],
    refine: [
      '작은 실수나 어긋남이 눈에 잘 띄는 날일수록, 지적보다 따뜻한 이해와 긍휼을 먼저 선택할 때 깊은 화평이 지켜집니다.',
      '스스로에게도 남에게도 기준을 조금 부드럽게 열어두고 주님의 넉넉한 은혜를 누려 보세요.',
    ],
    growth: [
      '계획과 조금 다른 변수가 생겨도 당황하지 마세요. 정금이 다듬어지듯 주님께서 더 선하고 아름다운 길로 빚어가시는 중입니다.',
      '완벽하지 않아도 괜찮다는 믿음의 여유를 품을 때 마음이 훨씬 평온하고 자유로워집니다.',
    ],
  },
  water: {
    support: [
      '하나님이 주신 깊고 유연한 지혜 위로 오늘 맑은 평안과 새 영감이 흐릅니다. 조용히 기도하는 짧은 시간 속에 좋은 답이 떠오릅니다.',
      '섬세하고 깊이 생각하는 당신의 마음을 주님께서 따뜻하게 안아주시며 꼭 필요한 지혜를 채워주시는 날입니다.',
    ],
    harmony: [
      '잔잔한 물가 같은 고요한 중심이 오늘 하루를 편안히 감싸줍니다. 분주한 일정 속에서도 감사하며 차분히 걸어갈 수 있습니다.',
      '깊은 공감과 부드러운 지혜가 빛나는 날입니다. 주님과 동행하는 고요한 기쁨을 마음껏 누려 보세요.',
    ],
    express: [
      '상대의 마음을 세심히 헤아리는 따뜻한 말 한마디가 누군가에게 큰 위로가 됩니다. 생각난 지인에게 먼저 안부를 전해 보세요.',
      '마음속에 담아둔 선한 생각과 감사를 오늘 작은 행동이나 메시지로 표현할 때 기쁨이 배가 됩니다.',
    ],
    refine: [
      '여러 생각이 겹쳐 마음이 잠시 복잡해질 때는 모든 걱정을 기도로 주님께 올려드리고, 지금 당장 할 수 있는 작은 한 걸음에 집중하세요.',
      '머릿속을 채우는 불필요한 상상을 잠시 내려놓고 오늘 주신 성경 구절 한 줄에 마음을 쉬게 해보세요.',
    ],
    growth: [
      '다른 사람들을 살피느라 정작 내 마음이 지쳐 있을 수 있습니다. 오늘은 주님 앞에서 나 자신의 마음을 가장 먼저 따뜻하게 돌보아 주세요.',
      '조금 막막해 보이는 순간에도 길을 여시는 하나님을 신뢰하며 한 걸음씩 차분히 나아가 보세요.',
    ],
  },
};

// 계절별 밤하늘 창조 묵상 로테이션 추가 풀 (같은 생일 사용자도 매일 새로운 별·창조 묵상 제공!)
export const ROTATING_SKY_REFLECTIONS: Record<
  CoreLanguage,
  Array<{ title: string; body: string }>
> = {
  ko: [
    { title: '시편 19편 · 영광을 선포하는 하늘', body: '말도 없고 소리도 없지만 밤하늘의 별들은 날마다 창조주 하나님의 신실하심을 노래합니다. 오늘 잠시 하늘을 올려다보며 크신 주님의 돌보심을 신뢰해 보세요.' },
    { title: '아브라함의 뭇별 · 셀 수 없는 축복의 약속', body: '앞길이 막막해하던 아브라함을 밖으로 불러 밤하늘의 별을 보여주신 하나님을 기억합니다. 오늘 당신의 삶에도 생각보다 훨씬 넉넉한 은혜가 예비되어 있습니다.' },
    { title: '욥기의 묘성과 오리온 · 흔들리지 않는 창조 질서', body: '수천 년이 지나도 제자리를 지키는 밤하늘의 별들처럼, 당신을 향한 하나님의 사랑과 약속은 어제도 오늘도 변함없이 신실합니다.' },
    { title: '동방박사를 이끈 별 · 가장 선한 길의 인도', body: '먼 길을 걷던 이들을 예수님께로 정확히 안내한 별빛처럼, 하나님은 오늘 당신이 마주하는 선택 앞에서도 가장 선하고 평안한 길로 인도하십니다.' },
    { title: '빛나는 새벽별 · 어둠을 이기는 새 아침', body: '밤이 아무리 깊어도 새벽별이 떠오르면 반드시 아침이 찾아옵니다. 요한계시록의 광명한 새벽별 되신 예수님과 함께 소망으로 오늘을 열어 보세요.' },
    { title: '시편 8편 · 별을 지으신 주님이 나를 기억하심', body: '광활한 하늘과 달과 별들을 손수 지으신 위대하신 하나님께서, 오늘 바로 당신의 이름과 작은 기도까지 세심히 기억하고 돌보아 주십니다.' },
    { title: '창세기 1장 · 빛이 있으라 하신 창조주', body: '어둠 속에 "빛이 있으라" 말씀하시며 질서와 생명을 여신 하나님께서, 오늘 당신의 마음속 복잡한 생각 위에도 환한 평안의 빛을 비추어 주십니다.' },
    { title: '시편 147편 · 별의 수효를 세시고 이름을 부르심', body: '하나님은 수많은 별의 이름을 하나하나 부르시듯, 상한 마음을 고치시고 당신의 오늘 하루를 친밀하게 붙들어 주시는 다정한 아버지이십니다.' },
    { title: '다니엘 12장 · 이웃을 살리는 별 같은 빛', body: '많은 사람을 옳은 길로 돌아오게 하고 사랑으로 섬기는 삶은 밤하늘의 별처럼 영원히 빛납니다. 오늘 작은 친절 하나로 세상의 어둠을 밝혀 보세요.' },
    { title: '시편 121편 · 해와 달도 해치지 못하는 보호', body: '하늘과 땅을 지으신 하나님이 낮의 햇빛 아래서도, 밤의 달빛 아래서도 당신의 출입을 안전하게 지켜주시니 안심하고 하루를 걸어가세요.' },
    { title: '이사야 40장 · 이름대로 부르시는 전능한 돌봄', body: '눈을 높이 들어 누가 이 모든 별을 창조하였나 보라 하신 말씀처럼, 전능하신 하나님이 지친 당신에게 오늘 독수리 같은 새 힘을 부어주십니다.' },
    { title: '시편 136편 · 해와 달과 별에 담긴 영원한 인자', body: '낮을 주관하는 해와 밤을 비추는 별을 두신 이유가 "그 인자하심이 영원함이로다"라고 성경은 고백합니다. 오늘도 그 영원한 사랑 안에 머무르세요.' },
  ],
  en: [
    { title: 'Psalm 19 · Heavens Declaring God’s Glory', body: 'Without a single spoken word, the sky proclaims the Creator’s faithfulness every day. Look up for a brief moment today and rest in His steady care.' },
    { title: 'Abraham’s Stars · Promises Beyond Counting', body: 'God invited Abraham outside to gaze at the stars when the road ahead felt uncertain. Trust today that His mercies for you reach farther than you can see.' },
    { title: 'Pleiades & Orion · Unchanging Order', body: 'Just as the constellations named in Job keep their faithful course, God’s love and covenant with you remain steady across every season.' },
    { title: 'Star of Bethlehem · Guided Toward Christ', body: 'Like the light that guided travelers straight to Jesus, God faithfully directs your steps through today’s decisions.' },
    { title: 'Bright Morning Star · Hope at Dawn', body: 'No night outlasts the rising morning star. Step into today anchored in Christ, the bright Morning Star who brings fresh hope.' },
    { title: 'Psalm 8 · Known by the Maker of Stars', body: 'The God who set the moon and stars in place knows your name, hears your quiet prayers, and cares for every detail of your day.' },
    { title: 'Genesis 1 · Let There Be Light', body: 'The Creator who spoke light and order into darkness shines clear peace over any cluttered thoughts in your heart today.' },
    { title: 'Psalm 147 · Naming Every Star & Healing Hearts', body: 'The Lord who counts the stars and calls each by name draws close to heal weary hearts and steady your steps today.' },
    { title: 'Daniel 12 · Shining Through Kindness', body: 'Lives marked by quiet faithfulness and love shine like stars in the sky. Brighten someone’s ordinary afternoon with one kind word today.' },
    { title: 'Psalm 121 · Guarded Under Sun and Moon', body: 'The Maker of heaven and earth watches over your coming and going from sunrise to nightfall—walk today with calm confidence.' },
    { title: 'Isaiah 40 · Mighty Creator, Gentle Strength', body: 'Lift up your eyes to the One who created the starry host; He never grows weary and gladly renews your strength today.' },
    { title: 'Psalm 136 · Enduring Love Across the Sky', body: 'Scripture reminds us that sun, moon, and stars all testify to one truth: His loving kindness endures forever.' },
  ],
  es: [
    { title: 'Salmo 19 · Los Cielos Cuentan Su Gloria', body: 'Sin pronunciar palabra, el cielo anuncia cada día la fidelidad del Creador. Mira hacia arriba un instante hoy y descansa en Su cuidado.' },
    { title: 'Las Estrellas de Abraham · Promesas Fieles', body: 'Dios llevó a Abraham a mirar las estrellas cuando el futuro parecía incierto. Confía hoy en que Su gracia supera lo que alcanzas a ver.' },
    { title: 'Pléyades y Orión · Orden Inmutable', body: 'Como las estrellas citadas en Job guardan su curso fiel, el amor y las promesas de Dios por ti permanecen firmes siempre.' },
    { title: 'La Estrella hacia Belén · Guía Segura', body: 'Como la luz que guió a los sabios hasta Jesús, Dios orienta tus pasos con fidelidad en cada decisión de hoy.' },
    { title: 'Estrella de la Mañana · Nuevo Amanecer', body: 'Ninguna noche detiene al lucero del alba. Empieza hoy afirmado en Cristo, quien trae luz fresca y esperanza.' },
    { title: 'Salmo 8 · Conocido por el Creador', body: 'El Dios que colocó la luna y las estrellas conoce tu nombre, escucha tus oraciones sencillas y cuida cada detalle de tu día.' },
    { title: 'Génesis 1 · Sea la Luz', body: 'El Creador que trajo luz y orden en medio de la oscuridad derrama hoy claridad y paz sobre tus pensamientos.' },
    { title: 'Salmo 147 · Llama a Cada Estrella por Nombre', body: 'El Señor que cuenta las estrellas también sana el corazón cansado y sostiene con ternura tus pasos hoy.' },
    { title: 'Daniel 12 · Brillar con Amor Fiel', body: 'Una vida guiada por la rectitud y el amor resplandece como las estrellas. Ilumina hoy el día de alguien con un gesto amable.' },
    { title: 'Salmo 121 · Guardado Bajo el Sol y la Luna', body: 'El Creador del cielo y la tierra guarda tu salida y tu entrada todo el día; camina hoy con tranquila seguridad.' },
    { title: 'Isaías 40 · Creador Fuerte que Da Fuerzas', body: 'Alza los ojos al Creador de las estrellas: Él nunca se cansa y hoy renueva con alegría tu vigor.' },
    { title: 'Salmo 136 · Su Amor Dura para Siempre', body: 'El sol, la luna y las estrellas repiten una misma verdad en la Escritura: la misericordia de Dios es para siempre.' },
  ],
};

// 추가 묵상 컬러 (+12개 -> 기존 12개와 합쳐 총 24개!)
export const EXTRA_GRACE_COLORS: Record<CoreLanguage, GraceColorInfo[]> = {
  ko: [
    { name: '민트 브리즈', hex: '#2dd4bf', meaning: '상쾌한 회복과 새 호흡', reminderText: '산뜻한 민트빛을 볼 때마다 답답한 생각을 내려놓고 "주님, 새 마음을 주세요"라고 짧게 기도해 보세요.' },
    { name: '허니 골드', hex: '#eab308', meaning: '꿀보다 단 말씀의 위로', reminderText: '따뜻한 꿀빛을 볼 때마다 "주의 말씀의 맛이 내게 어찌 그리 단지요"라는 감사를 떠올려 보세요.' },
    { name: '세이지 그린', hex: '#65a30d', meaning: '잔잔한 일상과 자족', reminderText: '차분한 나뭇잎 색을 마주할 때마다 오늘 가진 작은 일상에 감사하는 자족의 평안을 누려 보세요.' },
    { name: '코발트 웨이브', hex: '#2563eb', meaning: '깊은 믿음과 흔들리지 않음', reminderText: '깊은 푸른빛을 볼 때마다 파도 위에서도 손을 잡아주신 예수님의 든든한 믿음을 기억해 보세요.' },
    { name: '피치 블룸', hex: '#fb923c', meaning: '포근한 격려와 웃음', reminderText: '부드러운 살구빛을 볼 때마다 가족이나 동료에게 기분 좋은 응원 한마디를 건네 보세요.' },
    { name: '아메시스트 미스트', hex: '#9333ea', meaning: '겸손한 경배와 존귀', reminderText: '고귀한 자주빛을 마주할 때마다 나를 존귀한 자녀로 불러주신 하나님께 감사를 올려드려 보세요.' },
    { name: '실버 클라우드', hex: '#94a3b8', meaning: '광야를 덮는 보호의 구름', reminderText: '부드러운 구름빛을 볼 때마다 낮의 구름기둥으로 백성을 지켜주신 하나님의 보호하심을 떠올려 보세요.' },
    { name: '체리 블라썸', hex: '#ec4899', meaning: '기다림 끝의 아름다운 열매', reminderText: '화사한 꽃빛을 볼 때마다 때가 되면 가장 아름답게 열매 맺게 하실 하나님의 선하신 시간을 신뢰하세요.' },
    { name: '오션 틸', hex: '#0d9488', meaning: '깊고 넓은 포용과 용서', reminderText: '깊은 바다빛을 마주할 때마다 우리의 허물을 깊은 바다에 던지듯 용서하시는 주님의 은혜를 기억하세요.' },
    { name: '모닝 옐로우', hex: '#facc15', meaning: '아침마다 새로운 성실', reminderText: '밝은 노란빛을 볼 때마다 "아침마다 새로우니 주의 성실하심이 크시도소이다"를 기쁘게 고백해 보세요.' },
    { name: '샌드 베이지', hex: '#d6b88e', meaning: '겸손과 따뜻한 안정감', reminderText: '포근한 모래빛을 볼 때마다 서두르지 않고 차분히 제자리를 지키는 겸손한 평안을 선택해 보세요.' },
    { name: '크림슨 그레이스', hex: '#e11d48', meaning: '변함없는 십자가의 사랑', reminderText: '깊은 붉은빛을 볼 때마다 나를 위해 아낌없이 내어주신 예수님의 크신 사랑에 감사해 보세요.' },
  ],
  en: [
    { name: 'Mint Breeze', hex: '#2dd4bf', meaning: 'Fresh Breath & Renewal', reminderText: 'When you spot soft mint today, release stale stress and whisper, "Lord, renew my spirit."' },
    { name: 'Honey Gold', hex: '#eab308', meaning: 'Sweetness of God’s Word', reminderText: 'Let warm honey gold remind you how sweet God’s faithful promises are to a weary soul.' },
    { name: 'Sage Leaf', hex: '#65a30d', meaning: 'Quiet Contentment', reminderText: 'Muted leafy green invites you to thank God for simple, ordinary blessings right in front of you.' },
    { name: 'Cobalt Wave', hex: '#2563eb', meaning: 'Steady Faith on Waves', reminderText: 'Deep blue reminds you that Jesus reaches out to steady you even when life feels wavy.' },
    { name: 'Peach Bloom', hex: '#fb923c', meaning: 'Warm Encouragement', reminderText: 'Soft peach tones invite you to brighten someone’s day with one cheerful word.' },
    { name: 'Amethyst Mist', hex: '#9333ea', meaning: 'Beloved Identity', reminderText: 'Rich violet reminds you that you are deeply valued and called a beloved child of God.' },
    { name: 'Silver Cloud', hex: '#94a3b8', meaning: 'Sheltering Guidance', reminderText: 'Soft cloud tones remind you of God’s faithful shelter guiding every mile of your journey.' },
    { name: 'Blossom Pink', hex: '#ec4899', meaning: 'Beauty in God’s Time', reminderText: 'Gentle pink reminds you that God makes every season beautiful in His perfect time.' },
    { name: 'Ocean Teal', hex: '#0d9488', meaning: 'Deep Mercy & Grace', reminderText: 'Deep teal reminds you of God’s boundless forgiveness and calls you to extend grace freely.' },
    { name: 'Morning Yellow', hex: '#facc15', meaning: 'New Morning Mercies', reminderText: 'Sunny yellow recalls Lamentations: "They are new every morning; great is Your faithfulness."' },
    { name: 'Warm Sand', hex: '#d6b88e', meaning: 'Humble Steadiness', reminderText: 'Calm beige tones invite an unhurried, humble spirit through today’s routine.' },
    { name: 'Crimson Grace', hex: '#e11d48', meaning: 'Unfailing Cross Love', reminderText: 'Deep crimson reminds you of Christ’s steadfast, sacrificial love that never lets you go.' },
  ],
  es: [
    { name: 'Brisa Menta', hex: '#2dd4bf', meaning: 'Respiro y Renovación', reminderText: 'Al ver tonos menta hoy, suelta el cansancio y ora: "Señor, renueva hoy mi ánimo".' },
    { name: 'Oro Miel', hex: '#eab308', meaning: 'Dulzura de Su Palabra', reminderText: 'Que el tono miel te recuerde cuán dulces y fieles son las promesas de Dios.' },
    { name: 'Verde Salvia', hex: '#65a30d', meaning: 'Contento Sencillo', reminderText: 'El verde suave te invita a agradecer las bendiciones cotidianas que ya tienes.' },
    { name: 'Azul Cobalto', hex: '#2563eb', meaning: 'Fe Firme en la Ola', reminderText: 'El azul profundo te recuerda que Jesús extiende Su mano para sostenerte siempre.' },
    { name: 'Durazno Cálido', hex: '#fb923c', meaning: 'Aliento y Sonrisa', reminderText: 'Los tonos cálidos te invitan a animar hoy a alguien con una palabra sincera.' },
    { name: 'Amatista Suave', hex: '#9333ea', meaning: 'Hijo Amado de Dios', reminderText: 'El violeta te recuerda cuánto te valora Dios como Su hijo amado.' },
    { name: 'Nube Plateada', hex: '#94a3b8', meaning: 'Guía y Abrigo', reminderText: 'Los tonos nube te recuerdan la protección constante de Dios en cada tramo del camino.' },
    { name: 'Rosa Flor', hex: '#ec4899', meaning: 'Hermoso en Su Tiempo', reminderText: 'El rosa suave te recuerda que Dios hace todo hermoso en Su tiempo perfecto.' },
    { name: 'Azul Océano', hex: '#0d9488', meaning: 'Misericordia Profunda', reminderText: 'El tono océano recuerda el perdón inmenso de Dios y te anima a dar gracia hoy.' },
    { name: 'Amarillo Alba', hex: '#facc15', meaning: 'Nuevas Misericordias', reminderText: 'El amarillo luminoso recuerda: "Nuevas son cada mañana; grande es Tu fidelidad".' },
    { name: 'Arena Cálida', hex: '#d6b88e', meaning: 'Humildad y Calma', reminderText: 'Los tonos arena invitan a caminar hoy con humildad, orden y paso tranquilo.' },
    { name: 'Carmesí de Gracia', hex: '#e11d48', meaning: 'Amor Fiel de la Cruz', reminderText: 'El rojo profundo recuerda el amor inmenso de Cristo que nunca te abandona.' },
  ],
};

// 추가 오늘의 마음 쉼표 (+24개 -> 기존 12개와 합쳐 총 36개!)
export const EXTRA_ANCHORS: Record<CoreLanguage, Array<{ title: string; guide: string }>> = {
  ko: [
    { title: '창문 열고 신선한 공기 3번 마시기', guide: '잠시 창문을 열어 바깥 공기를 들이마시며 오늘도 생명을 주신 창조주께 감사해 보세요.' },
    { title: '두 손 펴고 내려놓기 10초', guide: '무릎 위에 두 손바닥을 위로 펴고 "주님, 오늘의 걱정을 올려드립니다"라고 조용히 고백해 보세요.' },
    { title: '좋아하는 찬양 1절만 듣기', guide: '이동 중이나 쉬는 시간에 마음에 평안을 주는 찬양 한 소절로 마음의 온도를 높여 보세요.' },
    { title: '오늘 감사한 사람 1명 떠올리기', guide: '지금의 나를 도와준 고마운 얼굴 한 분을 떠올리며 5초간 축복 기도를 드려 보세요.' },
    { title: '책상 위 1분 깔끔히 정돈하기', guide: '눈앞의 물건 몇 가지만 제자리에 두어도 마음속 복잡한 생각이 함께 정리됩니다.' },
    { title: '답장 전 5초 부드럽게 숨 고르기', guide: '바쁘거나 감정이 올라올 때 5초만 멈추고 한 톤 따뜻한 단어를 골라 답해 보세요.' },
    { title: '발걸음 속도에 맞춰 감사 세기', guide: '열 걸음 걸을 때마다 "주님, 감사합니다"를 마음속으로 세며 평안을 되찾아 보세요.' },
    { title: '점심 후 2분 햇살 쬐기', guide: '잠시 햇빛을 받으며 "의로운 해처럼 나를 비추시는 주님"을 떠올리며 마음을 쉬게 하세요.' },
    { title: '오늘의 말씀 3번 천천히 읽기', guide: '급하게 넘기지 말고 오늘 받은 성경 구절을 소리 내어 세 번 천천히 음미해 보세요.' },
    { title: '미소 지으며 눈가 힘 풀기', guide: '미간에 들어간 힘을 풀고 살짝 미소 지으며 "주님이 함께하시니 괜찮아"라고 다독여 주세요.' },
    { title: '물 한 모금마다 1가지 감사', guide: '물을 마실 때마다 건강, 가족, 일터 등 오늘 누리는 작은 은혜를 하나씩 떠올려 보세요.' },
    { title: '휴대폰 10분 무음 쉼표', guide: '알림을 잠시 끄고 10분만 온전히 주님과 내 마음에 집중하는 고요한 쉼을 누려 보세요.' },
    { title: '가족·이웃 이름 부르며 축복하기', guide: '사랑하는 이들의 이름을 조용히 부르며 "오늘 하루 안전하고 평안하게 지켜주세요" 기도해 보세요.' },
    { title: '종이에 걱정 1줄 적고 접어두기', guide: '머릿속을 맴도는 고민을 딱 한 줄만 적은 뒤 "주님께 맡김"이라 써 두고 잠시 내려놓으세요.' },
    { title: '엘리베이터·신호등 앞 10초 기도', guide: '기다리는 짧은 틈을 짜증 대신 "주님, 이 시간에도 평안을 주세요" 기도로 바꿔 보세요.' },
    { title: '양손 따뜻하게 감싸며 숨 쉬기', guide: '두 손을 부드럽게 모으고 따뜻한 온기를 느끼며 주님의 포근한 품을 떠올려 보세요.' },
    { title: '나무나 꽃 10초 바라보기', guide: '들꽃도 입히시는 하나님을 기억하며 오늘 내 필요도 신실히 채우실 주님을 믿어 보세요.' },
    { title: '하루 중간 "잘하고 있어" 다독이기', guide: '오후가 지칠 때 스스로를 몰아붙이지 말고 "주님 은혜로 여기까지 잘 왔다"고 격려해 주세요.' },
    { title: '칭찬 한마디 먼저 건네기', guide: '곁에 있는 사람에게 진심 어린 칭찬을 건넬 때 내 마음까지 함께 환해집니다.' },
    { title: '바른 자세로 30초 허리 펴기', guide: '구부정한 어깨를 활짝 펴고 깊게 숨 쉬며 담대하고 활기찬 마음으로 다시 시작해 보세요.' },
    { title: '오늘의 신앙 고백 소리 내기', guide: '결과 화면의 한 줄 신앙 고백을 낮고 분명한 목소리로 한 번 선포해 보세요.' },
    { title: '잠들기 전 감사 1줄 메모', guide: '하루를 닫으며 오늘 가장 고마웠던 작은 순간 하나를 휴대폰 메모에 남겨 보세요.' },
    { title: '아쉬움은 용서하고 내일 맡기기', guide: '오늘 조금 서툴렀던 일이 있더라도 자책하지 말고 주님의 긍휼에 맡기며 편히 내려놓으세요.' },
    { title: '아침 첫인사처럼 저녁 감사 인사', guide: '하루 끝에서 "주님, 오늘 하루도 함께 걸어주셔서 감사합니다"라고 다정히 인사해 보세요.' },
  ],
  en: [
    { title: '3 Fresh-Air Breaths by a Window', guide: 'Open a window briefly and thank the Creator for fresh air and the gift of life today.' },
    { title: 'Open-Hands 10-Second Release', guide: 'Rest your palms open upward and silently place today’s concerns into God’s capable hands.' },
    { title: 'One Verse of a Favorite Hymn', guide: 'Play or hum one comforting stanza during a break to warm your spirit.' },
    { title: '5-Second Blessing for a Helper', guide: 'Recall one person who helped shape your life and pray a quick blessing over them.' },
    { title: '1-Minute Desk Reset', guide: 'Put away three small items in front of you to invite clarity into both space and mind.' },
    { title: '5-Second Pause Before Replying', guide: 'Pause 5 calm seconds before answering busy messages and choose one gentler word.' },
    { title: 'Ten Thankful Steps', guide: 'While walking, count ten steps repeating "Thank You, Lord" to steady your pace.' },
    { title: '2 Minutes of Sunlight', guide: 'Step near sunlight after lunch and thank God for shining His grace on your day.' },
    { title: 'Slow 3x Verse Reading', guide: 'Read today’s Scripture slowly three times without rushing, letting one word linger.' },
    { title: 'Soften Your Brow & Smile', guide: 'Relax any tension between your eyebrows, smile gently, and remember God is with you.' },
    { title: 'One Blessing Per Sip', guide: 'With each sip of water today, recall one ordinary mercy—health, home, or friends.' },
    { title: '10-Minute Quiet Unplug', guide: 'Silence phone alerts for 10 peaceful minutes to let your soul catch its breath.' },
    { title: 'Whisper Loved Ones’ Names', guide: 'Quietly lift your family and friends by name asking God to guard their day.' },
    { title: 'One-Line Worry Fold', guide: 'Write one nagging concern on paper, add "In God’s hands," and set it aside.' },
    { title: 'Red-Light & Waiting Prayer', guide: 'Turn a short wait in traffic or a line into a 10-second prayer for peace.' },
    { title: 'Warm Clasp Breath', guide: 'Fold your hands warmly for 15 seconds and rest in the Father’s steady embrace.' },
    { title: '10-Second Tree or Flower Gaze', guide: 'Remember Jesus’ words about the lilies of the field—your Father gladly provides for you.' },
    { title: 'Midday Kindness to Yourself', guide: 'Tell yourself kindly this afternoon: "By God’s grace, I have come this far well."' },
    { title: 'Lead with One Compliment', guide: 'Offer one sincere word of praise today and feel your own heart brighten too.' },
    { title: '30-Second Tall Posture Reset', guide: 'Sit or stand tall, roll your shoulders back, and step forward with calm courage.' },
    { title: 'Speak Today’s Confession Aloud', guide: 'Say today’s one-line faith confession aloud clearly to anchor your thoughts.' },
    { title: 'One-Line Evening Thanks Note', guide: 'Jot down the single brightest moment of today in your notes before bed.' },
    { title: 'Grace Over Imperfections', guide: 'Release any minor slip from today into God’s mercy instead of replaying it tonight.' },
    { title: 'Evening Thank-You Goodnight', guide: 'Close today with a warm, simple "Thank You for walking with me today, Lord."' },
  ],
  es: [
    { title: '3 Respiraciones de Aire Fresco', guide: 'Abre una ventana un momento y agradece al Creador el aire fresco y la vida hoy.' },
    { title: 'Manos Abiertas por 10 Segundos', guide: 'Coloca tus palmas abiertas hacia arriba entregando tus inquietudes en manos de Dios.' },
    { title: 'Una Estrofa de Himno Favorito', guide: 'Escucha o tararea una línea de alabanza en tu descanso para renovar tu ánimo.' },
    { title: 'Bendición de 5s por Quien Te Ayudó', guide: 'Recuerda a una persona que te apoyó en la vida y ora una bendición breve por ella.' },
    { title: '1 Minuto de Orden en Tu Espacio', guide: 'Guarda tres cosas frente a ti para invitar orden tanto a tu mesa como a tu mente.' },
    { title: 'Pausa de 5s Antes de Responder', guide: 'Respira 5 segundos antes de contestar mensajes apresurados y elige palabras suaves.' },
    { title: 'Diez Pasos de Gratitud', guide: 'Al caminar, cuenta diez pasos repitiendo en tu corazón: "Gracias, Señor".' },
    { title: '2 Minutos de Luz Natural', guide: 'Acércate un momento a la luz del día agradeciendo la gracia de Dios sobre tu jornada.' },
    { title: 'Leer 3 Veces el Versículo Hoy', guide: 'Lee despacio el versículo de hoy tres veces dejando que una palabra calme tu alma.' },
    { title: 'Soltar el Ceño y Sonreír', guide: 'Relaja la frente, sonríe con suavidad y recuerda que el Señor camina contigo.' },
    { title: 'Una Gratitud en Cada Sorbo', guide: 'Con cada sorbo de agua hoy, agradece un regalo diario: salud, hogar o familia.' },
    { title: '10 Minutos sin Notificaciones', guide: 'Silencia el celular 10 minutos tranquilos para que tu alma respire en paz.' },
    { title: 'Nombrar y Bendecir a los Tuyos', guide: 'Menciona en silencio a tu familia y amigos pidiendo a Dios que los guarde hoy.' },
    { title: 'Anotar y Soltar una Preocupación', guide: 'Escribe una inquietud en una línea, añade "En manos de Dios" y déjala descansar.' },
    { title: 'Oración en Cada Espera Breve', guide: 'Convierte una fila o semáforo en 10 segundos de oración pidiendo paz.' },
    { title: 'Respirar con Manos Cálidas', guide: 'Junta suavemente tus manos 15 segundos descansando en el abrigo fiel del Padre.' },
    { title: 'Mirar una Planta o Flor 10s', guide: 'Recuerda las palabras de Jesús sobre los lirios del campo: tu Padre cuida de ti.' },
    { title: 'Palabras Amables Contigo Hoy', guide: 'Dite con cariño esta tarde: "Con la gracia de Dios, he llegado bien hasta aquí".' },
    { title: 'Regalar Primero un Elogio', guide: 'Ofrece un reconocimiento sincero hoy y siente cómo tu propio corazón se alegra.' },
    { title: '30 Segundos de Postura Firme', guide: 'Endereza la espalda, relaja los hombros y avanza con serena confianza.' },
    { title: 'Declarar Tu Confesión en Voz Alta', guide: 'Lee en voz clara la confesión de fe de hoy para afirmar tu mente.' },
    { title: 'Una Línea de Gratitud Nocturna', guide: 'Anota antes de dormir el momento más luminoso que viviste hoy.' },
    { title: 'Gracia Sobre los Pequeños Errores', guide: 'Entrega cualquier tropiezo pequeño a la misericordia de Dios sin reprocharte.' },
    { title: 'Buenas Noches de Gratitud', guide: 'Cierra el día diciendo con sencillez: "Gracias, Señor, por caminar conmigo hoy".' },
  ],
};
