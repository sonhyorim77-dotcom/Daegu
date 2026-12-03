import { DAEGU_EMBLEM_URL, ZONE_DETAILS } from '../data/parkData';
import type { DetailZoneKey } from '../types/park';
import { MaterialIcon } from '../components/MaterialIcon';
import { ParkImage } from '../components/ParkImage';

interface ZoneDetailScreenProps {
  zoneKey: DetailZoneKey;
  onBackToMap: () => void;
  onGuideToZone: (zoneKey: DetailZoneKey) => void;
}

export function ZoneDetailScreen({
  zoneKey,
  onBackToMap,
  onGuideToZone,
}: ZoneDetailScreenProps) {
  const detail = ZONE_DETAILS[zoneKey];

  return (
    <div className="min-h-screen sm:min-h-[844px] w-full px-page-margin py-gutter-lg flex flex-col justify-between gap-gutter-lg bg-light-surface">
      {/* Sticky Top Brand & Contextual Header */}
      <header className="sticky top-0 z-30 -mx-page-margin -mt-gutter-lg px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBackToMap}
            aria-label="지도로 돌아가기"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-title-md" />
          </button>
          <button
            type="button"
            onClick={onBackToMap}
            className="flex items-center gap-gutter-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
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
        </div>

        <span
          className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${detail.headerBadgeBgClass} ${detail.headerBadgeTextClass}`}
        >
          {detail.headerBadge}
        </span>
      </header>

      {/* Zone Hero Summary */}
      <section className="w-full flex flex-col gap-gutter-md">
        <div
          className={`w-full rounded-lg ${detail.heroBgClass} p-gutter-lg border border-light-outline-variant flex items-center justify-between gap-gutter-md`}
        >
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-primary">{detail.title}</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {detail.heroSubtitle}
            </p>
          </div>
          <div
            className={`w-14 h-14 rounded-full bg-light-surface-container-low ${detail.heroIconColorClass} flex items-center justify-center shrink-0 shadow-sm`}
          >
            <MaterialIcon name={detail.heroIcon} className="text-headline-lg" />
          </div>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {detail.description}
        </p>
      </section>

      {/* Schedule / Experience List */}
      <section className="w-full flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-md text-light-on-surface">{detail.sectionTitle}</h2>
        <div className="grid grid-cols-1 gap-gutter-sm">
          {detail.schedules.map((item) => (
            <article
              key={item.title}
              className="rounded-md bg-light-surface-container-low p-gutter-md border border-light-outline-variant flex items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface">{item.title}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {item.location}
                </span>
              </div>
              <span
                className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm tabular-nums whitespace-nowrap shrink-0 ${item.badgeBgClass} ${item.badgeTextClass}`}
              >
                {item.badgeText}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Nearby Facilities */}
      <section className="w-full flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-md text-light-on-surface">주변 편의시설</h2>
        <div className="grid grid-cols-3 gap-gutter-sm">
          {detail.facilities.map((facility) => (
            <div
              key={facility.label}
              className="rounded-md bg-light-surface-container-low p-gutter-sm border border-light-outline-variant flex flex-col items-center gap-gutter-xs text-center"
            >
              <MaterialIcon
                name={facility.icon}
                className={`${facility.iconColorClass} text-headline-md`}
              />
              <span className="font-label text-label-sm text-light-on-surface">
                {facility.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Primary Action */}
      <footer className="w-full pt-gutter-sm">
        <button
          type="button"
          onClick={() => onGuideToZone(zoneKey)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 cursor-pointer"
        >
          <MaterialIcon name="navigation" className="text-title-md" />
          <span>이 구역으로 길 안내</span>
        </button>
      </footer>
    </div>
  );
}
