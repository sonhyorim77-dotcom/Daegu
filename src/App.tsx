import { useCallback, useEffect, useState } from 'react';
import {
  COURSE_MAP,
  DEFAULT_STAMPS,
  DETAIL_SCREEN_TO_ZONE,
  ZONES,
} from './data/parkData';
import type {
  CompanionId,
  DetailZoneKey,
  DurationId,
  ScreenRoute,
  StampId,
  ZoneKey,
} from './types/park';
import { SplashScreen } from './screens/SplashScreen';
import { CompanionScreen } from './screens/CompanionScreen';
import { DurationScreen } from './screens/DurationScreen';
import { RecommendedCourseScreen } from './screens/RecommendedCourseScreen';
import { ParkMapScreen } from './screens/ParkMapScreen';
import { ParkRulesScreen } from './screens/ParkRulesScreen';
import { StampTourScreen } from './screens/StampTourScreen';
import { ZoneDetailScreen } from './screens/ZoneDetailScreen';

const VALID_SCREENS = new Set<ScreenRoute>([
  'splash',
  'companion',
  'duration',
  'recommended',
  'map',
  'rules',
  'stamp-tour',
  'zone-green',
  'zone-red',
  'zone-blue',
  'zone-hurest',
  'zone-kingdom',
  'zone-pet',
]);

function readScreenFromHash(): ScreenRoute {
  if (typeof window === 'undefined') return 'splash';
  const raw = window.location.hash.replace(/^#\/?/, '') as ScreenRoute;
  return VALID_SCREENS.has(raw) ? raw : 'splash';
}

function readStoredCompanion(): CompanionId {
  try {
    const val = localStorage.getItem('dgp_companion');
    if (val === 'family' || val === 'friends' || val === 'pet' || val === 'alone') {
      return val;
    }
  } catch {
    // ignore storage failures
  }
  return 'family';
}

function readStoredDuration(): DurationId {
  try {
    const val = localStorage.getItem('dgp_duration');
    if (val === '30m' || val === '1h' || val === '2h') {
      return val;
    }
  } catch {
    // ignore storage failures
  }
  return '1h';
}

function readStoredStamps(): Record<StampId, boolean> {
  try {
    const raw = localStorage.getItem('dgp_stamps');
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Record<StampId, boolean>>;
      return {
        welcome: typeof parsed.welcome === 'boolean' ? parsed.welcome : DEFAULT_STAMPS.welcome,
        green: typeof parsed.green === 'boolean' ? parsed.green : DEFAULT_STAMPS.green,
        blue: typeof parsed.blue === 'boolean' ? parsed.blue : DEFAULT_STAMPS.blue,
        red: typeof parsed.red === 'boolean' ? parsed.red : DEFAULT_STAMPS.red,
      };
    }
  } catch {
    // ignore storage failures
  }
  return { ...DEFAULT_STAMPS };
}

export default function App() {
  const [screen, setScreen] = useState<ScreenRoute>(() => readScreenFromHash());
  const [companion, setCompanion] = useState<CompanionId>(() => readStoredCompanion());
  const [duration, setDuration] = useState<DurationId>(() => readStoredDuration());
  const [stamps, setStamps] = useState<Record<StampId, boolean>>(() => readStoredStamps());
  const [activeZone, setActiveZone] = useState<ZoneKey>(() => {
    const c = readStoredCompanion();
    const d = readStoredDuration();
    return (COURSE_MAP[d]?.[c] ?? COURSE_MAP['1h'].family).order[0];
  });
  const [isGuiding, setIsGuiding] = useState(false);

  const navigate = useCallback((nextScreen: ScreenRoute) => {
    setScreen(nextScreen);
    if (typeof window !== 'undefined') {
      window.location.hash = nextScreen === 'splash' ? '' : `#/${nextScreen}`;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setScreen(readScreenFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectCompanion = (id: CompanionId) => {
    setCompanion(id);
    try {
      localStorage.setItem('dgp_companion', id);
    } catch {
      // ignore storage failures
    }
    const nextCourse = COURSE_MAP[duration]?.[id] ?? COURSE_MAP['1h'].family;
    setActiveZone(nextCourse.order[0]);
  };

  const handleSelectDuration = (id: DurationId) => {
    setDuration(id);
    try {
      localStorage.setItem('dgp_duration', id);
    } catch {
      // ignore storage failures
    }
    const nextCourse = COURSE_MAP[id]?.[companion] ?? COURSE_MAP['1h'].family;
    setActiveZone(nextCourse.order[0]);
  };

  const speakGuidance = (zone: ZoneKey) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const zoneInfo = ZONES[zone];
    if (!zoneInfo) return;
    const utterance = new SpeechSynthesisUtterance(
      `${zoneInfo.title} 방향으로 길 안내를 시작합니다. ${zoneInfo.desc}`
    );
    utterance.lang = 'ko-KR';
    utterance.rate = 1;
    utterance.onend = () => setIsGuiding(false);
    utterance.onerror = () => setIsGuiding(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleGuide = (nextState: boolean, zone: ZoneKey) => {
    setIsGuiding(nextState);
    if (nextState) {
      speakGuidance(zone);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleSelectZone = (zone: ZoneKey) => {
    setActiveZone(zone);
    if (isGuiding) {
      speakGuidance(zone);
    }
  };

  const handleGuideToZone = (zoneKey: DetailZoneKey) => {
    setActiveZone(zoneKey);
    setIsGuiding(true);
    speakGuidance(zoneKey);
    navigate('map');
  };

  const handleCollectStamp = (id: StampId) => {
    setStamps((prev) => {
      if (prev[id]) return prev;
      const next = { ...prev, [id]: true };
      try {
        localStorage.setItem('dgp_stamps', JSON.stringify(next));
      } catch {
        // ignore storage failures
      }
      return next;
    });
  };

  const handleResetStamps = () => {
    const reset = { ...DEFAULT_STAMPS };
    setStamps(reset);
    try {
      localStorage.setItem('dgp_stamps', JSON.stringify(reset));
    } catch {
      // ignore storage failures
    }
  };

  const detailZoneKey = DETAIL_SCREEN_TO_ZONE[screen];

  return (
    <div className="min-h-screen w-full bg-light-surface sm:bg-light-surface-container flex justify-center items-start sm:py-6">
      <main className="min-h-screen sm:min-h-[844px] w-full max-w-[390px] bg-light-surface text-light-on-surface sm:rounded-[28px] sm:border sm:border-light-outline-variant sm:shadow-[0_12px_36px_rgba(25,28,32,0.08)] overflow-x-hidden">
        {screen === 'splash' && <SplashScreen onStart={() => navigate('companion')} />}

        {screen === 'companion' && (
          <CompanionScreen
            selectedCompanion={companion}
            onSelectCompanion={handleSelectCompanion}
            onNext={() => navigate('duration')}
            onSkip={() => navigate('recommended')}
            onHome={() => navigate('splash')}
          />
        )}

        {screen === 'duration' && (
          <DurationScreen
            selectedDuration={duration}
            onSelectDuration={handleSelectDuration}
            onBack={() => navigate('companion')}
            onNext={() => navigate('recommended')}
            onSkip={() => navigate('recommended')}
            onHome={() => navigate('splash')}
          />
        )}

        {screen === 'recommended' && (
          <RecommendedCourseScreen
            companion={companion}
            duration={duration}
            onStartTour={() => navigate('map')}
            onSkip={() => navigate('map')}
            onHome={() => navigate('splash')}
            onEditPreferences={() => navigate('companion')}
          />
        )}

        {screen === 'map' && (
          <ParkMapScreen
            companion={companion}
            duration={duration}
            activeZone={activeZone}
            isGuiding={isGuiding}
            onSelectZone={handleSelectZone}
            onToggleGuide={handleToggleGuide}
            onNavigate={navigate}
          />
        )}

        {screen === 'rules' && <ParkRulesScreen onClose={() => navigate('map')} />}

        {screen === 'stamp-tour' && (
          <StampTourScreen
            stamps={stamps}
            onCollectStamp={handleCollectStamp}
            onResetStamps={handleResetStamps}
            onBackToMap={() => navigate('map')}
          />
        )}

        {detailZoneKey && (
          <ZoneDetailScreen
            zoneKey={detailZoneKey}
            onBackToMap={() => navigate('map')}
            onGuideToZone={handleGuideToZone}
          />
        )}
      </main>
    </div>
  );
}
