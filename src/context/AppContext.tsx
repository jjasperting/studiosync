import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, Member, StudioClass, ClassType, MemberEnrollment, NotificationPreferences } from '../data/types';
import { seedInstructors } from '../data/seedInstructors';
import { seedMembers } from '../data/seedMembers';
import { seedClasses } from '../data/seedClasses';

interface AppState {
  users: User[];
  members: Member[];
  classes: StudioClass[];
  enrollments: MemberEnrollment[];
  currentMemberId: string;
  addUser: (user: User) => void;
  updateUserStatus: (userId: string, status: User['status']) => void;
  removeUser: (userId: string) => void;
  addClass: (cls: StudioClass) => void;
  updateClass: (cls: StudioClass) => void;
  cancelClass: (classId: string) => void;
  reassignClass: (classId: string, newInstructorId: string, newInstructorName: string) => void;
  enrollMember: (classId: string, memberId: string) => void;
  joinWaitlist: (classId: string, memberId: string) => void;
  withdrawMember: (classId: string, memberId: string) => void;
  updateNotificationPrefs: (memberId: string, prefs: NotificationPreferences) => void;
  followInstructor: (memberId: string, instructorId: string) => void;
  unfollowInstructor: (memberId: string, instructorId: string) => void;
  toggleClassType: (memberId: string, classType: ClassType) => void;
}

const AppContext = createContext<AppState | null>(null);

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be inside AppProvider');
  return ctx;
}

function buildInitialEnrollments(classes: StudioClass[]): MemberEnrollment[] {
  const enrollments: MemberEnrollment[] = [];
  classes.forEach(cls => {
    cls.enrolledMemberIds.forEach(mId => {
      enrollments.push({ classId: cls.id, memberId: mId, status: cls.status === 'Cancelled' ? 'Cancelled' : 'Enrolled' });
    });
    cls.waitlistedMemberIds.forEach(mId => {
      enrollments.push({ classId: cls.id, memberId: mId, status: 'Waitlisted' });
    });
  });
  return enrollments;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>([...seedInstructors]);
  const [members, setMembers] = useState<Member[]>([...seedMembers]);
  const [classes, setClasses] = useState<StudioClass[]>([...seedClasses]);
  const [enrollments, setEnrollments] = useState<MemberEnrollment[]>(buildInitialEnrollments(seedClasses));
  const currentMemberId = 'mem-1'; // Simulated logged-in member

  const addUser = useCallback((user: User) => {
    if (user.role === 'Member') {
      setMembers(prev => [...prev, user as Member]);
    }
    setUsers(prev => [...prev, user]);
  }, []);

  const updateUserStatus = useCallback((userId: string, status: User['status']) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status } : u));
    setMembers(prev => prev.map(m => m.id === userId ? { ...m, status } : m));
  }, []);

  const removeUser = useCallback((userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    setMembers(prev => prev.filter(m => m.id !== userId));
  }, []);

  const addClass = useCallback((cls: StudioClass) => {
    setClasses(prev => [...prev, cls]);
  }, []);

  const updateClass = useCallback((updated: StudioClass) => {
    setClasses(prev => prev.map(c => c.id === updated.id ? updated : c));
  }, []);

  const cancelClass = useCallback((classId: string) => {
    setClasses(prev => prev.map(c => c.id === classId ? { ...c, status: 'Cancelled' as const } : c));
    setEnrollments(prev => prev.map(e => e.classId === classId && e.status === 'Enrolled' ? { ...e, status: 'Cancelled' as const } : e));
  }, []);

  const reassignClass = useCallback((classId: string, newInstructorId: string, newInstructorName: string) => {
    setClasses(prev => prev.map(c => c.id === classId ? { ...c, instructorId: newInstructorId, instructorName: newInstructorName } : c));
  }, []);

  const enrollMember = useCallback((classId: string, memberId: string) => {
    setClasses(prev => prev.map(c => {
      if (c.id !== classId) return c;
      return { ...c, enrolledCount: c.enrolledCount + 1, enrolledMemberIds: [...c.enrolledMemberIds, memberId] };
    }));
    setEnrollments(prev => [...prev, { classId, memberId, status: 'Enrolled' }]);
  }, []);

  const joinWaitlist = useCallback((classId: string, memberId: string) => {
    setClasses(prev => prev.map(c => {
      if (c.id !== classId) return c;
      return { ...c, waitlistCount: c.waitlistCount + 1, waitlistedMemberIds: [...c.waitlistedMemberIds, memberId] };
    }));
    setEnrollments(prev => [...prev, { classId, memberId, status: 'Waitlisted' }]);
  }, []);

  const withdrawMember = useCallback((classId: string, memberId: string) => {
    setClasses(prev => prev.map(c => {
      if (c.id !== classId) return c;
      return {
        ...c,
        enrolledCount: Math.max(0, c.enrolledCount - 1),
        enrolledMemberIds: c.enrolledMemberIds.filter(id => id !== memberId),
      };
    }));
    setEnrollments(prev => prev.map(e =>
      e.classId === classId && e.memberId === memberId ? { ...e, status: 'Withdrawn' as const } : e
    ));
  }, []);

  const updateNotificationPrefs = useCallback((memberId: string, prefs: NotificationPreferences) => {
    setMembers(prev => prev.map(m => m.id === memberId ? { ...m, notificationPrefs: prefs } : m));
  }, []);

  const followInstructor = useCallback((memberId: string, instructorId: string) => {
    setMembers(prev => prev.map(m => {
      if (m.id !== memberId) return m;
      if (m.notificationPrefs.instructorIds.includes(instructorId)) return m;
      return { ...m, notificationPrefs: { ...m.notificationPrefs, instructorIds: [...m.notificationPrefs.instructorIds, instructorId] } };
    }));
  }, []);

  const unfollowInstructor = useCallback((memberId: string, instructorId: string) => {
    setMembers(prev => prev.map(m => {
      if (m.id !== memberId) return m;
      return { ...m, notificationPrefs: { ...m.notificationPrefs, instructorIds: m.notificationPrefs.instructorIds.filter(id => id !== instructorId) } };
    }));
  }, []);

  const toggleClassType = useCallback((memberId: string, classType: ClassType) => {
    setMembers(prev => prev.map(m => {
      if (m.id !== memberId) return m;
      const types = m.notificationPrefs.classTypes.includes(classType)
        ? m.notificationPrefs.classTypes.filter(t => t !== classType)
        : [...m.notificationPrefs.classTypes, classType];
      return { ...m, notificationPrefs: { ...m.notificationPrefs, classTypes: types } };
    }));
  }, []);

  return (
    <AppContext.Provider value={{
      users: [...users, ...members.filter(m => !users.find(u => u.id === m.id))],
      members,
      classes,
      enrollments,
      currentMemberId,
      addUser,
      updateUserStatus,
      removeUser,
      addClass,
      updateClass,
      cancelClass,
      reassignClass,
      enrollMember,
      joinWaitlist,
      withdrawMember,
      updateNotificationPrefs,
      followInstructor,
      unfollowInstructor,
      toggleClassType,
    }}>
      {children}
    </AppContext.Provider>
  );
}
