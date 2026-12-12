export const UserRole = {
  CUSTOMER: 'customer',
  MODERATOR: 'moderator',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const Gender = {
  MALE: 'male',
  FEMALE: 'female',
} as const;
export type Gender = (typeof Gender)[keyof typeof Gender];

export const MaritalStatus = {
  NEVER_MARRIED: 'never_married',
  MARRIED: 'married',
  DIVORCED: 'divorced',
  WIDOWED: 'widowed',
  SEPARATED: 'separated',
} as const;
export type MaritalStatus = (typeof MaritalStatus)[keyof typeof MaritalStatus];

export const AccountStatus = {
  PENDING: 'pending',
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  DEACTIVATED: 'deactivated',
  BANNED: 'banned',
} as const;
export type AccountStatus = (typeof AccountStatus)[keyof typeof AccountStatus];

export const EducationLevel = {
  SSC: 'ssc',
  HSC: 'hsc',
  DIPLOMA: 'diploma',
  BACHELORS: 'bachelors',
  MASTERS: 'masters',
  PHD: 'phd',
  ISLAMIC_EDUCATION: 'islamic_education',
  OTHER: 'other',
} as const;
export type EducationLevel = (typeof EducationLevel)[keyof typeof EducationLevel];

export const InterestStatus = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  DECLINED: 'declined',
  WITHDRAWN: 'withdrawn',
} as const;
export type InterestStatus = (typeof InterestStatus)[keyof typeof InterestStatus];

export const ProfileVisibility = {
  PUBLIC: 'public',
  REGISTERED_ONLY: 'registered_only',
  PRIVATE: 'private',
} as const;
export type ProfileVisibility = (typeof ProfileVisibility)[keyof typeof ProfileVisibility];

export interface User {
  id: string;
  _id?: string;
  name: string;
  username?: string;
  email: string;
  phone?: string;
  gender?: Gender;
  role: UserRole;
  accountStatus: AccountStatus;
  isEmailVerified?: boolean;
  isPhoneVerified?: boolean;
  contactCredits?: number;
  createdAt?: string;
}

export interface ProfilePhoto {
  url: string;
  key?: string;
  isProfilePhoto: boolean;
  blurPhoto?: boolean;
  uploadedAt?: string;
}

export interface Profile {
  _id: string;
  biodataId?: string;
  user: string | User;
  displayName: string;
  dateOfBirth: string;
  gender: Gender;
  upazila: string;
  currentUpazila?: string;
  educationMedium?: string;
  religiousQualifications?: string[];
  occupationCategory?: string;
  fiqh?: string;
  specialCategories?: string[];
  education?: EducationLevel;
  educationDetail?: string;
  occupation?: string;
  maritalStatus: MaritalStatus;
  height?: { feet: number; inches: number };
  weight?: number;
  skinTone?: string;
  familyInfo?: {
    fatherOccupation?: string;
    motherOccupation?: string;
    siblings?: number;
    familyType?: string;
    financialStatus?: string;
  };
  religiousInfo?: {
    religion: string;
    religiousness?: string;
    praysFiveTimes?: boolean;
    canReciteQuran?: boolean;
    wearsHijab?: boolean;
    wearsNiqab?: boolean;
    maintainsMahram?: boolean;
    hasBeard?: boolean;
    clothesAboveAnkle?: boolean;
  };
  lifestyle?: {
    smoking: boolean;
    diet?: string;
    monthlyIncome?: string;
    willKeepWifeInPurdah?: boolean;
    livingArrangement?: string;
    studyAfterMarriage?: boolean | string;
    jobAfterMarriage?: boolean | string;
    canCook?: boolean;
  };
  bio?: string;
  photos?: ProfilePhoto[];
  photoPrivacy?: 'public' | 'registered_only' | 'on_interest_accepted' | 'hidden';
  preferences?: {
    minAge?: number;
    maxAge?: number;
    preferredUpazilas?: string[];
    preferredEducation?: EducationLevel[];
    preferredMaritalStatus?: MaritalStatus[];
  };
  visibility: ProfileVisibility;
  isComplete: boolean;
  completionPercentage: number;
  viewCount?: number;
  isApproved: boolean;
  age?: number;
  createdAt?: string;
}

export interface ProfileInsights {
  viewCount: number;
  shortlistedCount: number;
  interestsReceivedCount: number;
  interestsSentCount: number;
  completionPercentage: number;
  isApproved: boolean;
  visibility: ProfileVisibility;
}

export interface ShortlistItem {
  _id: string;
  biodataId?: string;
  displayName: string;
  gender: Gender;
  upazila: string;
  education?: EducationLevel;
  educationDetail?: string;
  occupation?: string;
  maritalStatus: MaritalStatus;
  dateOfBirth: string;
  age?: number;
  height?: { feet: number; inches: number };
  photos?: ProfilePhoto[];
  shortlistedAt: string;
  shortlistNote?: string;
}

export interface CreditPackage {
  id: string;
  title: string;
  credits: number;
  priceBDT: number;
  popular?: boolean;
  savings?: string;
}

export interface CreditTransaction {
  _id: string;
  user?: string | User;
  type: 'purchase' | 'spend' | 'bonus';
  credits: number;
  amountBDT: number;
  paymentMethod: string;
  senderPhone?: string;
  trxId?: string;
  packageTitle?: string;
  status: 'pending' | 'completed' | 'rejected';
  reviewNote?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Interest {
  _id: string;
  sender: User | string;
  receiver: User | string;
  status: InterestStatus;
  message?: string;
  respondedAt?: string;
  createdAt: string;
}

export interface Notification {
  data?:{url?:string;category?:string};
  _id: string;
  recipient: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  errors?: Array<{ field?: string; message: string }>;
}

export interface AnnouncementItem {
  _id: string;
  title: string;
  content: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  targetAudience: 'all' | 'customer' | 'unregistered';
  isActive: boolean;
  isPinned: boolean;
  startsAt?: string;
  expiresAt?: string;
  createdBy: { _id: string; name: string; email: string } | string;
  updatedBy?: { _id: string; name: string; email: string } | string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteContentItem {
  _id: string;
  slug: string;
  title: string;
  content: string;
  isPublished: boolean;
  version: number;
  metaDescription?: string;
  updatedBy?: { _id: string; name: string; email: string } | string;
  updatedAt: string;
}

export interface PlatformSettings {
  _id?: string;
  key: string;
  siteName: string;
  siteTagline: string;
  contactEmail: string;
  contactPhone: string;
  supportWhatsApp: string;
  officeAddress?: string;
  facebookUrl?: string;
  youtubeUrl?: string;
  telegramUrl?: string;
  registrationOpen: boolean;
  requireBiodataApproval: boolean;
  maintenanceMode: boolean;
  maintenanceNotice?: string;
  showDemoProfiles?: boolean;
  allowedUpazilas: string[];
  maxPhotosPerUser: number;
  allowProfilePhotos?: boolean;
  freeWelcomeCredits?: number;
  dailyInterestLimit?: number;
  contactCreditCost: number;
  bkashNumber?: string;
  bkashType?: string;
  nagadNumber?: string;
  nagadType?: string;
  rocketNumber?: string;
  rocketType?: string;
  paymentInstructions?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  enableAdminEmailAlerts?: boolean;
  enableNewReportAlerts?: boolean;
  updatedBy?: { _id: string; name: string; email: string };
  updatedAt?: string;
}

export interface AdminPackageItem {
  _id: string;
  packageId: string;
  title: string;
  credits: number;
  priceBDT: number;
  savings?: string;
  badge?: string;
  features?: string[];
  isActive: boolean;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SuccessStoryItem {
  _id: string;
  groomName: string;
  brideName: string;
  groomBiodataId?: string;
  brideBiodataId?: string;
  marriageDate: string;
  upazila: string;
  story: string;
  isPublished: boolean;
  sortOrder: number;
  createdBy?: { _id: string; name: string; email: string };
  createdAt?: string;
}

export interface SupportMessageItem {
 user?:string;
 replies?:Array<{role:'customer'|'staff';message:string;createdAt:string}>;
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'pending' | 'in_progress' | 'resolved';
  adminNote?: string;
  resolvedBy?: { _id: string; name: string; email: string };
  resolvedAt?: string;
  createdAt: string;
}

export interface BlacklistItem {
  _id: string;
  type: 'phone' | 'email';
  value: string;
  reason: string;
  addedBy?: { _id: string; name: string; email: string };
  createdAt: string;
}

export interface UpazilaAnalyticsItem {
  key: string;
  nameBn: string;
  total: number;
  male: number;
  female: number;
  approved: number;
  pending: number;
}

export interface AdminInterestItem {
  _id: string;
  sender: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    accountStatus: string;
  };
  recipient: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
    accountStatus: string;
  };
  status: InterestStatus;
  message?: string;
  respondedAt?: string;
  createdAt: string;
}

export interface AdminStaffUser {
  _id: string;
  id?: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  accountStatus: AccountStatus;
  isEmailVerified: boolean;
  lastLogin?: string;
  createdAt: string;
}

export interface CouponItem {
  _id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minPurchaseBDT?: number;
  maxDiscountBDT?: number;
  validUntil?: string;
  usageLimit?: number;
  usedCount: number;
  isActive: boolean;
  createdBy?: { _id: string; name: string; email: string };
  createdAt: string;
}

export interface CouponValidationResult {
  isValid: boolean;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  discountAmount: number;
  originalAmount: number;
  finalAmount: number;
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  type: 'registration' | 'biodata' | 'payment' | 'interest' | 'contact' | 'admin';
  title: string;
  description: string;
  status?: string;
}

export interface User360Data {
  user: User;
  profile?: any;
  application?: any;
  timeline: TimelineEvent[];
  stats: {
    credits: number;
    transactionsCount: number;
    interestsSentCount: number;
    interestsReceivedCount: number;
    contactGrantsCount: number;
  };
}

export interface SystemHealthData {
  server: {
    uptimeSeconds: number;
    uptimeFormatted: string;
    nodeVersion: string;
    platform: string;
    arch: string;
    pid: number;
    environment: string;
    timestamp: string;
  };
  memory: {
    rssMB: number;
    heapTotalMB: number;
    heapUsedMB: number;
    externalMB: number;
  };
  database: {
    status: string;
    readyState: number;
    name: string;
    host: string;
    pingMs: number;
  };
  counts: {
    users: number;
    profiles: number;
    transactions: number;
    coupons: number;
    auditLogs: number;
    supportMessages: number;
    successStories: number;
  };
}
