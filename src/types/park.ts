export type CompanionId = 'family' | 'friends' | 'pet' | 'alone';
export type DurationId = '30m' | '1h' | '2h';
export type ZoneKey = 'green' | 'blue' | 'red' | 'hurest' | 'kingdom' | 'pet' | 'welcome';
export type DetailZoneKey = 'green' | 'blue' | 'red' | 'hurest' | 'kingdom' | 'pet';
export type ZoneCategory = 'zoo' | 'rest' | 'pet';
export type FilterCategory = 'all' | ZoneCategory;
export type StampId = 'welcome' | 'green' | 'blue' | 'red';

export type ScreenRoute =
  | 'splash'
  | 'companion'
  | 'duration'
  | 'recommended'
  | 'map'
  | 'rules'
  | 'stamp-tour'
  | 'zone-green'
  | 'zone-red'
  | 'zone-blue'
  | 'zone-hurest'
  | 'zone-kingdom'
  | 'zone-pet';

export interface CompanionOption {
  id: CompanionId;
  title: string;
  subtitle: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
}

export interface DurationOption {
  id: DurationId;
  title: string;
  subtitle: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
}

export interface CourseRecommendation {
  title: string;
  desc: string;
  path: string;
  order: ZoneKey[];
}

export interface ZoneScheduleItem {
  title: string;
  location: string;
  badgeText: string;
  badgeBgClass: string;
  badgeTextClass: string;
}

export interface ZoneFacilityItem {
  icon: string;
  iconColorClass: string;
  label: string;
}

export interface ZoneInfo {
  key: ZoneKey;
  title: string;
  badge: string;
  badgeBgClass: string;
  desc: string;
  cat: ZoneCategory;
  targetScreen: ScreenRoute;
}

export interface ZoneDetailConfig {
  key: DetailZoneKey;
  title: string;
  headerBadge: string;
  headerBadgeBgClass: string;
  headerBadgeTextClass: string;
  heroBgClass: string;
  heroIconColorClass: string;
  heroIcon: string;
  heroSubtitle: string;
  description: string;
  sectionTitle: string;
  schedules: ZoneScheduleItem[];
  facilities: ZoneFacilityItem[];
}

export interface StampZoneMeta {
  id: StampId;
  title: string;
  pendingIconBgClass: string;
  pendingIconTextClass: string;
  pendingHoverBorderClass: string;
  collectedCardClass: string;
  collectedIconClass: string;
  collectedStatusClass: string;
  collectedTitleClass: string;
}
