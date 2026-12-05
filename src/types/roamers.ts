export type ScreenId =
  | 'citizen-login'
  | 'citizen-home'
  | 'citizen-camera'
  | 'citizen-rewards'
  | 'citizen-detail'
  | 'citizen-profile'
  | 'official-login'
  | 'official-queue'
  | 'official-verify'
  | 'official-profile';

export type IssueCategory =
  | 'Pothole'
  | 'Broken Road'
  | 'Waterlogging'
  | 'Streetlight Out'
  | 'Road Debris';

export type ReportStatus = 'verified' | 'pending' | 'rejected';

export interface RoadReport {
  id: string;
  code: string; // e.g. "#RMR-4821"
  category: IssueCategory;
  location: string;
  shortLocation: string;
  coordinates: string;
  lat: number;
  lng: number;
  distanceKm: number;
  status: ReportStatus;
  rewardAmount: number | null; // null if pending, 0 if rejected, 1-10 if verified
  estimatedReward: string; // e.g. "₹3–₹8"
  citizenName: string;
  citizenNote: string;
  officialName: string | null;
  officialNote: string | null;
  timestampLabel: string;
  shortDateLabel: string;
  photoUrl: string;
  mapPinX: number; // 0-100 percentage for SVG pin
  mapPinY: number; // 0-100 percentage for SVG pin
  isSubmitted?: boolean;
}

export interface CitizenAccount {
  name: string;
  handle: string;
  city: string;
  phone: string;
  upiId: string;
  avatarUrl: string;
  baseReportsCount: number;
  baseVerifiedCount: number;
  baseEarnedAmount: number;
  settings: {
    autoTagGps: boolean;
    googleMapsOverlay: boolean;
    dispatchAlerts: boolean;
    payoutAlerts: boolean;
  };
}

export interface OfficialAccount {
  idCode: string;
  name: string;
  badgeCode: string;
  zoneLabel: string;
  dispatchRadius: string;
  phone: string;
  avatarUrl: string;
  baseVerifiedCount: number;
  baseRejectedCount: number;
  passcodeLastUpdated: string;
  settings: {
    onDutyAlerts: boolean;
    onSiteGpsLock: boolean;
    googleMapsNav: boolean;
  };
}

export interface DraftCapture {
  photoUrl: string;
  category: IssueCategory;
  location: string;
  shortLocation: string;
  coordinates: string;
  lat: number;
  lng: number;
  mapPinX: number;
  mapPinY: number;
  citizenNote: string;
}
