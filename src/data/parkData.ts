import type {
  CompanionId,
  CompanionOption,
  CourseRecommendation,
  DetailZoneKey,
  DurationId,
  DurationOption,
  ScreenRoute,
  StampId,
  StampZoneMeta,
  ZoneDetailConfig,
  ZoneInfo,
  ZoneKey,
} from '../types/park';

export const DAEGU_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAMkZ8S0CPMYxJBmHzJLT7V5SLlr49zoh5C8ek_VuFH5qoDXyiuq2_4J-HgmPei8VpJL_Byt8Q-2dLENC1qgXAU80UyoOcYWUULzvqHOCTkSn-nnlZTAlKtf2UcNMUWEi5snnNnlqmB5m0K8T9Zu-Z_V99WLNmq1iyHlryI6xNcJWudD02pmL6YBMdWwuTiFoUjweU-6O1wO1L9VkGSE98uZlsCMTfdY8cLCeQwtfPy28-JsTk';

export const DAEGU_EMBLEM_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCPzWDMZUkObm6FPGI3hNDvKUgTPBhM7FCWfDltrrMDZixDs5RVq4ZWEG3JHi7C5zUxrSAPVbfJFZOhrGOFGf2m8thqjM-dn6eONZfcNl_toJsGkgSu0TAtVinlCNkqFiqbJbVo_C9hkD6NTuV8AuvZOZyjyE72X9vDhiVED8kV4bQflHqJjuq-QCDl_mVsQEXrPSh3LwR1XCK04HIXDVaLu2l4g3O-KNJKUVaom-D49Avllv3GwQ';

export const PARK_MAP_ILLUSTRATION_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDyy9FDRESlUuJ2rt1EEmqtYQA33NSNtXpi0fe8HhUzonWpdMxam6bTaS6cfbMV1xqNaKcbh9oEPEVxCgcmC2Z1qcmN3bqA3JkzYpgBso3tD4vDf99VXrY_G9UrFeO-rxd8xEY8Q-N9MHnTDH4OrNBPoZx2mj5TbeLuAcL-F9n11hXpV9UnM3P3cdwPPqls9gBPwPkcLmynYrErLO8Xo4_dW9kCTvauwaSXmIDsUkyiOKmBH7lIRHCzG86dn_C648Y';

export const COMPANION_OPTIONS: CompanionOption[] = [
  {
    id: 'family',
    title: '아이와 함께 가족',
    subtitle: '동물의 왕국과 완만한 산책로 중심',
    icon: 'family_restroom',
    iconBgClass: 'bg-light-primary-container',
    iconTextClass: 'text-light-primary',
  },
  {
    id: 'friends',
    title: '친구 또는 연인',
    subtitle: '중앙 호수와 동물 밸리 포토 스팟',
    icon: 'group',
    iconBgClass: 'bg-light-primary-container',
    iconTextClass: 'text-light-primary',
  },
  {
    id: 'pet',
    title: '반려동물과 함께',
    subtitle: '반려동물 테마파크와 숲길 코스',
    icon: 'pets',
    iconBgClass: 'bg-accent-soft',
    iconTextClass: 'text-on-accent',
  },
  {
    id: 'alone',
    title: '혼자서 여유롭게',
    subtitle: '휴레스트존과 호수 주변 힐링 산책',
    icon: 'directions_walk',
    iconBgClass: 'bg-park-green-soft',
    iconTextClass: 'text-light-on-surface',
  },
];

export const DURATION_OPTIONS: DurationOption[] = [
  {
    id: '30m',
    title: '가볍게 30분',
    subtitle: '웰컴센터 · 중앙 호수 · 휴레스트존',
    icon: 'schedule',
    iconBgClass: 'bg-sky-blue-soft',
    iconTextClass: 'text-light-primary',
  },
  {
    id: '1h',
    title: '알차게 1시간',
    subtitle: '그린밸리 · 블루밸리 · 레드밸리 대표 코스',
    icon: 'timer',
    iconBgClass: 'bg-light-primary-container',
    iconTextClass: 'text-light-primary',
  },
  {
    id: '2h',
    title: '여유롭게 2시간 이상',
    subtitle: '전 구역 여유롭게 둘러보는 풀코스',
    icon: 'park',
    iconBgClass: 'bg-park-green-soft',
    iconTextClass: 'text-light-on-surface',
  },
];

export const DURATION_BADGE_LABELS: Record<DurationId, string> = {
  '30m': '가볍게 30분',
  '1h': '알차게 1시간',
  '2h': '여유롭게 2시간 이상',
};

const FULL_LOOP_PATH =
  'M195 402 L195 326 C248 324, 282 294, 288 242 C292 204, 290 176, 272 146 C254 124, 232 114, 195 112 C164 112, 146 124, 128 118 C116 112, 108 106, 98 100 C112 118, 122 128, 110 156 C98 184, 95 216, 98 248 C102 280, 122 308, 156 320 C172 325, 184 326, 195 326';

export const COURSE_MAP: Record<DurationId, Record<CompanionId, CourseRecommendation>> = {
  '30m': {
    family: {
      title: '아이와 가볍게 걷는\n웰컴·놀이터 단거리 코스',
      desc: '입구와 웰컴센터에서 출발해 중앙 호수 서쪽 산책로와 동물의 왕국을 가볍게 둘러보는 30분 코스예요.',
      path: 'M195 402 L195 326 C158 324, 124 306, 106 276 C94 252, 95 224, 100 198',
      order: ['welcome', 'kingdom'],
    },
    friends: {
      title: '호수와 숲길을 가볍게 걷는\n30분 힐링 포토 코스',
      desc: '입구와 웰컴센터에서 출발해 중앙 호수 동쪽 산책로와 휴레스트존을 따라 가볍게 산책해요.',
      path: 'M195 402 L195 326 C246 324, 282 294, 288 244 C291 224, 298 214, 308 210',
      order: ['welcome', 'hurest'],
    },
    pet: {
      title: '반려동물과 가볍게 뛰노는\n테마파크 30분 코스',
      desc: '입구와 웰컴센터에서 바로 이어지는 반려동물 테마파크와 중앙 호수 남쪽 산책로를 가볍게 걸어요.',
      path: 'M195 402 L195 326 C162 324, 134 316, 114 298 C104 288, 98 276, 98 264',
      order: ['welcome', 'pet'],
    },
    alone: {
      title: '혼자서 조용히 쉬어가는\n휴레스트·호수 30분 코스',
      desc: '입구와 웰컴센터를 지나 중앙 호수 남동쪽 숲길과 휴레스트존에서 여유롭게 휴식해요.',
      path: 'M195 402 L195 326 C246 324, 282 294, 288 244 C290 222, 290 202, 286 186',
      order: ['welcome', 'hurest'],
    },
  },
  '1h': {
    family: {
      title: '아이와 함께 즐기는\n동물원 대표 밸리 코스',
      desc: '입구와 웰컴센터에서 출발해 그린밸리, 블루밸리, 레드밸리를 차례로 둘러보는 1시간 핵심 코스예요.',
      path: 'M195 402 L195 326 C248 324, 282 294, 288 242 C292 204, 290 176, 272 146 C254 124, 232 114, 195 112 C164 112, 146 124, 128 118 C116 112, 108 106, 98 100',
      order: ['green', 'blue', 'red'],
    },
    friends: {
      title: '친구·연인과 함께 걷는\n호수·밸리 1시간 코스',
      desc: '휴레스트존과 그린밸리, 블루밸리를 거쳐 중앙 호수 전망을 따라 걷는 포토 스팟 중심 코스예요.',
      path: 'M195 402 L195 326 C248 324, 282 294, 288 242 C292 204, 290 176, 272 146 C254 124, 232 114, 195 112',
      order: ['hurest', 'green', 'blue'],
    },
    pet: {
      title: '반려동물과 함께 걷는\n테마파크·호수숲 1시간 코스',
      desc: '반려동물 테마파크에서 출발해 동물의 왕국 앞 숲길과 중앙 호수, 휴레스트존까지 이어지는 코스예요.',
      path: 'M195 402 L195 326 C158 324, 124 306, 106 276 C94 248, 95 212, 102 178 C112 142, 144 116, 195 112 C242 112, 274 134, 286 178 C291 200, 290 224, 286 244',
      order: ['pet', 'kingdom', 'hurest'],
    },
    alone: {
      title: '혼자서 여유롭게 걷는\n숲속 힐링 1시간 코스',
      desc: '웰컴센터를 지나 휴레스트존과 그린밸리, 블루밸리의 고요한 호수 길을 천천히 산책해요.',
      path: 'M195 402 L195 326 C248 324, 282 294, 288 242 C292 204, 290 176, 272 146 C254 124, 232 114, 195 112 C176 112, 162 116, 152 120',
      order: ['hurest', 'green', 'blue'],
    },
  },
  '2h': {
    family: {
      title: '아이와 하루 종일 즐기는\n대구대공원 전 구역 풀코스',
      desc: '휴레스트존·그린·블루·레드밸리부터 동물의 왕국과 반려동물 테마파크까지 공원 전체를 크게 한 바퀴 돌아요.',
      path: FULL_LOOP_PATH,
      order: ['hurest', 'green', 'blue', 'red', 'kingdom', 'pet'],
    },
    friends: {
      title: '전 구역 포토 스팟을 도는\n대구대공원 2시간 풀코스',
      desc: '휴레스트존·그린·블루·레드밸리·동물의 왕국·반려동물 테마파크까지 모든 구역을 여유롭게 일주해요.',
      path: FULL_LOOP_PATH,
      order: ['hurest', 'green', 'blue', 'red', 'kingdom', 'pet'],
    },
    pet: {
      title: '반려동물과 공원 한 바퀴\n전 구역 여유 산책 풀코스',
      desc: '반려동물 테마파크와 중앙 호수, 휴레스트존·그린·블루·레드밸리·동물의 왕국을 크게 한 바퀴 산책해요.',
      path: FULL_LOOP_PATH,
      order: ['pet', 'kingdom', 'red', 'blue', 'green', 'hurest'],
    },
    alone: {
      title: '사계절 숲과 호수를 만나는\n대구대공원 일주 힐링 풀코스',
      desc: '휴레스트존·그린·블루·레드밸리·동물의 왕국·반려동물 테마파크까지 전 구역을 천천히 한 바퀴 걸어요.',
      path: FULL_LOOP_PATH,
      order: ['hurest', 'green', 'blue', 'red', 'kingdom', 'pet'],
    },
  },
};

export const ZONES: Record<ZoneKey, ZoneInfo> = {
  green: {
    key: 'green',
    title: '그린밸리',
    badge: '초식동물 · 도보 약 8분',
    badgeBgClass: 'bg-park-green-soft text-light-on-surface',
    desc: '기린, 코끼리, 얼룩말 등 초식동물들이 넓은 초원을 거니는 대표 구역이에요.',
    cat: 'zoo',
    targetScreen: 'zone-green',
  },
  blue: {
    key: 'blue',
    title: '블루밸리',
    badge: '조류·습지 · 도보 약 14분',
    badgeBgClass: 'bg-sky-blue-soft text-light-on-primary-container',
    desc: '중앙 호수와 이어진 습지 생태관에서 다양한 물새와 조류를 가까이서 관찰해요.',
    cat: 'zoo',
    targetScreen: 'zone-blue',
  },
  red: {
    key: 'red',
    title: '레드밸리',
    badge: '맹수류 · 도보 약 20분',
    badgeBgClass: 'bg-accent-soft text-on-accent',
    desc: '호랑이, 사자 등 대형 맹수들의 역동적인 모습을 만날 수 있는 인기 구역이에요.',
    cat: 'zoo',
    targetScreen: 'zone-red',
  },
  hurest: {
    key: 'hurest',
    title: '휴레스트존',
    badge: '숲속 휴식 · 도보 약 6분',
    badgeBgClass: 'bg-park-green-soft text-light-on-surface',
    desc: '울창한 나무 그늘 아래 벤치와 쉼터가 마련된 조용한 숲속 힐링 공간이에요.',
    cat: 'rest',
    targetScreen: 'zone-hurest',
  },
  kingdom: {
    key: 'kingdom',
    title: '동물의 왕국',
    badge: '어린이 놀이터 · 도보 약 10분',
    badgeBgClass: 'bg-accent-soft text-on-accent',
    desc: '아이들이 뛰어놀 수 있는 동물 테마 놀이터와 가족 휴게 공간이 있어요.',
    cat: 'rest',
    targetScreen: 'zone-kingdom',
  },
  pet: {
    key: 'pet',
    title: '반려동물 테마파크',
    badge: '반려동물 전용 · 도보 약 5분',
    badgeBgClass: 'bg-light-primary-container text-light-on-primary-container',
    desc: '반려견과 함께 목줄 없이 안전하게 뛰어놀 수 있는 전용 잔디 마당이에요.',
    cat: 'pet',
    targetScreen: 'zone-pet',
  },
  welcome: {
    key: 'welcome',
    title: '웰컴센터',
    badge: '안내·편의시설 · 도보 1분',
    badgeBgClass: 'bg-accent-soft text-on-accent',
    desc: '유모차·휠체어 대여, 수유실, 물품보관함과 공원 안내 데스크가 있어요.',
    cat: 'rest',
    targetScreen: 'rules',
  },
};

export const ZONE_DETAILS: Record<DetailZoneKey, ZoneDetailConfig> = {
  green: {
    key: 'green',
    title: '그린밸리',
    headerBadge: '초식동물 구역',
    headerBadgeBgClass: 'bg-park-green-soft',
    headerBadgeTextClass: 'text-light-on-surface',
    heroBgClass: 'bg-park-green-soft',
    heroIconColorClass: 'text-park-green',
    heroIcon: 'forest',
    heroSubtitle: '웰컴센터에서 도보 약 8분 · 완만한 숲길',
    description:
      '기린, 코끼리, 얼룩말 등 초식동물들이 넓은 초원을 거니는 대구대공원의 대표 관람 구역이에요. 유모차와 휠체어도 편하게 이동할 수 있어요.',
    sectionTitle: '오늘의 동물 생태 설명회',
    schedules: [
      {
        title: '아시아 코끼리 먹이주기',
        location: '코끼리 방사장 앞 전망대',
        badgeText: '11:30',
        badgeBgClass: 'bg-accent-soft',
        badgeTextClass: 'text-on-accent',
      },
      {
        title: '기린 생태 이야기',
        location: '초식동물 데크 쉼터',
        badgeText: '14:00',
        badgeBgClass: 'bg-light-primary-container',
        badgeTextClass: 'text-light-on-primary-container',
      },
    ],
    facilities: [
      { icon: 'wc', iconColorClass: 'text-light-primary', label: '화장실' },
      { icon: 'child_friendly', iconColorClass: 'text-light-primary', label: '수유실' },
      { icon: 'deck', iconColorClass: 'text-park-green', label: '그늘 쉼터' },
    ],
  },
  red: {
    key: 'red',
    title: '레드밸리',
    headerBadge: '맹수류 구역',
    headerBadgeBgClass: 'bg-accent-soft',
    headerBadgeTextClass: 'text-on-accent',
    heroBgClass: 'bg-accent-soft',
    heroIconColorClass: 'text-on-accent',
    heroIcon: 'pets',
    heroSubtitle: '웰컴센터에서 도보 약 20분 · 언덕 전망대',
    description:
      '호랑이, 사자, 퓨마 등 대형 맹수들의 역동적인 움직임을 입체 관람 데크에서 안전하게 만나는 구역이에요.',
    sectionTitle: '오늘의 동물 생태 설명회',
    schedules: [
      {
        title: '한국호랑이 행동풍부화',
        location: '레드밸리 유리 전망대',
        badgeText: '13:30',
        badgeBgClass: 'bg-accent-soft',
        badgeTextClass: 'text-on-accent',
      },
      {
        title: '아프리카 사자 사육사 토크',
        location: '사자 바위 쉼터 앞',
        badgeText: '15:30',
        badgeBgClass: 'bg-light-primary-container',
        badgeTextClass: 'text-light-on-primary-container',
      },
    ],
    facilities: [
      { icon: 'wc', iconColorClass: 'text-light-primary', label: '화장실' },
      { icon: 'local_cafe', iconColorClass: 'text-light-primary', label: '음료 자판기' },
      { icon: 'deck', iconColorClass: 'text-park-green', label: '전망 쉼터' },
    ],
  },
  blue: {
    key: 'blue',
    title: '블루밸리',
    headerBadge: '조류·습지 구역',
    headerBadgeBgClass: 'bg-sky-blue-soft',
    headerBadgeTextClass: 'text-light-on-primary-container',
    heroBgClass: 'bg-sky-blue-soft',
    heroIconColorClass: 'text-light-primary',
    heroIcon: 'water',
    heroSubtitle: '웰컴센터에서 도보 약 14분 · 수변 데크길',
    description:
      '중앙 호수와 이어진 습지 생태관에서 플라밍고, 두루미, 수달 등 물과 함께 사는 친구들을 가까이서 만나요.',
    sectionTitle: '오늘의 동물 생태 설명회',
    schedules: [
      {
        title: '수달 수영·먹이 시간',
        location: '블루밸리 수달 생태관',
        badgeText: '11:00',
        badgeBgClass: 'bg-accent-soft',
        badgeTextClass: 'text-on-accent',
      },
      {
        title: '물새 비행 관찰 해설',
        location: '습지 나무 데크',
        badgeText: '14:30',
        badgeBgClass: 'bg-light-primary-container',
        badgeTextClass: 'text-light-on-primary-container',
      },
    ],
    facilities: [
      { icon: 'wc', iconColorClass: 'text-light-primary', label: '화장실' },
      { icon: 'photo_camera', iconColorClass: 'text-light-primary', label: '호수 포토존' },
      { icon: 'water_drop', iconColorClass: 'text-park-green', label: '음수대' },
    ],
  },
  hurest: {
    key: 'hurest',
    title: '휴레스트존',
    headerBadge: '숲속 휴식 구역',
    headerBadgeBgClass: 'bg-park-green-soft',
    headerBadgeTextClass: 'text-light-on-surface',
    heroBgClass: 'bg-park-green-soft',
    heroIconColorClass: 'text-park-green',
    heroIcon: 'park',
    heroSubtitle: '웰컴센터에서 도보 약 6분 · 피톤치드 숲길',
    description:
      '울창한 소나무와 참나무 그늘 아래에서 바람 소리를 들으며 잠시 쉬어가는 조용한 숲속 힐링 공간이에요.',
    sectionTitle: '추천 체험 포인트',
    schedules: [
      {
        title: '맨발 황톳길 산책',
        location: '세족장 무료 이용 가능',
        badgeText: '상시 개방',
        badgeBgClass: 'bg-park-green-soft',
        badgeTextClass: 'text-light-on-surface',
      },
      {
        title: '호수 전망 해먹 쉼터',
        location: '중앙 호수가 내려다보이는 데크',
        badgeText: '무료 휴식',
        badgeBgClass: 'bg-light-primary-container',
        badgeTextClass: 'text-light-on-primary-container',
      },
    ],
    facilities: [
      { icon: 'deck', iconColorClass: 'text-park-green', label: '그늘 벤치' },
      { icon: 'water_drop', iconColorClass: 'text-light-primary', label: '음수대' },
      { icon: 'wc', iconColorClass: 'text-light-primary', label: '화장실' },
    ],
  },
  kingdom: {
    key: 'kingdom',
    title: '동물의 왕국',
    headerBadge: '어린이 놀이터',
    headerBadgeBgClass: 'bg-accent-soft',
    headerBadgeTextClass: 'text-on-accent',
    heroBgClass: 'bg-accent-soft',
    heroIconColorClass: 'text-on-accent',
    heroIcon: 'toys',
    heroSubtitle: '웰컴센터에서 도보 약 10분 · 유모차 평지',
    description:
      '동물 모양 미끄럼틀과 모래 놀이터, 가족 피크닉 테이블이 모여 있어 아이와 함께 방문한 가족에게 가장 인기 있는 공간이에요.',
    sectionTitle: '어린이 체험 시설',
    schedules: [
      {
        title: '코끼리 모험 놀이터',
        location: '만 3세~10세 안전 탄성 바닥',
        badgeText: '무료 이용',
        badgeBgClass: 'bg-park-green-soft',
        badgeTextClass: 'text-light-on-surface',
      },
      {
        title: '가족 피크닉 잔디밭',
        location: '돗자리 쉼터 및 그늘막 구역',
        badgeText: '상시 개방',
        badgeBgClass: 'bg-light-primary-container',
        badgeTextClass: 'text-light-on-primary-container',
      },
    ],
    facilities: [
      { icon: 'child_friendly', iconColorClass: 'text-light-primary', label: '수유실' },
      { icon: 'wc', iconColorClass: 'text-light-primary', label: '어린이 화장실' },
      { icon: 'restaurant', iconColorClass: 'text-park-green', label: '간식 매점' },
    ],
  },
  pet: {
    key: 'pet',
    title: '반려동물 테마파크',
    headerBadge: '반려동물 전용',
    headerBadgeBgClass: 'bg-light-primary-container',
    headerBadgeTextClass: 'text-light-on-primary-container',
    heroBgClass: 'bg-light-primary-container',
    heroIconColorClass: 'text-light-primary',
    heroIcon: 'sound_detection_dog_barking',
    heroSubtitle: '웰컴센터에서 도보 약 5분 · 전용 잔디 마당',
    description:
      '중·소형견과 대형견 운동장이 분리되어 있어 반려견이 안전하고 신나게 뛰어놀 수 있는 대구대공원 전용 공간이에요.',
    sectionTitle: '전용 운동장 안내',
    schedules: [
      {
        title: '중·소형견 잔디 놀이터',
        location: '체중 10kg 이하 · 이중 안전문',
        badgeText: '입장 무료',
        badgeBgClass: 'bg-park-green-soft',
        badgeTextClass: 'text-light-on-surface',
      },
      {
        title: '대형견 어질리티 존',
        location: '체중 10kg 초과 · 장애물 코스',
        badgeText: '상시 개방',
        badgeBgClass: 'bg-light-primary-container',
        badgeTextClass: 'text-light-on-primary-container',
      },
    ],
    facilities: [
      { icon: 'water_drop', iconColorClass: 'text-light-primary', label: '반려견 음수대' },
      { icon: 'shower', iconColorClass: 'text-light-primary', label: '발 씻는 곳' },
      { icon: 'delete', iconColorClass: 'text-park-green', label: '배변 봉투함' },
    ],
  },
};

export const STAMP_ZONES: StampZoneMeta[] = [
  {
    id: 'welcome',
    title: '웰컴센터',
    pendingIconBgClass: 'bg-accent-soft',
    pendingIconTextClass: 'text-on-accent',
    pendingHoverBorderClass: 'hover:border-accent',
    collectedCardClass: 'bg-accent-soft border-2 border-accent',
    collectedIconClass: 'bg-accent text-on-accent',
    collectedStatusClass: 'text-light-on-surface-variant',
    collectedTitleClass: 'text-on-accent',
  },
  {
    id: 'green',
    title: '그린밸리',
    pendingIconBgClass: 'bg-park-green-soft',
    pendingIconTextClass: 'text-park-green',
    pendingHoverBorderClass: 'hover:border-park-green',
    collectedCardClass: 'bg-park-green-soft border-2 border-park-green',
    collectedIconClass: 'bg-park-green text-light-on-primary',
    collectedStatusClass: 'text-light-on-surface-variant',
    collectedTitleClass: 'text-light-on-surface',
  },
  {
    id: 'blue',
    title: '블루밸리',
    pendingIconBgClass: 'bg-sky-blue-soft',
    pendingIconTextClass: 'text-light-primary',
    pendingHoverBorderClass: 'hover:border-light-primary',
    collectedCardClass: 'bg-light-primary-container border-2 border-light-primary',
    collectedIconClass: 'bg-light-primary text-light-on-primary',
    collectedStatusClass: 'text-light-primary',
    collectedTitleClass: 'text-light-on-surface',
  },
  {
    id: 'red',
    title: '레드밸리',
    pendingIconBgClass: 'bg-red-50',
    pendingIconTextClass: 'text-red-600',
    pendingHoverBorderClass: 'hover:border-red-500',
    collectedCardClass: 'bg-red-50 border-2 border-red-500',
    collectedIconClass: 'bg-red-600 text-white',
    collectedStatusClass: 'text-red-700',
    collectedTitleClass: 'text-light-on-surface',
  },
];

export const DEFAULT_STAMPS: Record<StampId, boolean> = {
  welcome: true,
  green: true,
  blue: false,
  red: false,
};

export const DETAIL_SCREEN_TO_ZONE: Partial<Record<ScreenRoute, DetailZoneKey>> = {
  'zone-green': 'green',
  'zone-red': 'red',
  'zone-blue': 'blue',
  'zone-hurest': 'hurest',
  'zone-kingdom': 'kingdom',
  'zone-pet': 'pet',
};
