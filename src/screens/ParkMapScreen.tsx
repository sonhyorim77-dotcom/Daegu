import { useEffect, useState } from 'react';
import {
  COURSE_MAP,
  DAEGU_EMBLEM_URL,
  PARK_MAP_ILLUSTRATION_URL,
  ZONES,
} from '../data/parkData';
import type { CompanionId, DurationId, FilterCategory, ScreenRoute, ZoneKey } from '../types/park';
import { MaterialIcon } from '../components/MaterialIcon';
import { ParkImage } from '../components/ParkImage';

interface ParkMapScreenProps {
  companion: CompanionId;
  duration: DurationId;
  activeZone: ZoneKey;
  isGuiding: boolean;
  onSelectZone: (zone: ZoneKey) => void;
  onToggleGuide: (nextState: boolean, zone: ZoneKey) => void;
  onNavigate: (screen: ScreenRoute) => void;
}

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'zoo', label: '동물원' },
  { id: 'rest', label: '휴식·놀이' },
  { id: 'pet', label: '반려동물' },
];

export function ParkMapScreen({
  companion,
  duration,
  activeZone,
  isGuiding,
  onSelectZone,
  onToggleGuide,
  onNavigate,
}: ParkMapScreenProps) {
  const [filter, setFilter] = useState<FilterCategory>('all');

  const durationGroup = COURSE_MAP[duration] || COURSE_MAP['1h'];
  const activeCourse = durationGroup[companion] || durationGroup.family;
  const routeOrder = activeCourse.order;

  const zoneData = ZONES[activeZone] || ZONES.green;

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleNextStop = () => {
    const currentIndex = routeOrder.indexOf(activeZone);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % routeOrder.length;
    onSelectZone(routeOrder[nextIndex]);
  };

  const isDimmed = (cat: string) => filter !== 'all' && cat !== filter;

  const getPinClasses = (zoneKey: ZoneKey, cat: string, basePos: string, align = 'text-center') => {
    const selected = activeZone === zoneKey;
    const dim = isDimmed(cat) ? 'opacity-40' : 'opacity-100';
    const boxStyle = selected
      ? 'bg-light-primary-container border-2 border-light-primary'
      : 'bg-light-surface-container-low border border-light-outline-variant';
    return `absolute ${basePos} px-gutter-sm py-gutter-xs rounded-md shadow-sm ${align} transition-all duration-state-change ease-state-change hover:scale-105 cursor-pointer ${boxStyle} ${dim}`;
  };

  return (
    <div className="min-h-screen sm:min-h-[844px] w-full flex flex-col bg-light-surface">
      {/* Top Compact App Header + Category Filter Chips */}
      <header className="sticky top-0 z-30 w-full px-gutter-md pt-gutter-md pb-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => onNavigate('splash')}
            className="flex items-center gap-gutter-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            <ParkImage
              src={DAEGU_EMBLEM_URL}
              alt="대구대공원 로고"
              fallbackType="emblem"
              className="w-8 h-8 object-contain block shrink-0"
            />
            <h1 className="font-title text-title-md text-light-primary whitespace-nowrap">
              대구대공원 안내
            </h1>
          </button>

          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('rules')}
              aria-label="운영 시간 및 관람 예절"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container text-light-on-surface-variant hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <MaterialIcon name="info" className="text-body-md" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('companion')}
              className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
            >
              <MaterialIcon name="tune" className="text-body-md" />
              <span>코스 변경</span>
            </button>
          </div>
        </div>

        {/* Filter Chips */}
        <nav className="flex items-center gap-gutter-sm" aria-label="구역 필터">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={
                  active
                    ? 'px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap'
                    : 'px-gutter-md py-gutter-xs rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer whitespace-nowrap'
                }
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Interactive Illustrated Park Map */}
      <section
        className="relative w-full h-[460px] overflow-hidden bg-park-green-soft shrink-0"
        aria-label="대구대공원 실시간 안내 지도"
      >
        <ParkImage
          src={PARK_MAP_ILLUSTRATION_URL}
          alt="대구대공원 일러스트 안내 지도"
          fallbackType="map"
          className="w-full h-full object-cover block"
        />

        <svg
          viewBox="0 0 390 460"
          className="absolute inset-0 w-full h-full pointer-events-none"
          role="img"
          aria-label="대구대공원 전체 구역 및 산책 경로 지도"
        >
          <path
            d={activeCourse.path}
            fill="none"
            stroke="#ED8739"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="0 11"
          />
        </svg>

        {/* Interactive Zone Pins */}
        <button
          type="button"
          onClick={() => onSelectZone('red')}
          className={getPinClasses('red', 'zoo', 'top-gutter-md left-gutter-md')}
        >
          <span className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-red-600" />
            <span
              className={`font-title text-body-sm font-bold ${
                activeZone === 'red' ? 'text-light-on-primary-container' : 'text-light-on-surface'
              }`}
            >
              레드밸리
            </span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant">
            맹수류
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectZone('blue')}
          className={getPinClasses('blue', 'zoo', 'top-gutter-sm left-36')}
        >
          <span className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span
              className={`font-title text-body-sm font-bold ${
                activeZone === 'blue' ? 'text-light-on-primary-container' : 'text-light-on-surface'
              }`}
            >
              블루밸리
            </span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant">
            조류·습지
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectZone('green')}
          className={getPinClasses('green', 'zoo', 'top-20 right-gutter-md')}
        >
          <span className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-park-green" />
            <span
              className={`font-title text-body-sm font-bold ${
                activeZone === 'green' ? 'text-light-on-primary-container' : 'text-light-on-surface'
              }`}
            >
              그린밸리
            </span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant">
            초식동물
          </span>
        </button>

        <div className="absolute top-44 left-40 pointer-events-none">
          <span className="font-title text-body-sm font-bold text-light-on-primary-container">
            중앙 호수
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectZone('kingdom')}
          className={getPinClasses('kingdom', 'rest', 'top-44 left-gutter-sm', 'text-left')}
        >
          <span className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span
              className={`font-title text-body-sm font-bold ${
                activeZone === 'kingdom'
                  ? 'text-light-on-primary-container'
                  : 'text-light-on-surface'
              }`}
            >
              동물의 왕국
            </span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant pl-gutter-sm">
            어린이 놀이터
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectZone('hurest')}
          className={getPinClasses('hurest', 'rest', 'top-48 right-gutter-sm')}
        >
          <span className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-park-green" />
            <span
              className={`font-title text-body-sm font-bold ${
                activeZone === 'hurest'
                  ? 'text-light-on-primary-container'
                  : 'text-light-on-surface'
              }`}
            >
              휴레스트존
            </span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant">
            숲속 휴식
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectZone('pet')}
          className={getPinClasses('pet', 'pet', 'top-72 left-gutter-sm', 'text-left')}
        >
          <span className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span
              className={`font-title text-body-sm font-bold ${
                activeZone === 'pet' ? 'text-light-on-primary-container' : 'text-light-on-surface'
              }`}
            >
              반려동물 테마파크
            </span>
          </span>
          <span className="block font-label text-label-sm text-light-on-surface-variant pl-gutter-sm">
            반려동물 전용
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectZone('welcome')}
          className={`absolute top-80 left-36 px-gutter-md py-gutter-xs rounded-full bg-accent text-on-accent shadow-sm transition-all duration-state-change ease-state-change hover:scale-105 cursor-pointer ${
            activeZone === 'welcome' ? 'ring-2 ring-light-primary ring-offset-1' : ''
          } ${isDimmed('rest') ? 'opacity-40' : 'opacity-100'}`}
        >
          <span className="font-title text-body-sm font-bold whitespace-nowrap">웰컴센터</span>
        </button>

        <div className="absolute top-96 left-44 w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border-2 border-accent flex items-center justify-center shadow-sm pointer-events-none">
          <span className="font-title text-body-sm font-bold">입구</span>
        </div>

        {/* Current Location Pill */}
        <div className="absolute bottom-gutter-sm left-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-xs">
          <span className="w-2 h-2 rounded-full bg-light-primary" />
          <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
            현재 위치 · 웰컴센터 부근
          </span>
        </div>

        {/* Stamp Tour Shortcut Pill */}
        <button
          type="button"
          onClick={() => onNavigate('stamp-tour')}
          className="absolute bottom-gutter-sm right-gutter-md px-gutter-sm py-gutter-xs rounded-full bg-accent text-on-accent shadow-sm flex items-center gap-gutter-xs transition-transform duration-state-change ease-state-change hover:scale-105 cursor-pointer whitespace-nowrap"
        >
          <MaterialIcon name="qr_code_2" className="text-body-md" />
          <span className="font-label text-label-sm">스탬프 투어</span>
        </button>
      </section>

      {/* Bottom Active Zone Sheet */}
      <section className="w-full px-page-margin py-gutter-md flex-1 flex flex-col justify-between gap-gutter-md bg-light-surface-container-low rounded-t-lg border-t border-light-outline-variant">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span
              className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${zoneData.badgeBgClass}`}
            >
              {zoneData.badge}
            </span>
            <button
              type="button"
              onClick={() => onNavigate(zoneData.targetScreen)}
              className="font-label text-label-sm text-light-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              상세 정보 보기 →
            </button>
          </div>
          <h2 className="font-headline text-headline-md text-light-primary">{zoneData.title}</h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {zoneData.desc}
          </p>
        </div>

        <div className="w-full flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleNextStop}
            className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-md rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg border border-light-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container cursor-pointer whitespace-nowrap"
          >
            <span>다음 구역</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleGuide(!isGuiding, activeZone)}
            className={`flex-[1.4] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full font-label text-label-lg shadow-sm transition-all duration-state-change ease-state-change hover:opacity-95 active:scale-95 cursor-pointer whitespace-nowrap ${
              isGuiding
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-accent text-on-accent'
            }`}
          >
            <MaterialIcon name={isGuiding ? 'volume_up' : 'navigation'} className="text-title-md" />
            <span>{isGuiding ? '음성 안내 중' : '길 안내 시작'}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
