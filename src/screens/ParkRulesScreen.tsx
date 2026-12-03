import { DAEGU_EMBLEM_URL } from '../data/parkData';
import { MaterialIcon } from '../components/MaterialIcon';
import { ParkImage } from '../components/ParkImage';

interface ParkRulesScreenProps {
  onClose: () => void;
}

export function ParkRulesScreen({ onClose }: ParkRulesScreenProps) {
  return (
    <div className="min-h-screen sm:min-h-[844px] w-full px-page-margin py-gutter-lg flex flex-col justify-between gap-gutter-lg bg-light-surface">
      {/* Sticky Top Brand & Close Bar */}
      <header className="sticky top-0 z-30 -mx-page-margin -mt-gutter-lg px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={onClose}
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
          onClick={onClose}
          aria-label="지도로 돌아가기"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-primary-container cursor-pointer"
        >
          <MaterialIcon name="close" className="text-title-md" />
        </button>
      </header>

      <h1 className="font-headline text-headline-md text-light-primary">운영 및 관람 안내</h1>

      {/* Operating Hours Card */}
      <section className="w-full flex flex-col gap-gutter-md">
        <article className="rounded-lg bg-light-primary-container p-gutter-md border border-light-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <MaterialIcon name="schedule" className="text-light-primary text-headline-md" />
            <h2 className="font-title text-title-md text-light-on-primary-container">운영 시간</h2>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-body text-body-md text-light-on-primary-container tabular-nums">
              매일 09:00 ~ 18:00
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              입장 마감 오후 5:00 · 연중무휴
            </p>
          </div>
        </article>

        {/* Park Etiquette Rules */}
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-light-on-surface">함께 지키는 관람 예절</h2>

          <article className="rounded-md bg-light-surface-container-low p-gutter-md border border-light-outline-variant flex items-start gap-gutter-md">
            <span className="w-10 h-10 rounded-full bg-park-green-soft text-park-green flex items-center justify-center shrink-0">
              <MaterialIcon name="directions_walk" className="text-title-md" />
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface">정해진 산책로 이용하기</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                안전한 관람을 위해 울타리를 넘지 않고 안내된 보행로를 따라 이동해요.
              </p>
            </div>
          </article>

          <article className="rounded-md bg-light-surface-container-low p-gutter-md border border-light-outline-variant flex items-start gap-gutter-md">
            <span className="w-10 h-10 rounded-full bg-accent-soft text-on-accent flex items-center justify-center shrink-0">
              <MaterialIcon name="no_food" className="text-title-md" />
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface">동물에게 먹이 주지 않기</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                동물들의 건강을 위해 허가 없이 먹이를 주거나 플래시를 켜지 말아주세요.
              </p>
            </div>
          </article>

          <article className="rounded-md bg-light-surface-container-low p-gutter-md border border-light-outline-variant flex items-start gap-gutter-md">
            <span className="w-10 h-10 rounded-full bg-sky-blue-soft text-light-primary flex items-center justify-center shrink-0">
              <MaterialIcon name="smoke_free" className="text-title-md" />
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-light-on-surface">전 구역 금연 준수</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                모두가 쾌적하게 머물 수 있도록 공원 내에서는 금연을 지켜주세요.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Confirm CTA */}
      <footer className="w-full pt-gutter-sm">
        <button
          type="button"
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-accent text-on-accent font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 cursor-pointer"
        >
          <span>확인했어요</span>
        </button>
      </footer>
    </div>
  );
}
