import { StudioClass } from './types';

export const seedClasses: StudioClass[] = [
  {
    id: 'cls-1', title: 'Morning Flow Yoga', description: 'A gentle morning vinyasa to start your day with intention and movement.',
    classType: 'Yoga', room: 'Room A', instructorId: 'inst-1', instructorName: 'Maya Chen',
    date: '2026-03-25', startTime: '09:00', endTime: '10:00', capacity: 18, enrolledCount: 14, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-1', 'mem-3', 'mem-5', 'mem-10'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-2', title: 'Power Spin', description: 'High-intensity interval cycling with energizing playlists.',
    classType: 'Spin', room: 'Room B', instructorId: 'inst-2', instructorName: 'James Okafor',
    date: '2026-03-25', startTime: '10:00', endTime: '11:00', capacity: 12, enrolledCount: 12, waitlistCount: 3,
    status: 'Scheduled', enrolledMemberIds: ['mem-2', 'mem-6', 'mem-10'], waitlistedMemberIds: ['mem-1', 'mem-11', 'mem-7'],
  },
  {
    id: 'cls-3', title: 'Core Pilates', description: 'Strengthen your core and improve posture with controlled movements.',
    classType: 'Pilates', room: 'Room A', instructorId: 'inst-3', instructorName: 'Sofia Reyes',
    date: '2026-03-25', startTime: '11:00', endTime: '12:00', capacity: 15, enrolledCount: 8, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-1', 'mem-4', 'mem-7'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-4', title: 'Hot Yoga Detox', description: 'Heated studio practice focused on deep stretching and detoxification.',
    classType: 'Hot Yoga', room: 'Room B', instructorId: 'inst-4', instructorName: 'Liam Patel',
    date: '2026-03-26', startTime: '09:00', endTime: '10:00', capacity: 16, enrolledCount: 16, waitlistCount: 2,
    status: 'Scheduled', enrolledMemberIds: ['mem-3', 'mem-6', 'mem-11'], waitlistedMemberIds: ['mem-5', 'mem-10'],
  },
  {
    id: 'cls-5', title: 'Barre Basics', description: 'Ballet-inspired workout targeting thighs, arms, and core.',
    classType: 'Barre', room: 'Room A', instructorId: 'inst-5', instructorName: 'Ava Thompson',
    date: '2026-03-26', startTime: '14:00', endTime: '15:00', capacity: 14, enrolledCount: 6, waitlistCount: 0,
    status: 'Cancelled', enrolledMemberIds: ['mem-4', 'mem-7', 'mem-10'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-6', title: 'Sunset Vinyasa', description: 'End your day with a flowing vinyasa sequence as the sun sets.',
    classType: 'Yoga', room: 'Room A', instructorId: 'inst-1', instructorName: 'Maya Chen',
    date: '2026-03-26', startTime: '18:00', endTime: '19:00', capacity: 18, enrolledCount: 10, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-1', 'mem-5', 'mem-3'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-7', title: 'Spin & Stretch', description: 'A balanced session of cycling followed by deep stretching.',
    classType: 'Spin', room: 'Room B', instructorId: 'inst-2', instructorName: 'James Okafor',
    date: '2026-03-27', startTime: '09:00', endTime: '10:00', capacity: 12, enrolledCount: 5, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-2', 'mem-6'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-8', title: 'Reformer Pilates', description: 'Equipment-based pilates for deeper muscle engagement.',
    classType: 'Pilates', room: 'Room A', instructorId: 'inst-3', instructorName: 'Sofia Reyes',
    date: '2026-03-27', startTime: '11:00', endTime: '12:00', capacity: 10, enrolledCount: 10, waitlistCount: 1,
    status: 'Scheduled', enrolledMemberIds: ['mem-1', 'mem-4', 'mem-7'], waitlistedMemberIds: ['mem-11'],
  },
  {
    id: 'cls-9', title: 'Hot Power Yoga', description: 'Challenging heated practice combining strength and flexibility.',
    classType: 'Hot Yoga', room: 'Room B', instructorId: 'inst-4', instructorName: 'Liam Patel',
    date: '2026-03-27', startTime: '16:00', endTime: '17:00', capacity: 16, enrolledCount: 11, waitlistCount: 0,
    status: 'Rescheduled', enrolledMemberIds: ['mem-3', 'mem-11', 'mem-6'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-10', title: 'Barre Fusion', description: 'Combining barre with elements of yoga and pilates for full-body toning.',
    classType: 'Barre', room: 'Room A', instructorId: 'inst-5', instructorName: 'Ava Thompson',
    date: '2026-03-28', startTime: '10:00', endTime: '11:00', capacity: 14, enrolledCount: 9, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-4', 'mem-7', 'mem-10'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-11', title: 'Gentle Morning Yoga', description: 'Slow and mindful practice perfect for beginners.',
    classType: 'Yoga', room: 'Room A', instructorId: 'inst-1', instructorName: 'Maya Chen',
    date: '2026-03-28', startTime: '09:00', endTime: '10:00', capacity: 20, enrolledCount: 7, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-5', 'mem-1'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-12', title: 'Rhythm Ride', description: 'Beat-driven cycling class choreographed to the music.',
    classType: 'Spin', room: 'Room B', instructorId: 'inst-2', instructorName: 'James Okafor',
    date: '2026-03-28', startTime: '17:00', endTime: '18:00', capacity: 12, enrolledCount: 4, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-2', 'mem-10'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-13', title: 'Deep Stretch Pilates', description: 'Focus on flexibility and lengthening with controlled movements.',
    classType: 'Pilates', room: 'Room A', instructorId: 'inst-3', instructorName: 'Sofia Reyes',
    date: '2026-03-29', startTime: '10:00', endTime: '11:00', capacity: 15, enrolledCount: 3, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-7'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-14', title: 'Candlelight Hot Yoga', description: 'A calming heated practice by candlelight for deep relaxation.',
    classType: 'Hot Yoga', room: 'Room B', instructorId: 'inst-4', instructorName: 'Liam Patel',
    date: '2026-03-29', startTime: '19:00', endTime: '20:00', capacity: 16, enrolledCount: 13, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-3', 'mem-6', 'mem-11'], waitlistedMemberIds: [],
  },
  {
    id: 'cls-15', title: 'Sunrise Spin', description: 'Early-morning energy boost on the bike. Coffee not required.',
    classType: 'Spin', room: 'Room B', instructorId: 'inst-2', instructorName: 'James Okafor',
    date: '2026-03-30', startTime: '09:00', endTime: '10:00', capacity: 12, enrolledCount: 2, waitlistCount: 0,
    status: 'Scheduled', enrolledMemberIds: ['mem-2'], waitlistedMemberIds: [],
  },
];
