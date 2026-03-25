import { Member } from './types';

export const seedMembers: Member[] = [
  {
    id: 'mem-1', name: 'Olivia Martinez', email: 'olivia@email.com', phone: '+1 (555) 301-0001',
    role: 'Member', status: 'Active', dateAdded: '2025-12-01',
    notificationPrefs: { classTypes: ['Yoga', 'Pilates'], instructorIds: ['inst-1', 'inst-3'], instantAlerts: true, weeklySummary: true },
  },
  {
    id: 'mem-2', name: 'Ethan Brooks', email: 'ethan@email.com', phone: '+1 (555) 301-0002',
    role: 'Member', status: 'Active', dateAdded: '2025-12-10',
    notificationPrefs: { classTypes: ['Spin'], instructorIds: ['inst-2'], instantAlerts: true, weeklySummary: false },
  },
  {
    id: 'mem-3', name: 'Isabella Nguyen', email: 'isabella@email.com', phone: '+1 (555) 301-0003',
    role: 'Member', status: 'Active', dateAdded: '2026-01-05',
    notificationPrefs: { classTypes: ['Hot Yoga', 'Yoga'], instructorIds: ['inst-1', 'inst-4'], instantAlerts: true, weeklySummary: true },
  },
  {
    id: 'mem-4', name: 'Lucas Davis', email: 'lucas@email.com', phone: '+1 (555) 301-0004',
    role: 'Member', status: 'Active', dateAdded: '2026-01-12',
    notificationPrefs: { classTypes: ['Barre', 'Pilates'], instructorIds: ['inst-5', 'inst-3'], instantAlerts: false, weeklySummary: true },
  },
  {
    id: 'mem-5', name: 'Mia Johnson', email: 'mia@email.com', phone: '+1 (555) 301-0005',
    role: 'Member', status: 'Active', dateAdded: '2026-01-20',
    notificationPrefs: { classTypes: ['Yoga'], instructorIds: ['inst-1'], instantAlerts: true, weeklySummary: false },
  },
  {
    id: 'mem-6', name: 'Aiden Wilson', email: 'aiden@email.com', phone: '+1 (555) 301-0006',
    role: 'Member', status: 'Active', dateAdded: '2026-02-01',
    notificationPrefs: { classTypes: ['Spin', 'Hot Yoga'], instructorIds: ['inst-2', 'inst-4'], instantAlerts: true, weeklySummary: true },
  },
  {
    id: 'mem-7', name: 'Charlotte Lee', email: 'charlotte@email.com', phone: '+1 (555) 301-0007',
    role: 'Member', status: 'Active', dateAdded: '2026-02-10',
    notificationPrefs: { classTypes: ['Pilates', 'Barre'], instructorIds: ['inst-3'], instantAlerts: false, weeklySummary: true },
  },
  {
    id: 'mem-8', name: 'Benjamin Harris', email: 'benjamin@email.com', phone: '+1 (555) 301-0008',
    role: 'Member', status: 'Inactive', dateAdded: '2025-11-15',
    notificationPrefs: { classTypes: [], instructorIds: [], instantAlerts: false, weeklySummary: false },
  },
  {
    id: 'mem-9', name: 'Amelia Clark', email: 'amelia@email.com', phone: '+1 (555) 301-0009',
    role: 'Member', status: 'Invited', dateAdded: '2026-03-18',
    notificationPrefs: { classTypes: [], instructorIds: [], instantAlerts: true, weeklySummary: true },
  },
  {
    id: 'mem-10', name: 'Henry Walker', email: 'henry@email.com', phone: '+1 (555) 301-0010',
    role: 'Member', status: 'Active', dateAdded: '2026-02-28',
    notificationPrefs: { classTypes: ['Yoga', 'Spin', 'Barre'], instructorIds: ['inst-1', 'inst-2', 'inst-5'], instantAlerts: true, weeklySummary: true },
  },
  {
    id: 'mem-11', name: 'Harper Robinson', email: 'harper@email.com', phone: '+1 (555) 301-0011',
    role: 'Member', status: 'Active', dateAdded: '2026-03-05',
    notificationPrefs: { classTypes: ['Hot Yoga'], instructorIds: ['inst-4'], instantAlerts: true, weeklySummary: false },
  },
  {
    id: 'mem-12', name: 'Jack Turner', email: 'jack@email.com', phone: '+1 (555) 301-0012',
    role: 'Member', status: 'Invited', dateAdded: '2026-03-22',
    notificationPrefs: { classTypes: [], instructorIds: [], instantAlerts: true, weeklySummary: true },
  },
];
