import {
  COURSE_MAP,
  DAEGU_EMBLEM_URL,
  DURATION_BADGE_LABELS,
  PARK_MAP_ILLUSTRATION_URL,
} from '../data/parkData';
import type { CompanionId, DurationId } from '../types/park';
import { MaterialIcon } from '../components/MaterialIcon';
import { ParkImage } from '../components/ParkImage';

interface RecommendedCourseScreenProps {
  companion: CompanionId;
  duration: DurationId;
  onStartTour: () => void;
  onSkip: () => void;
  onHome: () => void;
  onEditPreferences: () => void;
}

export function RecommendedCourseScreen({
  companion,
  duration,
  onStartTour,
  onSkip,
  onHome,
  onEditPreferences,
}: RecommendedCourseScreenProps) {
  const durationGroup = COURSE_MAP[duration] || COURSE_MAP['1h'];
  const selectedCourse = durationGroup[companion] || durationGroup.family;
  const titleLines = selectedCourse.title.split('\n');

  return (
    <div className="min-h-screen sm:min-h-[844px] w-full flex flex-col justify-between bg-light-surface">
      {/* Sticky Top Brand Bar */}
      <header className="sticky top-0 z-30 w-full px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={onHome}
          className="flex items-center gap-gutter-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          <ParkImage
            src={DAEGU_EMBLEM_URL}
            alt="대구대공원 로고"
            fallbackType="emblem"
            className="w-7 h-7 object-contain block shrink-0"
          />
          <span className="font-title text-title-md text-light-primary whitespace-nowrap">
            대구대공원
          </span>
        </button>
        <button
          type="button"
          onClick={onEditPreferences}
          className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap"
        >
          추천 코스
        </button>
      </header>

      {/* Top Illustrated Park Map */}
      <section
        className="relative w-full h-[460px] overflow-hidden bg-park-green-soft shrink-0"
        aria-label="대구대공원 일러스트 안내 지도"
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
          aria-label="추천 산책 코스 경로"
        >
          <path
            d={selectedCourse.path}
            fill="none"
            stroke="#ED8739"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="0 11"
          />
        </svg>

        {/* Top-right Skip Pill */}
        <button
          type="button"
          onClick={onSkip}
          className="absolute top-gutter-md right-gutter-md z-10 inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm shadow-sm border border-light-outline-variant hover:bg-light-surface-container cursor-pointer whitespace-nowrap"
        >
          <span>건너뛰기</span>
        </button>

        {/* Map Area Labels (all 9 required areas) */}
        <div className="absolute top-gutter-md left-gutter-md px-gutter-sm py-gutter-xs rounded-md bg-light-surface-container-low shadow-sm border border-light-outline-variant text-center">
          <div className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-red-600" />
            <span className="font-title text-body-sm font-bold text-light-on-surface">레드밸리</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant">맹수류</span>
        </div>

        <div className="absolute top-gutter-sm left-36 px-gutter-sm py-gutter-xs rounded-md bg-light-surface-container-low shadow-sm border border-light-outline-variant text-center">
          <div className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span className="font-title text-body-sm font-bold text-light-on-surface">블루밸리</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant">조류·습지</span>
        </div>

        <div className="absolute top-20 right-gutter-md px-gutter-sm py-gutter-xs rounded-md bg-light-surface-container-low shadow-sm border border-light-outline-variant text-center">
          <div className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-park-green" />
            <span className="font-title text-body-sm font-bold text-light-on-surface">그린밸리</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant">초식동물</span>
        </div>

        <div className="absolute top-44 left-40 pointer-events-none">
          <span className="font-title text-body-sm font-bold text-light-on-primary-container">
            중앙 호수
          </span>
        </div>

        <div className="absolute top-44 left-gutter-sm px-gutter-sm py-gutter-xs rounded-md bg-light-surface-container-low shadow-sm border border-light-outline-variant">
          <div className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="font-title text-body-sm font-bold text-light-on-surface">동물의 왕국</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant pl-gutter-sm">
            어린이 놀이터
          </span>
        </div>

        <div className="absolute top-48 right-gutter-sm px-gutter-sm py-gutter-xs rounded-md bg-light-surface-container-low shadow-sm border border-light-outline-variant text-center">
          <div className="flex items-center justify-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-park-green" />
            <span className="font-title text-body-sm font-bold text-light-on-surface">휴레스트존</span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant">숲속 휴식</span>
        </div>

        <div className="absolute top-72 left-gutter-sm px-gutter-sm py-gutter-xs rounded-md bg-light-surface-container-low shadow-sm border border-light-outline-variant">
          <div className="flex items-center gap-gutter-xs">
            <span className="w-2 h-2 rounded-full bg-light-primary" />
            <span className="font-title text-body-sm font-bold text-light-on-surface">
              반려동물 테마파크
            </span>
          </div>
          <span className="block font-label text-label-sm text-light-on-surface-variant pl-gutter-sm">
            반려동물 전용
          </span>
        </div>

        <div className="absolute top-80 left-36 px-gutter-md py-gutter-xs rounded-full bg-accent text-on-accent shadow-sm">
          <span className="font-title text-body-sm font-bold">웰컴센터</span>
        </div>

        <div className="absolute top-96 left-44 w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border-2 border-accent flex items-center justify-center shadow-sm">
          <span className="font-title text-body-sm font-bold">입구</span>
        </div>
      </section>

      {/* Bottom Personalized Recommendation & Orange Start CTA */}
      <section className="w-full px-page-margin py-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md bg-light-surface">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-accent-soft text-on-accent font-label text-label-sm">
              맞춤 추천 · {DURATION_BADGE_LABELS[duration]}
            </span>
          </div>
          <h1 className="font-headline text-headline-lg text-light-primary text-balance">
            {titleLines.map((line, index) => (
              <span key={line}>
                {line}
                {index < titleLines.length - 1 && <br />}
              </span>
            ))}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {selectedCourse.desc}
          </p>
        </div>

        <footer className="w-full flex items-center justify-between pt-gutter-sm">
          <div className="flex items-center gap-gutter-sm" aria-label="온보딩 3단계 중 3단계">
            <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
            <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
            <span className="w-6 h-2.5 rounded-full bg-light-primary" />
          </div>

          <button
            type="button"
            onClick={onStartTour}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>시작하기</span>
            <MaterialIcon name="arrow_forward" className="text-title-md" />
          </button>
        </footer>
      </section>
    </div>
  );
}
