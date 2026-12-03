import { DAEGU_EMBLEM_URL, STAMP_ZONES } from '../data/parkData';
import type { StampId } from '../types/park';
import { MaterialIcon } from '../components/MaterialIcon';
import { ParkImage } from '../components/ParkImage';

interface StampTourScreenProps {
  stamps: Record<StampId, boolean>;
  onCollectStamp: (id: StampId) => void;
  onResetStamps: () => void;
  onBackToMap: () => void;
}

export function StampTourScreen({
  stamps,
  onCollectStamp,
  onResetStamps,
  onBackToMap,
}: StampTourScreenProps) {
  const collectedCount = STAMP_ZONES.filter((zone) => stamps[zone.id]).length;
  const allCollected = collectedCount === STAMP_ZONES.length;

  const handleScanNext = () => {
    const nextPending = STAMP_ZONES.find((zone) => !stamps[zone.id]);
    if (nextPending) {
      onCollectStamp(nextPending.id);
    }
  };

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

        <span className="px-gutter-md py-gutter-xs rounded-full bg-accent-soft text-on-accent font-label text-label-sm tabular-nums whitespace-nowrap">
          {collectedCount} / 4 완료
        </span>
      </header>

      {/* Title & Progress Summary */}
      <section className="w-full flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-light-primary">밸리 스탬프 투어</h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            각 구역 안내판의 QR을 스캔해 4개의 스탬프를 모두 모아보세요.
          </p>
        </div>

        {/* 2x2 Stamp Grid */}
        <div className="grid grid-cols-2 gap-gutter-md">
          {STAMP_ZONES.map((zone) => {
            const collected = stamps[zone.id];
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onCollectStamp(zone.id)}
                aria-pressed={collected}
                className={
                  collected
                    ? `rounded-lg p-gutter-md flex flex-col items-center gap-gutter-sm text-center transition-colors duration-state-change ease-state-change ${zone.collectedCardClass}`
                    : `rounded-lg bg-light-surface-container-low p-gutter-md border border-light-outline-variant flex flex-col items-center gap-gutter-sm text-center transition-colors duration-state-change ease-state-change cursor-pointer ${zone.pendingHoverBorderClass}`
                }
              >
                <span
                  className={
                    collected
                      ? `w-14 h-14 rounded-full flex items-center justify-center ${zone.collectedIconClass}`
                      : `w-14 h-14 rounded-full flex items-center justify-center ${zone.pendingIconBgClass} ${zone.pendingIconTextClass}`
                  }
                >
                  <MaterialIcon
                    name={collected ? 'verified' : 'qr_code_scanner'}
                    filled={collected}
                    className="text-headline-md"
                  />
                </span>
                <span
                  className={`font-title text-title-md ${
                    collected ? zone.collectedTitleClass : 'text-light-on-surface'
                  }`}
                >
                  {zone.title}
                </span>
                <span
                  className={`font-label text-label-sm ${
                    collected ? zone.collectedStatusClass : 'text-light-on-surface-variant'
                  }`}
                >
                  {collected ? '획득 완료' : 'QR 스캔 대기'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Reward Banner & Scan CTA */}
      <footer className="w-full flex flex-col gap-gutter-md pt-gutter-sm">
        <div className="rounded-md bg-light-surface-container-low p-gutter-md border border-light-outline-variant flex items-center gap-gutter-md">
          <span className="w-10 h-10 rounded-full bg-accent-soft text-on-accent flex items-center justify-center shrink-0">
            <MaterialIcon name="redeem" className="text-title-md" />
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {allCollected
              ? '4개의 스탬프를 모두 모았어요! 웰컴센터에서 대구대공원 기념 뱃지를 받아가세요.'
              : '4개 모두 모으면 웰컴센터에서 대구대공원 기념 뱃지를 드려요.'}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={allCollected ? onBackToMap : handleScanNext}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 cursor-pointer"
          >
            <MaterialIcon name={allCollected ? 'verified' : 'qr_code_2'} className="text-title-md" />
            <span>{allCollected ? '모든 스탬프 완료!' : 'QR 스탬프 찍기'}</span>
          </button>

          {allCollected && (
            <button
              type="button"
              onClick={onResetStamps}
              className="w-full py-gutter-xs font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
            >
              스탬프 투어 다시 시작하기
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
