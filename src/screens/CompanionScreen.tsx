import { COMPANION_OPTIONS, DAEGU_EMBLEM_URL } from '../data/parkData';
import type { CompanionId } from '../types/park';
import { MaterialIcon } from '../components/MaterialIcon';
import { ParkImage } from '../components/ParkImage';

interface CompanionScreenProps {
  selectedCompanion: CompanionId;
  onSelectCompanion: (id: CompanionId) => void;
  onNext: () => void;
  onSkip: () => void;
  onHome: () => void;
}

export function CompanionScreen({
  selectedCompanion,
  onSelectCompanion,
  onNext,
  onSkip,
  onHome,
}: CompanionScreenProps) {
  return (
    <div className="min-h-screen sm:min-h-[844px] w-full px-page-margin py-gutter-lg flex flex-col justify-between bg-light-surface">
      {/* Sticky Top Brand Bar */}
      <header className="sticky top-0 z-30 -mx-page-margin -mt-gutter-lg px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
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
          onClick={onSkip}
          className="inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm border border-light-outline-variant shadow-sm transition-colors duration-state-change ease-state-change hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap"
        >
          <span>건너뛰기</span>
        </button>
      </header>

      {/* Single Question + Option Cards */}
      <section className="w-full flex flex-col gap-gutter-lg my-auto py-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg text-light-primary text-balance">
            누구와 함께
            <br />
            오셨나요?
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            함께하는 분에 맞춰 걷기 좋은 구역을 골라드릴게요.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter-md" role="radiogroup" aria-label="동행자 선택">
          {COMPANION_OPTIONS.map((option) => {
            const isSelected = selectedCompanion === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectCompanion(option.id)}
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
        <div className="flex items-center gap-gutter-sm" aria-label="온보딩 3단계 중 1단계">
          <span className="w-6 h-2.5 rounded-full bg-light-primary" />
          <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant" />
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
