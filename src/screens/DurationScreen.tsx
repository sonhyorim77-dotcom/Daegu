import { DAEGU_EMBLEM_URL, DURATION_OPTIONS } from '../data/parkData';
import type { DurationId } from '../types/park';
import { MaterialIcon } from '../components/MaterialIcon';
import { ParkImage } from '../components/ParkImage';

interface DurationScreenProps {
  selectedDuration: DurationId;
  onSelectDuration: (id: DurationId) => void;
  onBack: () => void;
  onNext: () => void;
  onSkip: () => void;
  onHome: () => void;
}

export function DurationScreen({
  selectedDuration,
  onSelectDuration,
  onBack,
  onNext,
  onSkip,
  onHome,
}: DurationScreenProps) {
  return (
    <div className="min-h-screen sm:min-h-[844px] w-full px-page-margin py-gutter-lg flex flex-col justify-between bg-light-surface">
      {/* Sticky Top Brand & Back Bar */}
      <header className="sticky top-0 z-30 -mx-page-margin -mt-gutter-lg px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBack}
            aria-label="이전 화면"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-title-md" />
          </button>
          <button
            type="button"
            onClick={onHome}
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

        <button
          type="button"
          onClick={onSkip}
          className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm border border-light-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap"
        >
          <span>건너뛰기</span>
        </button>
      </header>

      {/* Single Question + Duration Options */}
      <section className="w-full flex flex-col gap-gutter-lg my-auto py-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg text-light-primary text-balance">
            얼마나 산책하고
            <br />
            싶으세요?
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            머무르실 시간에 알맞은 이동 거리를 계산해 드려요.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md" role="radiogroup" aria-label="산책 시간 선택">
          {DURATION_OPTIONS.map((option) => {
            const isSelected = selectedDuration === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectDuration(option.id)}
                aria-pressed={isSelected}
                className={
                  isSelected
                    ? 'w-full text-left flex items-center gap-gutter-md rounded-md bg-light-primary-container p-gutter-md border-2 border-light-primary shadow-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer'
                    : 'w-full text-left flex items-center gap-gutter-md rounded-md bg-light-surface-container-low p-gutter-md border border-light-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer'
                }
              >
                <span
                  className={
                    isSelected
                      ? 'w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0'
                      : `w-12 h-12 rounded-full ${option.iconBgClass} ${option.iconTextClass} flex items-center justify-center shrink-0`
                  }
                >
                  <MaterialIcon name={option.icon} className="text-headline-md" />
                </span>
                <span className="flex-1 min-w-0">
                  <span
                    className={`block font-title text-title-md ${
                      isSelected ? 'text-light-on-primary-container' : 'text-light-on-surface'
                    }`}
                  >
                    {option.title}
                  </span>
                  <span className="block font-body text-body-sm text-light-on-surface-variant">
                    {option.subtitle}
                  </span>
                </span>
                <MaterialIcon
                  name={isSelected ? 'check_circle' : 'radio_button_unchecked'}
                  filled={isSelected}
                  className={isSelected ? 'text-light-primary' : 'text-light-outline'}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Page Indicator Dots & Next Button */}
      <footer className="w-full flex items-center justify-between pt-gutter-md">
        <div className="flex items-center gap-gutter-sm" aria-label="온보딩 3단계 중 2단계">
          <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
          <span className="w-6 h-2.5 rounded-full bg-light-primary" />
          <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
        >
          <span>다음</span>
        </button>
      </footer>
    </div>
  );
}
