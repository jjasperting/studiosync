import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastProvider';
import PageHeader from '../components/PageHeader';
import SearchAndFilters, { FilterConfig, DateRangeFilterConfig } from '../components/SearchAndFilters';
import ClassCard from '../components/ClassCard';
import { ClassType } from '../data/types';

const CLASS_TYPES: ClassType[] = ['Yoga', 'Hot Yoga', 'Pilates', 'Spin', 'Barre'];

export default function MemberMyClassesPage() {
  const { classes, enrollments, currentMemberId, withdrawMember, followInstructor, unfollowInstructor, members } = useAppContext();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const currentMember = members.find(m => m.id === currentMemberId);

  const filters: FilterConfig[] = [
    { key: 'status', label: 'All Statuses', options: [{ value: 'Enrolled', label: 'Enrolled' }, { value: 'Waitlisted', label: 'Waitlisted' }, { value: 'Withdrawn', label: 'Withdrawn' }, { value: 'Cancelled', label: 'Cancelled' }] },
    { key: 'classType', label: 'All Types', options: CLASS_TYPES.map(t => ({ value: t, label: t })) },
    { key: 'room', label: 'All Rooms', options: [{ value: 'Room A', label: 'Room A' }, { value: 'Room B', label: 'Room B' }] },
  ];

  const dateRangeFilters: DateRangeFilterConfig[] = [
    { keyFrom: 'dateFrom', keyTo: 'dateTo', label: 'Schedule' },
  ];

  const myEnrollments = useMemo(() => {
    return enrollments
      .filter(e => e.memberId === currentMemberId)
      .map(e => {
        const cls = classes.find(c => c.id === e.classId);
        return { enrollment: e, cls: cls! };
      })
      .filter(item => {
        if (!item.cls) return false;
        if (search && !item.cls.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (filterValues.status && item.enrollment.status !== filterValues.status) return false;
        if (filterValues.classType && item.cls.classType !== filterValues.classType) return false;
        if (filterValues.room && item.cls.room !== filterValues.room) return false;
        if (filterValues.dateFrom && item.cls.date < filterValues.dateFrom) return false;
        if (filterValues.dateTo && item.cls.date > filterValues.dateTo) return false;
        return true;
      })
      .sort((a, b) => a.cls.date.localeCompare(b.cls.date) || a.cls.startTime.localeCompare(b.cls.startTime));
  }, [enrollments, classes, currentMemberId, search, filterValues]);

  const handleWithdraw = (classId: string, cls: any) => {
    withdrawMember(classId, currentMemberId);
    if (cls.waitlistCount > 0) {
      showToast('Spot opened. Next waitlisted member would be notified via SMS.');
    } else {
      showToast('Withdrawn from class.');
    }
  };

  const isFollowing = (instructorId: string) => {
    return currentMember?.notificationPrefs.instructorIds.includes(instructorId) ?? false;
  };

  return (
    <div>
      <PageHeader
        title="My Classes"
        description="View and manage classes you've joined."
      />

      <SearchAndFilters
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search classes…"
        filters={filters}
        filterValues={filterValues}
        onFilterChange={(k, v) => setFilterValues(prev => ({ ...prev, [k]: v }))}
        dateRangeFilters={dateRangeFilters}
      />

      {myEnrollments.length === 0 ? (
        <div className="empty-state">No classes yet. Find and enroll in classes to get started.</div>
      ) : (
        <div className="card-grid">
          {myEnrollments.map(({ enrollment, cls }) => (
            <ClassCard
              key={`${cls.id}-${enrollment.status}`}
              cls={cls}
              variant="member-my"
              enrollmentStatus={enrollment.status}
              onWithdraw={() => handleWithdraw(cls.id, cls)}
              isFollowingInstructor={isFollowing(cls.instructorId)}
              onFollowInstructor={() => { followInstructor(currentMemberId, cls.instructorId); showToast(`Following ${cls.instructorName}`); }}
              onUnfollowInstructor={() => { unfollowInstructor(currentMemberId, cls.instructorId); showToast(`Unfollowed ${cls.instructorName}`); }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
