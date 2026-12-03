import { DAEGU_LOGO_URL } from '../data/parkData';
import { MaterialIcon } from '../components/MaterialIcon';
import { ParkImage } from '../components/ParkImage';

interface SplashScreenProps {
  onStart: () => void;
}

export function SplashScreen({ onStart }: SplashScreenProps) {
  return (
    <div className="min-h-screen sm:min-h-[844px] w-full px-page-margin py-gutter-xl flex flex-col items-center justify-between bg-light-surface">
      <div aria-hidden="true" className="h-gutter-lg" />

      {/* Center Brand Mark & Slogan */}
      <section className="w-full flex flex-col items-center text-center gap-gutter-lg">
        <div className="w-52 flex items-center justify-center">
          <ParkImage
            src={DAEGU_LOGO_URL}
            alt="대구대공원 DAEGU GRAND PARK 로고"
            fallbackType="logo"
            className="w-full h-auto block"
          />
        </div>

        <p className="font-headline text-headline-md text-light-on-surface">
          함께 머무는 곳, 대구대공원
        </p>

        <div className="pt-gutter-md">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm transition-transform duration-state-change ease-state-change hover:opacity-95 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 cursor-pointer"
          >
            <span>산책 안내 시작</span>
            <MaterialIcon name="arrow_forward" className="text-title-md" />
          </button>
        </div>
      </section>

      {/* Bottom Prototype Caption */}
      <footer className="w-full text-center pt-gutter-lg">
        <p className="font-label text-label-sm text-light-on-surface-variant">
          공모전 수상작 기반 수업용 가상 모바일 웹 프로토타입
        </p>
      </footer>
    </div>
  );
}
