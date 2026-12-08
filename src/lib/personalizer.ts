import {
  ChristianTitle,
  DailyActionItem,
  FaceFeatureDetails,
  FaceMetrics,
  Gender,
  Language,
  LifeStageInfo,
  RecommendedPraise,
  UserProfile,
} from '../types/bible';
import { getLocalDateKey } from './todayStorage';
import { josa } from './koreanJosa';
import { CatalogVerseEntry, VERSE_CATALOG } from './verseCatalog';
import {
  ACTION_POOL_EN,
  ACTION_POOL_KO,
  CORE_MISSIONS_EN,
  CORE_MISSIONS_KO,
  QUESTIONS_EN,
  QUESTIONS_KO,
} from './poolsQuestionsActions';
import {
  HABIT_POOL_EN,
  HABIT_POOL_KO,
  PRAISE_POOL_EN,
  PRAISE_POOL_KO,
  PRAYER_CLOSINGS_EN,
  PRAYER_CLOSINGS_KO,
  PRAYER_MIDDLES_EN,
  PRAYER_MIDDLES_KO,
  PRAYER_OPENINGS_EN,
  PRAYER_OPENINGS_KO,
  PRAYER_TITLES_EN,
  PRAYER_TITLES_KO,
  READING_POOL_EN,
  READING_POOL_KO,
} from './poolsExtras';
import {
  ACTION_POOL_ES,
  CORE_MISSIONS_ES,
  QUESTIONS_ES,
} from './poolsQuestionsActionsEs';
import {
  FACE_FEATURE_PHRASES_ES,
  HABIT_POOL_ES,
  PRAISE_POOL_ES,
  PRAYER_CLOSINGS_ES,
  PRAYER_MIDDLES_ES,
  PRAYER_OPENINGS_ES,
  PRAYER_TITLES_ES,
  READING_POOL_ES,
  ROLE_CONTEXT_ES,
} from './poolsExtrasEs';
import {
  WAVE2_ACTION_POOL_EN,
  WAVE2_ACTION_POOL_ES,
  WAVE2_ACTION_POOL_KO,
  WAVE2_CORE_MISSIONS_EN,
  WAVE2_CORE_MISSIONS_ES,
  WAVE2_CORE_MISSIONS_KO,
  WAVE2_QUESTIONS_EN,
  WAVE2_QUESTIONS_ES,
  WAVE2_QUESTIONS_KO,
} from './poolsWave2QA';
import {
  WAVE2_HABIT_EN,
  WAVE2_HABIT_ES,
  WAVE2_HABIT_KO,
  WAVE2_PRAISE_EN,
  WAVE2_PRAISE_ES,
  WAVE2_PRAISE_KO,
  WAVE2_READING_EN,
  WAVE2_READING_ES,
  WAVE2_READING_KO,
} from './poolsWave2Extras';
import {
  buildWave3FaceMoodTemplates,
  buildWave3SkipOpenings,
} from './faceTemplatesWave3';
import {
  WAVE3_CORE_MISSIONS_EN,
  WAVE3_CORE_MISSIONS_ES,
  WAVE3_CORE_MISSIONS_KO,
  WAVE3_QUESTIONS_EN,
  WAVE3_QUESTIONS_ES,
  WAVE3_QUESTIONS_KO,
} from './poolsWave3QA';
import {
  WAVE3_ACTION_POOL_EN,
  WAVE3_ACTION_POOL_ES,
  WAVE3_ACTION_POOL_KO,
} from './poolsWave3Actions';
import {
  WAVE3_PRAISE_EN,
  WAVE3_PRAISE_ES,
  WAVE3_PRAISE_KO,
} from './poolsWave3Praise';
import {
  WAVE3_HABIT_EN,
  WAVE3_HABIT_ES,
  WAVE3_HABIT_KO,
  WAVE3_READING_EN,
  WAVE3_READING_ES,
  WAVE3_READING_KO,
} from './poolsWave3HabitsReadings';
import {
  ACTION_POOL_FR,
  buildFrFaceMoodTemplates,
  buildFrSkipOpenings,
  CORE_MISSIONS_FR,
  FACE_FEATURE_PHRASES_FR,
  HABIT_POOL_FR,
  PRAISE_POOL_FR,
  PRAYER_CLOSINGS_FR,
  PRAYER_MIDDLES_FR,
  PRAYER_OPENINGS_FR,
  PRAYER_TITLES_FR,
  QUESTIONS_FR,
  READING_POOL_FR,
  ROLE_CONTEXT_FR,
} from './poolsFr';
import {
  ACTION_POOL_RU,
  buildRuFaceMoodTemplates,
  buildRuSkipOpenings,
  CORE_MISSIONS_RU,
  FACE_FEATURE_PHRASES_RU,
  HABIT_POOL_RU,
  PRAISE_POOL_RU,
  PRAYER_CLOSINGS_RU,
  PRAYER_MIDDLES_RU,
  PRAYER_OPENINGS_RU,
  PRAYER_TITLES_RU,
  QUESTIONS_RU,
  READING_POOL_RU,
  ROLE_CONTEXT_RU,
} from './poolsRu';

const RECENT_VERSES_KEY = 'daybible2u_recent_verses_v2';
const ANTI_REPEAT_DAYS = 240;

interface RecentVerseRecord {
  dateKey: string;
  verseId: string;
}

// 결정론적 해시 (시드 생성)
export function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

// 최근 60일 사용된 구절 목록 로드
function loadRecentVerses(): RecentVerseRecord[] {
  try {
    const raw =
      localStorage.getItem(RECENT_VERSES_KEY) ||
      localStorage.getItem('daybible2u_recent_verses_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(-ANTI_REPEAT_DAYS);
  } catch {
    return [];
  }
}

// 오늘 선택된 구절 이력 저장 (같은 날이면 갱신, 최근 60일 유지)
function recordVerseUsed(dateKey: string, verseId: string): void {
  try {
    const list = loadRecentVerses().filter((r) => r.dateKey !== dateKey);
    list.push({ dateKey, verseId });
    localStorage.setItem(RECENT_VERSES_KEY, JSON.stringify(list.slice(-ANTI_REPEAT_DAYS)));
  } catch {
    // ignore
  }
}

// 최근 240일 중복을 피하면서 성경 구절 중 오늘의 말씀 선정 (fr/ru는 고유 번역 구절 풀에서 100% 선택)
export function pickDailyVerse(
  mood: FaceMetrics['dominantMood'],
  seed: number,
  dateKey: string,
  lang: Language = 'ko'
): CatalogVerseEntry {
  const recent = loadRecentVerses();
  // 어제 이전 최대 240일 동안 나온 구절 ID들 (같은 날 재스캔은 허용)
  const pastUsedIds = new Set(
    recent.filter((r) => r.dateKey !== dateKey).map((r) => r.verseId)
  );

  const eligibleCatalog =
    lang === 'fr'
      ? VERSE_CATALOG.filter((v) => Boolean(v.fr))
      : lang === 'ru'
      ? VERSE_CATALOG.filter((v) => Boolean(v.ru))
      : VERSE_CATALOG;

  // 1순위: 현재 얼굴/상태 테마와 일치하면서 최근 중복 회피 기간 내 안 나온 구절
  const moodMatches = eligibleCatalog.filter((v) => v.mood === mood);
  const freshMoodMatches = moodMatches.filter((v) => !pastUsedIds.has(v.id));

  let chosen: CatalogVerseEntry;
  if (freshMoodMatches.length > 0) {
    chosen = freshMoodMatches[seed % freshMoodMatches.length];
  } else {
    // 2순위: 해당 테마가 모두 나왔다면 전체 풀 중 최근 미사용 구절로 확장
    const freshAny = eligibleCatalog.filter((v) => !pastUsedIds.has(v.id));
    if (freshAny.length > 0) {
      chosen = freshAny[seed % freshAny.length];
    } else {
      chosen = moodMatches[seed % moodMatches.length] || eligibleCatalog[seed % eligibleCatalog.length];
    }
  }

  recordVerseUsed(dateKey, chosen.id);
  return chosen;
}

// =========================================================================
// 1. 얼굴 이목구비 형태 설명 사전 (쉬운 현대어 + 자연스러운 영어)
// =========================================================================
const FACE_FEATURE_PHRASES_KO = {
  faceShape: {
    oval: '부드럽게 균형 잡힌 계란형 얼굴선',
    round: '친근하고 복스러운 둥근 얼굴선',
    angular: '믿음직스럽고 의지가 느껴지는 단단한 얼굴선',
    long: '차분하고 세련된 분위기의 길쭉한 얼굴선',
    heart: '생기 있고 밝은 인상의 하트형 얼굴선',
  },
  eyeShape: {
    bright: '맑고 에너지가 느껴지는 또렷한 눈매',
    gentle: '사람을 편안하게 만드는 부드럽고 선한 눈매',
    focused: '생각이 깊고 집중력이 돋보이는 차분한 눈매',
    smiling: '보기만 해도 기분 좋아지는 웃음 띤 눈매',
  },
  eyebrowShape: {
    arch: '유연하고 따뜻한 느낌의 아치형 눈썹',
    straight: '반듯하고 정직한 성품이 보이는 일자 눈썹',
    strong: '추진력과 결단력이 느껴지는 선명한 눈썹',
    soft: '여유롭고 너그러운 인상의 완만한 눈썹',
  },
  noseShape: {
    generous: '듬직하고 넉넉한 복이 느껴지는 코',
    defined: '자기 중심이 바르게 잡힌 오똑하고 곧은 코',
    balanced: '전체 얼굴의 중심을 안정감 있게 잡아주는 단정한 코',
  },
  mouthShape: {
    wideSmile: '시원하게 열려 좋은 말을 많이 전할 환한 입매',
    warm: '다정하고 따뜻한 위로가 어울리는 부드러운 입매',
    calm: '신중하고 진심 어린 말을 담는 단정한 입매',
  },
  balance: {
    forehead: '시원하게 트인 이마에서 좋은 아이디어와 지혜가 느껴지는 인상',
    middle: '눈과 코의 중심이 살아 있어 실행력이 돋보이는 인상',
    lower: '입과 턱선이 안정적이어서 끝까지 해내는 끈기가 보이는 인상',
    harmony: '이마·눈코·입턱의 비율이 고르게 어우러진 편안한 인상',
  },
};

const FACE_FEATURE_PHRASES_EN = {
  faceShape: {
    oval: 'a softly balanced oval face shape',
    round: 'a warm, approachable round face shape',
    angular: 'a steady, dependable jawline',
    long: 'a calm, thoughtful face profile',
    heart: 'a bright, lively heart-shaped contour',
  },
  eyeShape: {
    bright: 'clear, energetic eyes',
    gentle: 'kind eyes that put others at ease',
    focused: 'steady, attentive eyes',
    smiling: 'warm eyes carrying a natural smile',
  },
  eyebrowShape: {
    arch: 'gentle arched brows',
    straight: 'honest, steady brows',
    strong: 'determined, expressive brows',
    soft: 'relaxed, easygoing brows',
  },
  noseShape: {
    generous: 'a warm, generous expression at the center of your face',
    defined: 'a clear, focused profile',
    balanced: 'well-balanced features',
  },
  mouthShape: {
    wideSmile: 'an open, cheerful smile ready to encourage others',
    warm: 'a kind, welcoming smile',
    calm: 'a composed, sincere expression',
  },
  balance: {
    forehead: 'an open forehead reflecting clear thought',
    middle: 'strong focus and drive in your expression',
    lower: 'steady endurance and follow-through',
    harmony: 'well-rounded harmony across your features',
  },
};

// =========================================================================
// 2. 성별 & 직분별 맞춤 격려 문구 (쉬운 현대어 + 영어)
// =========================================================================
const ROLE_CONTEXT_KO: Record<ChristianTitle, { male: string; female: string }> = {
  성도: {
    male: '가정과 일상 속에서 묵묵히 믿음을 지켜가는 모습',
    female: '일상의 작은 자리마다 따뜻한 믿음의 향기를 채워가는 모습',
  },
  청년: {
    male: '앞날의 진로와 꿈을 향해 힘차게 도전하는 청년의 발걸음',
    female: '새로운 가능성과 소망을 품고 걸어가는 청년의 빛나는 하루',
  },
  형제: {
    male: '주변 사람들에게 든든한 힘이 되어 주는 믿음직한 발걸음',
    female: '주변 사람들에게 든든한 힘이 되어 주는 믿음직한 발걸음',
  },
  자매: {
    male: '섬세하고 따뜻한 마음으로 주변을 돌보는 아름다운 발걸음',
    female: '섬세하고 따뜻한 마음으로 주변을 돌보는 아름다운 발걸음',
  },
  집사: {
    male: '교회와 일터에서 성실하게 맡겨진 자리를 섬기는 충성된 모습',
    female: '교회와 가정에서 부지런히 사랑으로 섬기는 귀한 손길',
  },
  안수집사: {
    male: '공동체의 든든한 기둥으로 묵묵히 책임을 감당하는 믿음직한 모습',
    female: '공동체의 든든한 기둥으로 묵묵히 책임을 감당하는 믿음직한 모습',
  },
  권사: {
    male: '깊은 기도와 따뜻한 품으로 이웃을 세워주는 귀한 섬김',
    female: '깊은 기도와 따뜻한 어머니 같은 품으로 주변을 세워주는 귀한 섬김',
  },
  장로: {
    male: '오랜 믿음의 연륜과 지혜로 본을 보이며 공동체를 지키는 든든한 모습',
    female: '오랜 믿음의 연륜과 지혜로 본을 보이며 공동체를 지키는 든든한 모습',
  },
  사모: {
    male: '보이지 않는 자리에서 기도와 사랑으로 동역하는 귀한 헌신',
    female: '보이지 않는 자리에서 기도와 사랑으로 묵묵히 동역하는 귀한 헌신',
  },
  목회자: {
    male: '말씀과 기도로 많은 영혼을 돌보며 앞장서 걸어가는 사명의 발걸음',
    female: '말씀과 기도로 많은 영혼을 돌보며 앞장서 걸어가는 사명의 발걸음',
  },
};

const ROLE_CONTEXT_EN: Record<ChristianTitle, { male: string; female: string }> = {
  성도: {
    male: 'your steady walk of faith in everyday life',
    female: 'the warm grace you bring to everyday moments',
  },
  청년: {
    male: 'your bold steps toward your calling and future',
    female: 'your bright hopes and fresh steps of faith',
  },
  형제: {
    male: 'your dependable strength and encouragement to others',
    female: 'your dependable strength and encouragement to others',
  },
  자매: {
    male: 'your thoughtful care and gentle warmth toward others',
    female: 'your thoughtful care and gentle warmth toward others',
  },
  집사: {
    male: 'your faithful service in both church and workplace',
    female: 'your generous, caring hands serving home and church',
  },
  안수집사: {
    male: 'your steady leadership as a pillar of your community',
    female: 'your steady leadership as a pillar of your community',
  },
  권사: {
    male: 'your faithful prayers and warm encouragement for others',
    female: 'your faithful prayers and warm, nurturing spirit',
  },
  장로: {
    male: 'your seasoned wisdom and steady example of faith',
    female: 'your seasoned wisdom and steady example of faith',
  },
  사모: {
    male: 'your quiet devotion and faithful prayers behind the scenes',
    female: 'your quiet devotion and faithful prayers behind the scenes',
  },
  목회자: {
    male: 'your dedicated calling to shepherd and care for souls',
    female: 'your dedicated calling to shepherd and care for souls',
  },
};

// =========================================================================
// 3. 맞춤형 진단 문장 조합 빌더 (얼굴 스캔 vs 스캔없이 진행)
// =========================================================================
export function buildPersonalizedDiagnosis(
  displayName: string,
  user: UserProfile,
  lifeStage: LifeStageInfo,
  metrics: FaceMetrics,
  seed: number,
  lang: Language
): string {
  const gender: Gender = user.gender || 'male';
  const title: ChristianTitle = user.title || '성도';

  if (metrics.isSkippedScan || !metrics.faceFeatures) {
    // 스캔 없이 진행: 이름, 성별, 나이, 직분, 오늘 요일만으로 다채롭게 조합
    const roleMsg =
      lang === 'fr'
        ? ROLE_CONTEXT_FR[title][gender]
        : lang === 'ru'
        ? ROLE_CONTEXT_RU[title][gender]
        : lang === 'es'
        ? ROLE_CONTEXT_ES[title][gender]
        : lang === 'en'
        ? ROLE_CONTEXT_EN[title][gender]
        : ROLE_CONTEXT_KO[title][gender];

    if (lang === 'fr') {
      const openingsFr = buildFrSkipOpenings(displayName, lifeStage.age, roleMsg, lifeStage.stage);
      return `${openingsFr[seed % openingsFr.length]} ${lifeStage.stageMessage}`;
    }

    if (lang === 'ru') {
      const openingsRu = buildRuSkipOpenings(displayName, lifeStage.age, roleMsg, lifeStage.stage);
      return `${openingsRu[seed % openingsRu.length]} ${lifeStage.stageMessage}`;
    }

    if (lang === 'es') {
      const openingsEs = [
        `Hoy, Dios mira con cariño ${roleMsg} en tu etapa de ${lifeStage.stage.toLowerCase()} (${lifeStage.age} años).`,
        `Pensando en la etapa de ${displayName} (${lifeStage.stage.toLowerCase()}, ${lifeStage.age} años), la Palabra de hoy habla directo a ${roleMsg}.`,
        `En este nuevo día, el Señor anima con ternura a ${displayName} en ${roleMsg}.`,
        `Al abrir esta mañana (${lifeStage.stage.toLowerCase()}, ${lifeStage.age} años), Dios bendice ${roleMsg} con gracia fresca.`,
        `El Señor conoce de cerca ${roleMsg} y ha preparado un mensaje oportuno para ${displayName} hoy.`,
        `Con gratitud por esta temporada (${lifeStage.stage.toLowerCase()}, ${lifeStage.age} años), camina hoy confiando en que Dios respalda ${roleMsg}.`,
        `Cada esfuerzo fiel en ${roleMsg} es visto por el Padre; recibe hoy nueva paz para tu corazón.`,
        `Que la luz de la Escritura ilumine hoy a ${displayName} en cada paso de ${roleMsg}.`,
        `En medio de los deberes de esta etapa (${lifeStage.age} años), Dios renueva hoy tus fuerzas en ${roleMsg}.`,
        `Hoy es un buen día para descansar en la fidelidad del Señor mientras sirves en ${roleMsg}.`,
        `Dios camina fielmente al lado de ${displayName} en esta temporada de ${lifeStage.stage.toLowerCase()}.`,
        `Que esta palabra diaria fortalezca tu ánimo y llene de paz ${roleMsg}.`,
        ...buildWave3SkipOpenings('es', displayName, lifeStage.age, roleMsg, lifeStage.stage),
      ];
      return `${openingsEs[seed % openingsEs.length]} ${lifeStage.stageMessage}`;
    }

    if (lang === 'en') {
      const openings = [
        `Today, God sees ${roleMsg} as a ${lifeStage.stage.toLowerCase()} (age ${lifeStage.age}).`,
        `Thinking of ${displayName}'s season as a ${lifeStage.stage.toLowerCase()} (age ${lifeStage.age}), today’s Scripture speaks directly to ${roleMsg}.`,
        `On this new day, the Lord warmly encourages ${displayName} in ${roleMsg}.`,
        `Opening this morning in your ${lifeStage.stage.toLowerCase()} season (age ${lifeStage.age}), God meets ${roleMsg} with fresh grace.`,
        `The Lord knows every detail of ${roleMsg} and brings a timely word of comfort for ${displayName} today.`,
        `In gratitude for this season (age ${lifeStage.age}), step forward knowing God faithfully upholds ${roleMsg}.`,
        `Not a single quiet effort in ${roleMsg} goes unnoticed by your Father—receive fresh peace today.`,
        `May Scripture shed clear light over ${displayName} through every moment of ${roleMsg} today.`,
        `Amid the responsibilities of your ${lifeStage.stage.toLowerCase()} years, God renews your strength for ${roleMsg}.`,
        `Today is a fresh invitation to lean on God’s faithfulness as you walk in ${roleMsg}.`,
        `The Good Shepherd walks closely beside ${displayName} throughout this ${lifeStage.stage.toLowerCase()} season.`,
        `May today’s word steady your heart and fill ${roleMsg} with calm joy.`,
        ...buildWave3SkipOpenings('en', displayName, lifeStage.age, roleMsg, lifeStage.stage),
      ];
      return `${openings[seed % openings.length]} ${lifeStage.stageMessage}`;
    }

    const openingsKo = [
      `오늘 ${displayName}의 소중한 나이(${lifeStage.stage}, 만 ${lifeStage.age}세)와 ${josa(roleMsg, '을를')} 하나님께서 따뜻하게 지켜보고 계십니다.`,
      `새로운 하루를 여는 ${displayName}(${lifeStage.stage}, 만 ${lifeStage.age}세)의 ${roleMsg} 위에 주님이 꼭 필요한 말씀을 보내주셨습니다.`,
      `${josa(displayName, '이가')} 오늘 살아가는 ${lifeStage.stage}(만 ${lifeStage.age}세)의 자리와 ${josa(roleMsg, '을를')} 응원하며 오늘의 말씀을 준비했습니다.`,
      `오늘도 신실하게 하루를 맞이하는 ${displayName}(${lifeStage.stage}, 만 ${lifeStage.age}세)의 ${roleMsg} 가운데 주님의 은혜가 풍성히 채워지길 기도합니다.`,
      `${displayName}의 ${lifeStage.stage}(만 ${lifeStage.age}세) 계절과 ${josa(roleMsg, '을를')} 누구보다 잘 아시는 하나님께서 오늘 꼭 맞는 위로를 전하십니다.`,
      `반갑게 하루의 문을 연 ${displayName}(${lifeStage.stage}, 만 ${lifeStage.age}세)의 ${roleMsg} 위로 새 아침의 평안이 머물기를 축복합니다.`,
      `하나님께서 ${displayName}의 ${lifeStage.stage}(만 ${lifeStage.age}세) 걸음을 기억하시고, ${roleMsg} 가운데 꼭 필요한 지혜를 선물하십니다.`,
      `묵묵히 감당해 오신 ${displayName}의 ${roleMsg} 위에 오늘 주님의 넉넉한 위로와 새 힘이 더해지길 소망합니다.`,
      `이 귀한 ${lifeStage.stage}(만 ${lifeStage.age}세)의 시간 속에서 ${josa(roleMsg, '을를')} 지켜가는 ${displayName}에게 주님이 따뜻한 말씀으로 다가오십니다.`,
      `어제보다 더 평안한 오늘을 기대하며, ${displayName}의 ${roleMsg} 가운데 선한 열매가 맺히길 축복합니다.`,
      `선한 목자 되신 주님께서 ${displayName}(${lifeStage.stage}, 만 ${lifeStage.age}세)의 ${josa(roleMsg, '을를')} 친히 인도해 주실 복된 아침입니다.`,
      `오늘 하루 ${josa(displayName, '이가')} 서 있는 모든 자리와 ${roleMsg} 위에 하나님의 샬롬과 기쁨이 가득하길 기도합니다.`,
      ...buildWave3SkipOpenings('ko', displayName, lifeStage.age, roleMsg, lifeStage.stage),
    ];
    return `${openingsKo[seed % openingsKo.length]} ${lifeStage.stageMessage}`;
  }

  // 얼굴 스캔 진행 시: 실제 이목구비(얼굴형, 눈, 눈썹, 코, 입, 균형) + 표정 + 성별/직분 조합!
  const f: FaceFeatureDetails = metrics.faceFeatures;
  const roleMsg =
    lang === 'fr'
      ? ROLE_CONTEXT_FR[title][gender]
      : lang === 'ru'
      ? ROLE_CONTEXT_RU[title][gender]
      : lang === 'es'
      ? ROLE_CONTEXT_ES[title][gender]
      : lang === 'en'
      ? ROLE_CONTEXT_EN[title][gender]
      : ROLE_CONTEXT_KO[title][gender];

  if (lang === 'fr') {
    const p = FACE_FEATURE_PHRASES_FR;
    const featurePool = [
      p.faceShape[f.faceShapeKey],
      p.eyeShape[f.eyeShapeKey],
      p.eyebrowShape[f.eyebrowShapeKey],
      p.noseShape[f.noseShapeKey],
      p.mouthShape[f.mouthShapeKey],
      p.balance[f.balanceKey],
    ];
    const f1 = featurePool[seed % featurePool.length];
    const f2 = featurePool[(seed + 2) % featurePool.length];
    const moodTailFr = buildFrFaceMoodTemplates(displayName, f1, f2, roleMsg);
    const optionsFr = moodTailFr[metrics.dominantMood] || moodTailFr.peace;
    return optionsFr[(seed >>> 2) % optionsFr.length];
  }

  if (lang === 'ru') {
    const p = FACE_FEATURE_PHRASES_RU;
    const featurePool = [
      p.faceShape[f.faceShapeKey],
      p.eyeShape[f.eyeShapeKey],
      p.eyebrowShape[f.eyebrowShapeKey],
      p.noseShape[f.noseShapeKey],
      p.mouthShape[f.mouthShapeKey],
      p.balance[f.balanceKey],
    ];
    const f1 = featurePool[seed % featurePool.length];
    const f2 = featurePool[(seed + 2) % featurePool.length];
    const moodTailRu = buildRuFaceMoodTemplates(displayName, f1, f2, roleMsg);
    const optionsRu = moodTailRu[metrics.dominantMood] || moodTailRu.peace;
    return optionsRu[(seed >>> 2) % optionsRu.length];
  }

  if (lang === 'es') {
    const p = FACE_FEATURE_PHRASES_ES;
    const featurePool = [
      p.faceShape[f.faceShapeKey],
      p.eyeShape[f.eyeShapeKey],
      p.eyebrowShape[f.eyebrowShapeKey],
      p.noseShape[f.noseShapeKey],
      p.mouthShape[f.mouthShapeKey],
      p.balance[f.balanceKey],
    ];
    const f1 = featurePool[seed % featurePool.length];
    const f2 = featurePool[(seed + 2) % featurePool.length];

    const moodTailEs: Record<FaceMetrics['dominantMood'], string[]> = {
      rest: [
        `Detrás de ${f1} y ${f2}, se nota el cansancio honesto de dar lo mejor de ti. Hoy Dios te invita a pausar y descansar profundamente en Él.`,
        `Tu escaneo muestra ${f1} junto con ${f2}. Has trabajado con fidelidad en ${roleMsg}; deja que el Señor renueve hoy tu espíritu.`,
        `En ${f1} y ${f2} se refleja una entrega sincera que merece un respiro hoy. Descansa en la paz del Buen Pastor en medio de ${roleMsg}.`,
        `Con ${f2} y ${f1}, tu rostro cuenta una semana de esfuerzo constante. Entrega hoy tus cargas a Dios y recibe fuerzas nuevas.`,
        `Se nota ternura en ${f1}, acompañada por cierto desgaste en ${f2}. Permítete hoy pausas tranquilas confiando en el cuidado del Señor.`,
        `Hoy ${f1} y ${f2} invitan a bajar un poco el ritmo; el Señor cuida de ${roleMsg} incluso cuando tú descansas.`,
        `A través de ${f2} y ${f1}, Dios ve tu constancia silenciosa y te regala hoy consuelo y alivio genuino.`,
        `Descansa hoy con libertad: detrás de ${f1} y ${f2}, el Padre renueva tu ánimo para seguir caminando en paz.`,
      ],
      joy: [
        `Se nota una calidez sincera en ${f1} y ${f2} hoy. Que tu energía luminosa bendiga a quienes te rodean en ${roleMsg}.`,
        `Con ${f1} y ${f2}, tu expresión refleja alegría y gratitud hoy; comparte ese buen ánimo con tu familia y prójimo.`,
        `En ${f2} y ${f1} brilla una sonrisa agradecida hoy. Que tu alegría en ${roleMsg} sea un regalo para quienes encuentres.`,
        `Tu escaneo refleja frescura en ${f1} y ${f2}. Disfruta las pequeñas bendiciones que Dios preparó para este día.`,
        `Hay una luz amable en ${f1} y ${f2} hoy; lleva esa gratitud con sencillez a cada encuentro en ${roleMsg}.`,
        `Con ${f2} y ${f1}, transmites un ánimo alegre que levanta el ambiente; da gracias a Dios por este buen día.`,
        `Se percibe un corazón agradecido detrás de ${f1} y ${f2}; multiplica hoy tu gozo compartiendo palabras de ánimo.`,
        `Tu expresión en ${f1} y ${f2} irradia esperanza viva; camina hoy celebrando la bondad fiel del Señor.`,
      ],
      courage: [
        `En ${f1} y ${f2} se refleja una serena determinación hoy. Da pasos firmes en ${roleMsg} sabiendo que Dios camina contigo.`,
        `Hay claridad y firmeza en ${f2} y ${f1}. Confía en que el Señor respalda cada paso valiente que des hoy.`,
        `En ${f1} y ${f2} se nota una convicción tranquila para afrontar nuevos retos en ${roleMsg} con la ayuda de Dios.`,
        `Con ${f2} y ${f1}, hoy es un gran día para empezar con fe lo que tenías pendiente: Dios fortalece tus pasos.`,
        `Tu escaneo muestra valor sereno en ${f1} y ${f2}; avanza sin temor sabiendo que el Señor es tu ayudador.`,
        `Detrás de ${f1} y ${f2} hay constancia firme; apoya tu esfuerzo en la fuerza de Cristo hoy.`,
        `Se percibe determinación limpia en ${f2} y ${f1}; que Dios corone con victoria serena ${roleMsg}.`,
        `Camina con la frente en alto hoy: en ${f1} y ${f2} brilla el ánimo que nace de confiar en Dios.`,
      ],
      wisdom: [
        `En ${f1} y ${f2} se percibe un espíritu reflexivo y atento hoy. Invita a Dios a cada decisión importante que enfrentes.`,
        `Con ${f2} y ${f1}, tienes disposición para un juicio claro hoy; pide sabiduría a Dios con confianza en ${roleMsg}.`,
        `Tu escaneo refleja calma pensativa en ${f1} y ${f2}; una breve oración antes de decidir abrirá el mejor camino hoy.`,
        `Hay serenidad y buen criterio en ${f2} y ${f1}; confía en que la Palabra alumbrará tu paso en ${roleMsg}.`,
        `En ${f1} y ${f2} se nota atención cuidadosa a los detalles; hoy el Señor ordena tus prioridades con claridad.`,
        `Con ${f1} y ${f2}, escuchar con paciencia será tu mayor fortaleza en las charlas de hoy.`,
        `Se refleja madurez tranquila en ${f2} y ${f1}; pide al Padre claridad sencilla y camina sin apuro.`,
        `Hoy ${f1} y ${f2} muestran una mente dispuesta a discernir lo mejor en cada paso de ${roleMsg}.`,
      ],
      love: [
        `En ${f1} y ${f2} se refleja una bondad cercana hoy. Tus palabras amables pueden traer mucho consuelo en ${roleMsg}.`,
        `Hay una calidez acogedora en ${f2} y ${f1}. Deja que el amor de Cristo fluya con naturalidad a través de ti hoy.`,
        `Tu escaneo transmite empatía sincera en ${f1} y ${f2}; un saludo afectuoso tuyo puede sanar el día de alguien.`,
        `Con ${f2} y ${f1}, tu presencia hace sentir en casa a quienes te rodean en ${roleMsg}.`,
        `Se percibe ternura y paciencia en ${f1} y ${f2}; siembra hoy pequeños gestos de gracia a tu alrededor.`,
        `Detrás de ${f1} y ${f2} hay un corazón generoso; recuerda recibir primero el amor de Dios antes de dar.`,
        `En ${f2} y ${f1} brilla una amabilidad genuina; hoy tus gestos reflejarán la cercanía de Jesús.`,
        `Camina hoy compartiendo cariño sincero: en ${f1} y ${f2} se nota la calidez que bendice a tu prójimo.`,
      ],
      peace: [
        `En ${f1} y ${f2} se nota un espíritu sereno y equilibrado hoy. Cuida esa paz mientras caminas en ${roleMsg}.`,
        `Con ${f1} y ${f2}, la paz tranquila de Dios reposa sobre ti hoy; avanza a un ritmo sereno y confiado.`,
        `Tu escaneo refleja armonía y quietud en ${f2} y ${f1}; que esa serenidad sea refugio para otros en ${roleMsg}.`,
        `Hay una calma firme en ${f1} y ${f2} hoy; entrega cualquier prisa en oración y disfruta este día.`,
        `En ${f1} y ${f2} se percibe estabilidad interior; permanece anclado en las promesas fieles de Dios.`,
        `Con ${f2} y ${f1}, caminas hoy con un corazón tranquilo que sabe confiar en el cuidado del Señor.`,
        `Se nota reposo y equilibrio en ${f1} y ${f2}; agradece hoy el regalo silencioso de la paz de Cristo.`,
        `Hoy ${f2} y ${f1} reflejan un alma serena; lleva el shalom de Dios a tu hogar y trabajo.`,
      ],
    };

    const wave3Es = buildWave3FaceMoodTemplates('es', displayName, f1, f2, roleMsg);
    const moodKey = metrics.dominantMood || 'peace';
    const optionsEs = [
      ...(moodTailEs[moodKey] || moodTailEs.peace),
      ...(wave3Es[moodKey] || wave3Es.peace),
    ];
    return optionsEs[(seed >>> 2) % optionsEs.length];
  }

  if (lang === 'en') {
    const p = FACE_FEATURE_PHRASES_EN;
    const featurePool = [
      p.faceShape[f.faceShapeKey],
      p.eyeShape[f.eyeShapeKey],
      p.eyebrowShape[f.eyebrowShapeKey],
      p.noseShape[f.noseShapeKey],
      p.mouthShape[f.mouthShapeKey],
      p.balance[f.balanceKey],
    ];
    const f1 = featurePool[seed % featurePool.length];
    const f2 = featurePool[(seed + 2) % featurePool.length];

    const moodTail: Record<FaceMetrics['dominantMood'], string[]> = {
      rest: [
        `Behind ${f1} and ${f2}, there is honest tiredness from giving your best. Today, God invites you to pause and rest deeply in Him.`,
        `Your scan shows ${f1} paired with ${f2}. You have worked faithfully—let the Lord refresh your spirit today.`,
        `Your ${f1} and ${f2} carry quiet sincerity alongside real fatigue. Take unhurried pauses in ${roleMsg} today and let the Shepherd restore you.`,
        `With ${f2} and ${f1}, your expression tells of steady effort. Hand today’s heaviest weight over to God and breathe freely.`,
        `There is gentle warmth in your ${f1}, paired with a need for relief in your ${f2}. Welcome God’s quiet rest without guilt today.`,
        `Today your ${f1} and ${f2} invite a slower rhythm—remember God faithfully holds ${roleMsg} even while you rest.`,
        `Through ${f2} and ${f1}, your Heavenly Father sees every unseen effort and offers genuine comfort today.`,
        `Give yourself grace today: behind ${f1} and ${f2}, the Lord is quietly refilling your strength for what lies ahead.`,
      ],
      joy: [
        `Your ${f1} and ${f2} radiate genuine warmth today. May your bright energy bless everyone around you.`,
        `With ${f1} and ${f2}, your cheerful countenance shines brightly—carry that gratitude into ${roleMsg}.`,
        `There is a grateful glow in your ${f2} and ${f1} today. Let your smile lift someone’s ordinary afternoon.`,
        `Your scan reflects fresh gladness in ${f1} and ${f2}—savor the small blessings God placed along your path today.`,
        `Kind brightness shines through your ${f1} and ${f2}; bring that thankful spirit into every chat in ${roleMsg}.`,
        `With ${f2} and ${f1}, your cheerful poise naturally encourages others—thank God for this good day.`,
        `A grateful heart shows clearly in your ${f1} and ${f2}; multiply today’s joy with a sincere word of appreciation.`,
        `Your ${f1} and ${f2} reflect lively hope today—walk gladly celebrating the Lord’s steady goodness.`,
      ],
      courage: [
        `Your ${f1} and ${f2} reflect quiet determination today. Step forward boldly in ${roleMsg} knowing God walks with you.`,
        `There is real focus in your ${f2} and ${f1}. Trust the Lord to back every brave step you take today.`,
        `Your ${f1} and ${f2} show steady conviction for today’s challenges in ${roleMsg}—lean confidently on God’s help.`,
        `With ${f2} and ${f1}, today is a wonderful day to start a delayed task with a brief prayer for strength.`,
        `Your scan reveals calm courage in ${f1} and ${f2}; move ahead knowing the Lord is your dependable helper.`,
        `Behind ${f1} and ${f2} stands quiet grit—pair your effort with Christ’s strength today.`,
        `Clear resolve shines through your ${f2} and ${f1}; may God bless ${roleMsg} with calm victory today.`,
        `Stand tall today: your ${f1} and ${f2} reflect the steady confidence that comes from trusting God.`,
      ],
      wisdom: [
        `Your ${f1} and ${f2} reveal a thoughtful, discerning spirit today. Invite God into every choice before you.`,
        `With ${f2} and ${f1}, you are ready for clear judgment today—ask God freely for wisdom in ${roleMsg}.`,
        `Your scan reflects calm reflection in ${f1} and ${f2}; a brief pause in prayer before key choices will light the way.`,
        `There is quiet clarity in your ${f2} and ${f1}; trust Scripture to guide each step in ${roleMsg} today.`,
        `Your ${f1} and ${f2} show careful attention to what matters—let the Lord order your priorities calmly today.`,
        `With ${f1} and ${f2}, patient listening will be your greatest wisdom in today’s conversations.`,
        `Composed maturity shines through your ${f2} and ${f1}; ask the Father for simple insight and move unhurried.`,
        `Today your ${f1} and ${f2} reflect a clear mind ready to discern what is truly best in ${roleMsg}.`,
      ],
      love: [
        `Your ${f1} and ${f2} carry genuine kindness today. Your gentle words can bring real comfort in ${roleMsg}.`,
        `There is welcoming warmth in your ${f2} and ${f1}. Let Christ’s love flow naturally through you today.`,
        `Your scan radiates sincere empathy in ${f1} and ${f2}; one warm greeting from you could brighten someone’s whole day.`,
        `With ${f2} and ${f1}, your gentle presence puts others at ease throughout ${roleMsg}.`,
        `Tenderness and patience show through your ${f1} and ${f2}; plant small seeds of grace around you today.`,
        `Behind ${f1} and ${f2} beats a generous heart—receive God’s love deeply first so it overflows freely.`,
        `Warm approachability shines in your ${f2} and ${f1}; let your small actions mirror Jesus’ care today.`,
        `Walk freely in kindness today: your ${f1} and ${f2} reflect warmth that blesses family and neighbors alike.`,
      ],
      peace: [
        `Your ${f1} and ${f2} show a calm, grounded spirit today. Guard that peace as you walk through ${roleMsg}.`,
        `With ${f1} and ${f2}, God’s quiet shalom rests upon you today—move at an unhurried, trusting pace.`,
        `Your scan reflects harmony and poise in ${f2} and ${f1}; let that steadiness comfort others in ${roleMsg}.`,
        `There is settled calm in your ${f1} and ${f2} today—hand any rush to God in prayer and enjoy the day.`,
        `Your ${f1} and ${f2} mirror steady inner peace; stay anchored in God’s unchanging promises today.`,
        `With ${f2} and ${f1}, you carry a quiet trust that knows the Lord holds every detail safely.`,
        `Gentle balance shows through your ${f1} and ${f2}; thank God today for the quiet gift of Christ’s peace.`,
        `Today your ${f2} and ${f1} reflect a serene heart—bring God’s shalom into your home and work.`,
      ],
    };

    const wave3En = buildWave3FaceMoodTemplates('en', displayName, f1, f2, roleMsg);
    const moodKey = metrics.dominantMood || 'peace';
    const options = [
      ...(moodTail[moodKey] || moodTail.peace),
      ...(wave3En[moodKey] || wave3En.peace),
    ];
    return options[(seed >>> 2) % options.length];
  }

  // 한국어: 자연스럽고 다정한 현대어 이목구비 + 표정 + 직분 조합 (테마당 8종 × 6테마 = 48종!)
  const p = FACE_FEATURE_PHRASES_KO;
  const featurePool = [
    p.faceShape[f.faceShapeKey],
    p.eyeShape[f.eyeShapeKey],
    p.eyebrowShape[f.eyebrowShapeKey],
    p.noseShape[f.noseShapeKey],
    p.mouthShape[f.mouthShapeKey],
    p.balance[f.balanceKey],
  ];
  const f1 = featurePool[seed % featurePool.length];
  const f2 = featurePool[(seed + 2) % featurePool.length];

  const moodTailKo: Record<FaceMetrics['dominantMood'], string[]> = {
    rest: [
      `오늘 ${displayName}의 ${josa(f1, '과와')} ${f2} 속에 성실하게 애써온 피로가 살짝 비칩니다. ${josa(roleMsg, '을를')} 잘 감당하시느라 수고가 많으셨어요. 오늘은 무리하지 말고 주님 안에서 잠깐 숨을 고르며 편안히 쉬어가세요.`,
      `스캔된 ${displayName}의 ${f2}에서 요즘 마음과 몸이 조금 지쳐 있음이 느껴집니다. ${josa(f1, '이가')} 주는 편안함처럼, 오늘만큼은 무거운 짐을 주님께 내려놓고 넉넉한 위로를 누리시길 축복합니다.`,
      `${displayName}의 ${josa(f1, '과와')} ${f2}에 따뜻한 진심이 담겨 있지만, 잠시 쉼표가 필요한 날로 보입니다. ${roleMsg} 가운데서도 오늘은 주님이 주시는 깊은 안식으로 새 힘을 얻으세요.`,
      `오늘 ${displayName}의 ${josa(f2, '과와')} ${josa(f1, '은는')} 묵묵히 견뎌온 수고를 보여줍니다. 혼자 모든 짐을 지지 말고 선한 목자 되신 주님 품에 잠시 기대어 평안히 회복하시길 응원합니다.`,
      `${displayName}의 ${f1} 뒤에 숨겨진 작은 피로까지 하나님은 다 헤아리고 계십니다. ${josa(roleMsg, '을를')} 잠시 내려놓고 10분만 고요히 숨을 고를 때 주님의 새 힘이 스며듭니다.`,
      `스캔된 ${displayName}의 ${josa(f2, '과와')} ${f1}에서 성실히 달려온 흔적이 느껴집니다. 오늘은 완벽하려 애쓰기보다 주님의 은혜에 기대어 가볍게 걸어가 보세요.`,
      `${displayName}의 ${josa(f1, '은는')} 참 따뜻하지만 ${f2} 속에 휴식이 필요한 신호가 보입니다. 오늘 저녁에는 일찍 마음을 내려놓고 주님이 주시는 단잠을 누리시길 기도합니다.`,
      `오늘 ${displayName}의 ${f2}에서 깊은 수고와 진심이 전해집니다. "수고하고 무거운 짐 진 자들아 다 내게로 오라" 하신 예수님의 품에서 온전한 쉼을 얻으세요.`,
    ],
    joy: [
      `오늘 ${displayName}의 ${josa(f1, '과와')} ${f2}에서 기분 좋은 밝은 에너지가 환하게 전해집니다! ${roleMsg} 가운데 넘치는 감사와 미소가 주변 사람들까지 행복하게 만드는 복된 하루가 될 것입니다.`,
      `${displayName}의 ${josa(f2, '과와')} ${josa(f1, '이가')} 오늘 유난히 밝고 생기 있어 보입니다. 하나님이 주신 이 즐거운 마음을 소중히 간직하며, 만나는 이들에게 따뜻한 응원을 나눠 보세요.`,
      `스캔된 ${displayName}의 ${f1} 속에 감사와 웃음이 자연스럽게 묻어납니다. ${roleMsg}의 자리마다 주님이 부어주시는 기쁨이 향기처럼 퍼져나가는 복된 하루를 보내세요.`,
      `오늘 ${displayName}의 ${josa(f2, '과와')} ${f1}에서 긍정적이고 따뜻한 빛이 느껴집니다. 작은 일상 속 은혜를 발견하며 주변과 기쁨을 나누는 행복한 날이 되길 축복합니다.`,
      `${displayName}의 ${josa(f1, '과와')} ${f2}에 기분 좋은 설렘과 활력이 가득합니다. 오늘 먼저 건네는 반가운 인사 한마디가 주변의 무거운 분위기까지 환하게 바꿔줄 것입니다.`,
      `스캔된 ${displayName}의 ${f2}에서 감사가 넘치는 밝은 마음이 전해집니다. ${josa(roleMsg, '을를')} 기쁨으로 감당할 때 주님의 풍성한 복이 함께할 것입니다.`,
      `오늘 ${displayName}의 ${josa(f1, '과와')} 미소 속에 주님이 주신 즐거움이 반짝입니다. 사소한 일에도 "주님 감사합니다" 고백하며 행복한 하루를 채워 보세요.`,
      `${displayName}의 ${josa(f2, '과와')} ${josa(f1, '이가')} 참 환하고 기분 좋습니다. 여호와로 인하여 기뻐하는 마음이 오늘 하루의 가장 든든한 힘이 되어줄 것입니다.`,
    ],
    courage: [
      `오늘 ${displayName}의 ${josa(f1, '과와')} ${f2}에서 어떤 일도 해낼 수 있을 것 같은 단단한 의지가 느껴집니다. ${roleMsg} 앞에서 망설이지 말고, 함께하시는 하나님을 믿으며 힘차게 한 걸음 내딛어 보세요.`,
      `${displayName}의 ${f2} 속에 새로운 도전을 향한 맑은 결단이 보입니다. ${josa(f1, '이가')} 주는 든든함처럼, 오늘 마주하는 일들마다 주님이 지혜와 용기를 넉넉히 채워주실 것입니다.`,
      `스캔된 ${displayName}의 ${josa(f1, '과와')} ${f2}에서 흔들리지 않는 담대한 믿음의 빛이 느껴집니다. ${josa(roleMsg, '을를')} 기도로 힘차게 감당할 때 주님이 선한 승리를 허락하실 것입니다.`,
      `오늘 ${displayName}의 ${josa(f2, '과와')} ${josa(f1, '은는')} 끝까지 해내는 든든한 용기를 보여줍니다. 내 힘만이 아니라 능력 주시는 주님을 의지하며 당당하게 오늘을 열어 보세요.`,
      `${displayName}의 ${f1} 속에 두려움을 이겨내는 씩씩한 중심이 자리 잡고 있습니다. 미루어 두었던 일도 오늘 주님과 함께 첫 발을 떼면 시원하게 풀려갈 것입니다.`,
      `스캔된 ${displayName}의 ${josa(f2, '과와')} ${f1}에서 믿음직한 추진력이 돋보입니다. ${roleMsg} 가운데 주님이 앞서 행하시며 든든한 방패가 되어 주십니다.`,
      `오늘 ${displayName}의 ${f1}에서 담대하고 정직한 결단력이 느껴집니다. 사람들의 시선보다 하나님의 응원을 바라보며 힘차게 하루를 걸어가 보세요.`,
      `${displayName}의 ${josa(f2, '과와')} ${josa(f1, '이가')} 보여주는 단단함 위에 주님의 능력이 더해집니다. 오늘 맡겨진 모든 자리에서 넉넉히 이기는 복된 하루가 되길 응원합니다.`,
    ],
    wisdom: [
      `오늘 ${displayName}의 ${josa(f1, '과와')} ${f2}에서 깊이 생각하고 바르게 판단하려는 진중한 분위기가 느껴집니다. ${roleMsg}에서 고민되는 선택이 있다면 혼자 애쓰지 말고 주님께 지혜를 구해 보세요.`,
      `스캔된 ${displayName}의 ${josa(f2, '과와')} ${josa(f1, '은는')} 차분하고 맑은 집중력을 보여줍니다. 오늘 서두르지 않고 한 번 더 생각하며 주님께 여쭐 때 가장 좋은 길이 열릴 것입니다.`,
      `${displayName}의 ${josa(f1, '과와')} ${f2} 속에 사려 깊은 통찰이 담겨 있습니다. ${roleMsg} 가운데 중요한 결정을 앞두고 있다면, 짧은 기도로 주님의 선한 인도를 구해 보세요.`,
      `오늘 ${displayName}의 ${f2}에서 차분히 본질을 살피는 지혜로운 태도가 돋보입니다. 복잡한 일정도 주님이 주시는 맑은 분별력으로 깔끔하게 정리되는 하루가 될 것입니다.`,
      `${displayName}의 ${josa(f1, '과와')} ${f2}에 신중하고 정갈한 지혜의 빛이 비칩니다. 말하기 전에 한 번 더 경청할 때 주변의 깊은 신뢰를 얻는 날이 됩니다.`,
      `스캔된 ${displayName}의 ${f2}에서 맑고 객관적인 시선이 느껴집니다. ${josa(roleMsg, '을를')} 위해 후히 주시고 꾸짖지 않으시는 하나님께 지혜를 구해 보세요.`,
      `오늘 ${displayName}의 ${f1} 속에 바른 우선순위를 세우려는 진실한 마음이 담겨 있습니다. 꼭 중요한 한 가지부터 차분히 풀어갈 때 큰 보람이 찾아옵니다.`,
      `${displayName}의 ${josa(f2, '과와')} ${josa(f1, '은는')} 오늘의 선택을 잘 이끌어갈 차분한 분별력을 보여줍니다. 말씀의 빛이 오늘 내딛는 한 걸음을 환히 비추어 줄 것입니다.`,
    ],
    love: [
      `오늘 ${displayName}의 ${josa(f1, '과와')} ${f2}에서 사람을 편안하게 해주는 따뜻한 온기가 느껴집니다. ${roleMsg} 속에서 건네는 다정한 말 한마디가 누군가에게 큰 힘이 되는 하루가 될 것입니다.`,
      `${displayName}의 ${josa(f2, '과와')} ${josa(f1, '이가')} 참 부드럽고 친근합니다. 오늘 주변의 가족이나 이웃에게 먼저 웃으며 안부를 건넬 때, 주님의 사랑이 자연스럽게 흘러갈 것입니다.`,
      `스캔된 ${displayName}의 ${josa(f1, '과와')} ${f2}에 이웃을 품는 넉넉한 배려가 담겨 있습니다. ${josa(roleMsg, '을를')} 통해 주님의 따뜻한 사랑을 흘려보내는 복된 통로가 되시길 축복합니다.`,
      `오늘 ${displayName}의 ${josa(f2, '과와')} ${f1}에서 보는 이의 마음을 녹이는 선한 온유함이 전해집니다. 먼저 건네는 작은 친절 하나가 주변을 환하게 밝히는 하루를 만들어 보세요.`,
      `${displayName}의 ${f1} 속에 상대의 마음을 먼저 헤아리는 다정한 품이 보입니다. 오늘 가정과 일터에서 따뜻한 격려로 서로를 세워주는 기쁨을 누려 보세요.`,
      `스캔된 ${displayName}의 ${josa(f2, '과와')} ${f1}에서 진심 어린 애정과 부드러움이 묻어납니다. 주님이 먼저 나를 사랑하신 그 넉넉함으로 오늘 이웃을 축복해 보세요.`,
      `오늘 ${displayName}의 ${f1}에서 포근한 위로의 온기가 느껴집니다. 서운한 일이 있더라도 한 번 더 웃어 넘기는 넓은 사랑이 평화를 불러올 것입니다.`,
      `${displayName}의 ${josa(f2, '과와')} ${josa(f1, '이가')} 전하는 따뜻한 인상이 참 아름답습니다. 말과 행동에 그리스도의 사랑을 담아 복된 만남을 이어가시길 기도합니다.`,
    ],
    peace: [
      `오늘 ${displayName}의 ${josa(f1, '과와')} ${f2}에서 흔들리지 않는 차분하고 안정된 평안이 느껴집니다. ${roleMsg} 가운데 바쁜 일이 생기더라도 이 고요한 중심을 잃지 않고 평온하게 하루를 보내세요.`,
      `스캔된 ${displayName}의 ${josa(f2, '과와')} ${josa(f1, '은는')} 편안하고 조화로운 상태를 보여줍니다. 오늘 마음에 잔잔히 흐르는 하나님의 평강을 누리면서 감사함으로 하루를 채워 보세요.`,
      `${displayName}의 ${josa(f1, '과와')} ${f2}에 세상이 흔들 수 없는 고요한 평온이 머물러 있습니다. ${roleMsg}의 모든 순간마다 주님의 샬롬이 당신과 가정에 가득하길 기도합니다.`,
      `오늘 ${displayName}의 ${f2}에서 여유롭고 안정된 믿음의 결이 느껴집니다. 조급함을 내려놓고 주님과 나란히 걷는 평화로운 하루를 감사히 누리시길 축복합니다.`,
      `${displayName}의 ${josa(f1, '과와')} ${f2} 속에 잔잔한 호수 같은 깊은 안심이 담겨 있습니다. 주변이 분주할수록 당신의 차분한 태도가 모두에게 큰 위로가 됩니다.`,
      `스캔된 ${displayName}의 ${f2}에서 염려를 내려놓은 평화로운 여유가 보입니다. ${josa(roleMsg, '을를')} 주님 손에 맡기며 한 걸음씩 평온하게 걸어가 보세요.`,
      `오늘 ${displayName}의 ${f1}에서 하나님을 신뢰하는 단단한 평강이 전해집니다. 감사의 기도로 하루를 감쌀 때 더 깊은 안심이 찾아올 것입니다.`,
      `${displayName}의 ${josa(f2, '과와')} ${josa(f1, '은는')} 오늘 하루를 넉넉히 지켜줄 평안의 중심을 보여줍니다. 아침부터 저녁까지 주님의 평강이 함께하시길 축복합니다.`,
    ],
  };

  const wave3Ko = buildWave3FaceMoodTemplates('ko', displayName, f1, f2, roleMsg);
  const moodKeyKo = metrics.dominantMood || 'peace';
  const optionsKo = [
    ...(moodTailKo[moodKeyKo] || moodTailKo.peace),
    ...(wave3Ko[moodKeyKo] || wave3Ko.peace),
  ];
  return optionsKo[(seed >>> 2) % optionsKo.length];
}

// =========================================================================
// 4. 대규모 묵상 질문 풀 (Wave 3 2배 확장: 600개 중 매일 중복 없이 3개 조합)
// =========================================================================
export function pickDailyQuestions(
  mood: FaceMetrics['dominantMood'],
  seed: number,
  lang: Language
): string[] {
  const pool =
    lang === 'fr'
      ? QUESTIONS_FR[mood]
      : lang === 'ru'
      ? QUESTIONS_RU[mood]
      : lang === 'es'
      ? [...QUESTIONS_ES[mood], ...WAVE2_QUESTIONS_ES[mood], ...WAVE3_QUESTIONS_ES[mood]]
      : lang === 'en'
      ? [...QUESTIONS_EN[mood], ...WAVE2_QUESTIONS_EN[mood], ...WAVE3_QUESTIONS_EN[mood]]
      : [...QUESTIONS_KO[mood], ...WAVE2_QUESTIONS_KO[mood], ...WAVE3_QUESTIONS_KO[mood]];
  const result: string[] = [];
  const used = new Set<number>();
  const stride = (seed % 7) + 3; // 3~9 사이의 서로소 간격으로 매일 다른 조합
  let cursor = seed % pool.length;
  while (result.length < 3 && used.size < pool.length) {
    const idx = cursor % pool.length;
    if (!used.has(idx)) {
      used.add(idx);
      result.push(pool[idx]);
    }
    cursor += stride;
  }
  return result;
}

// =========================================================================
// 5. 대규모 실천 과제 풀 (Wave 3 확장: 핵심 미션 360개 + 일상 과제 450개 중 3개 조합)
// =========================================================================
export function pickDailyActions(
  mood: FaceMetrics['dominantMood'],
  seed: number,
  lang: Language
): { coreMission: string; items: DailyActionItem[] } {
  const missions =
    lang === 'fr'
      ? CORE_MISSIONS_FR[mood]
      : lang === 'ru'
      ? CORE_MISSIONS_RU[mood]
      : lang === 'es'
      ? [...CORE_MISSIONS_ES[mood], ...WAVE2_CORE_MISSIONS_ES[mood], ...WAVE3_CORE_MISSIONS_ES[mood]]
      : lang === 'en'
      ? [...CORE_MISSIONS_EN[mood], ...WAVE2_CORE_MISSIONS_EN[mood], ...WAVE3_CORE_MISSIONS_EN[mood]]
      : [...CORE_MISSIONS_KO[mood], ...WAVE2_CORE_MISSIONS_KO[mood], ...WAVE3_CORE_MISSIONS_KO[mood]];
  const coreMission = missions[(seed >>> 1) % missions.length];

  const pool =
    lang === 'fr'
      ? ACTION_POOL_FR
      : lang === 'ru'
      ? ACTION_POOL_RU
      : lang === 'es'
      ? [...ACTION_POOL_ES, ...WAVE2_ACTION_POOL_ES, ...WAVE3_ACTION_POOL_ES]
      : lang === 'en'
      ? [...ACTION_POOL_EN, ...WAVE2_ACTION_POOL_EN, ...WAVE3_ACTION_POOL_EN]
      : [...ACTION_POOL_KO, ...WAVE2_ACTION_POOL_KO, ...WAVE3_ACTION_POOL_KO];
  const chosen: DailyActionItem[] = [];
  const usedIdx = new Set<number>();
  const stride = ((seed >>> 3) % 11) + 7; // 7~17 간격으로 매일 새로운 3가지 조합
  let cursor = seed % pool.length;
  while (chosen.length < 3 && usedIdx.size < pool.length) {
    const idx = cursor % pool.length;
    if (!usedIdx.has(idx)) {
      usedIdx.add(idx);
      chosen.push(pool[idx]);
    }
    cursor += stride;
  }
  return { coreMission, items: chosen };
}

// =========================================================================
// 6. 조합형 1분 기도문 빌더 (5배 확장: 제목 60 × 도입 15 × 본문 60 × 맺음 10 = 수만 가지)
// =========================================================================
export function buildPersonalizedPrayer(
  displayName: string,
  user: UserProfile,
  lifeStage: LifeStageInfo,
  mood: FaceMetrics['dominantMood'],
  verseKeyword: string,
  seed: number,
  lang: Language
): { title: string; body: string } {
  const gender: Gender = user.gender || 'male';
  const title: ChristianTitle = user.title || '성도';

  if (lang === 'fr') {
    const titles = PRAYER_TITLES_FR[mood] || PRAYER_TITLES_FR.peace;
    const openings = PRAYER_OPENINGS_FR(displayName, lifeStage.stage, lifeStage.age);
    const rolePrayers = `Bénis ${ROLE_CONTEXT_FR[title][gender]} aujourd’hui, et éclaire chaque échange et chaque responsabilité.`;
    const middles = PRAYER_MIDDLES_FR[mood] || PRAYER_MIDDLES_FR.peace;
    const closings = PRAYER_CLOSINGS_FR(verseKeyword);

    return {
      title: titles[seed % titles.length],
      body: `${openings[(seed >>> 1) % openings.length]} ${rolePrayers} ${
        middles[(seed >>> 3) % middles.length]
      } ${closings[(seed >>> 5) % closings.length]}`,
    };
  }

  if (lang === 'ru') {
    const titles = PRAYER_TITLES_RU[mood] || PRAYER_TITLES_RU.peace;
    const openings = PRAYER_OPENINGS_RU(displayName, lifeStage.stage, lifeStage.age);
    const rolePrayers = `Благослови сегодня ${ROLE_CONTEXT_RU[title][gender]} и направь каждый разговор и дело.`;
    const middles = PRAYER_MIDDLES_RU[mood] || PRAYER_MIDDLES_RU.peace;
    const closings = PRAYER_CLOSINGS_RU(verseKeyword);

    return {
      title: titles[seed % titles.length],
      body: `${openings[(seed >>> 1) % openings.length]} ${rolePrayers} ${
        middles[(seed >>> 3) % middles.length]
      } ${closings[(seed >>> 5) % closings.length]}`,
    };
  }

  if (lang === 'es') {
    const titles = PRAYER_TITLES_ES[mood] || PRAYER_TITLES_ES.peace;
    const openings = PRAYER_OPENINGS_ES(displayName, lifeStage.stage, lifeStage.age);
    const rolePrayers = `Bendice ${ROLE_CONTEXT_ES[title][gender]} hoy, y guía cada conversación y responsabilidad.`;
    const middles = PRAYER_MIDDLES_ES[mood] || PRAYER_MIDDLES_ES.peace;
    const closings = PRAYER_CLOSINGS_ES(verseKeyword);

    return {
      title: titles[seed % titles.length],
      body: `${openings[(seed >>> 1) % openings.length]} ${rolePrayers} ${
        middles[(seed >>> 3) % middles.length]
      } ${closings[(seed >>> 5) % closings.length]}`,
    };
  }

  if (lang === 'en') {
    const titles = PRAYER_TITLES_EN[mood] || PRAYER_TITLES_EN.peace;
    const openings = PRAYER_OPENINGS_EN(displayName, lifeStage.stage, lifeStage.age);
    const rolePrayers = `Bless ${ROLE_CONTEXT_EN[title][gender]} today, and guide every conversation and responsibility.`;
    const middles = PRAYER_MIDDLES_EN[mood] || PRAYER_MIDDLES_EN.peace;
    const closings = PRAYER_CLOSINGS_EN(verseKeyword);

    return {
      title: titles[seed % titles.length],
      body: `${openings[(seed >>> 1) % openings.length]} ${rolePrayers} ${
        middles[(seed >>> 3) % middles.length]
      } ${closings[(seed >>> 5) % closings.length]}`,
    };
  }

  const titlesKo = PRAYER_TITLES_KO[mood] || PRAYER_TITLES_KO.peace;
  const openingsKo = PRAYER_OPENINGS_KO(displayName, lifeStage.stage, lifeStage.age);
  const rolePrayersKo = `특별히 ${ROLE_CONTEXT_KO[title][gender]} 위에 주님의 은혜를 더해 주시고, 오늘 만나는 모든 사람들과 일들 가운데 함께해 주세요.`;
  const middlesKo = PRAYER_MIDDLES_KO[mood] || PRAYER_MIDDLES_KO.peace;
  const closingsKo = PRAYER_CLOSINGS_KO(verseKeyword);

  return {
    title: titlesKo[seed % titlesKo.length],
    body: `${openingsKo[(seed >>> 1) % openingsKo.length]} ${rolePrayersKo} ${
      middlesKo[(seed >>> 3) % middlesKo.length]
    } ${closingsKo[(seed >>> 5) % closingsKo.length]}`,
  };
}

// =========================================================================
// 7. 추천 찬양 (360곡), 영적 습관 (360개), 추천 성경 읽기 (420개) 풀 (Wave 3 3배 확장)
// =========================================================================
export function pickDailyExtras(seed: number, lang: Language): {
  praise: RecommendedPraise;
  habit: string;
  reading: string;
} {
  const praises =
    lang === 'fr'
      ? PRAISE_POOL_FR
      : lang === 'ru'
      ? PRAISE_POOL_RU
      : lang === 'es'
      ? [...PRAISE_POOL_ES, ...WAVE2_PRAISE_ES, ...WAVE3_PRAISE_ES]
      : lang === 'en'
      ? [...PRAISE_POOL_EN, ...WAVE2_PRAISE_EN, ...WAVE3_PRAISE_EN]
      : [...PRAISE_POOL_KO, ...WAVE2_PRAISE_KO, ...WAVE3_PRAISE_KO];
  const habits =
    lang === 'fr'
      ? HABIT_POOL_FR
      : lang === 'ru'
      ? HABIT_POOL_RU
      : lang === 'es'
      ? [...HABIT_POOL_ES, ...WAVE2_HABIT_ES, ...WAVE3_HABIT_ES]
      : lang === 'en'
      ? [...HABIT_POOL_EN, ...WAVE2_HABIT_EN, ...WAVE3_HABIT_EN]
      : [...HABIT_POOL_KO, ...WAVE2_HABIT_KO, ...WAVE3_HABIT_KO];
  const readings =
    lang === 'fr'
      ? READING_POOL_FR
      : lang === 'ru'
      ? READING_POOL_RU
      : lang === 'es'
      ? [...READING_POOL_ES, ...WAVE2_READING_ES, ...WAVE3_READING_ES]
      : lang === 'en'
      ? [...READING_POOL_EN, ...WAVE2_READING_EN, ...WAVE3_READING_EN]
      : [...READING_POOL_KO, ...WAVE2_READING_KO, ...WAVE3_READING_KO];
  return {
    praise: praises[seed % praises.length],
    habit: habits[(seed >>> 2) % habits.length],
    reading: readings[(seed >>> 4) % readings.length],
  };
}

export function getTodayLocalKey(): string {
  return getLocalDateKey();
}
