export type UserRole = 'Admin' | 'Instructor' | 'Member';
export type UserStatus = 'Active' | 'Inactive' | 'Invited';
export type ClassType = 'Yoga' | 'Hot Yoga' | 'Pilates' | 'Spin' | 'Barre';
export type ClassStatus = 'Scheduled' | 'Cancelled' | 'Rescheduled';
export type EnrollmentStatus = 'Enrolled' | 'Waitlisted' | 'Cancelled' | 'Withdrawn' | 'Rescheduled';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  dateAdded: string;
  photo?: string;
  tagline?: string;
}

export interface NotificationPreferences {
  classTypes: ClassType[];
  instructorIds: string[];
  instantAlerts: boolean;
  weeklySummary: boolean;
}

export interface Member extends User {
  role: 'Member';
  notificationPrefs: NotificationPreferences;
}

export interface StudioClass {
  id: string;
  title: string;
  description: string;
  classType: ClassType;
  room: 'Room A' | 'Room B';
  instructorId: string;
  instructorName: string;
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  enrolledCount: number;
  waitlistCount: number;
  status: ClassStatus;
  enrolledMemberIds: string[];
  waitlistedMemberIds: string[];
}

export interface MemberEnrollment {
  classId: string;
  memberId: string;
  status: EnrollmentStatus;
}
