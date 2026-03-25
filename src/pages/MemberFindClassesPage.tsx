import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastProvider';
import PageHeader from '../components/PageHeader';
import SearchAndFilters, { FilterConfig, DateRangeFilterConfig } from '../components/SearchAndFilters';
import ClassCard from '../components/ClassCard';
import { ClassType } from '../data/types';

const CLASS_TYPES: ClassType[] = ['Yoga', 'Hot Yoga', 'Pilates', 'Spin', 'Barre'];

export default function MemberFindClassesPage() {
  const { classes, enrollments, currentMemberId, enrollMember, joinWaitlist, followInstructor, unfollowInstructor, members, users } = useAppContext();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const instructorOptions = useMemo(() => {
    const names = [...new Set(classes.map(c => c.instructorName))];
    return names.map(n => ({ value: n, label: n }));
  }, [classes]);

  const filters: FilterConfig[] = [
    { key: 'classType', label: 'All Types', options: CLASS_TYPES.map(t => ({ value: t, label: t })) },
    { key: 'instructor', label: 'All Instructors', options: instructorOptions },
    { key: 'room', label: 'All Rooms', options: [{ value: 'Room A', label: 'Room A' }, { value: 'Room B', label: 'Room B' }] },
  ];

  const dateRangeFilters: DateRangeFilterConfig[] = [
    { keyFrom: 'dateFrom', keyTo: 'dateTo', label: 'Schedule' },
  ];

  const currentMember = members.find(m => m.id === currentMemberId);
  const myEnrollmentClassIds = useMemo(() => {
    return new Set(enrollments.filter(e => e.memberId === currentMemberId && (e.status === 'Enrolled' || e.status === 'Waitlisted')).map(e => e.classId));
  }, [enrollments, currentMemberId]);

  const filteredClasses = useMemo(() => {
    return classes
      .filter(c => {
        if (c.status === 'Cancelled' || c.status === 'Rescheduled') return false;
        if (myEnrollmentClassIds.has(c.id)) return false; // don't show already enrolled
        if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (filterValues.classType && c.classType !== filterValues.classType) return false;
        if (filterValues.instructor && c.instructorName !== filterValues.instructor) return false;
        if (filterValues.room && c.room !== filterValues.room) return false;
        if (filterValues.dateFrom && c.date < filterValues.dateFrom) return false;
        if (filterValues.dateTo && c.date > filterValues.dateTo) return false;
        return true;
      })
      .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
  }, [classes, search, filterValues, myEnrollmentClassIds]);

  const handleEnroll = (classId: string) => {
    enrollMember(classId, currentMemberId);
    showToast('Enrolled. Confirmation would be sent via SMS.');
  };

  const handleJoinWaitlist = (classId: string) => {
    joinWaitlist(classId, currentMemberId);
    showToast('Added to waitlist. Updates would be sent via SMS.');
  };

  const isFollowing = (instructorId: string) => {
    return currentMember?.notificationPrefs.instructorIds.includes(instructorId) ?? false;
  };

  return (
    <div>
      <PageHeader
        title="Find Classes"
        description="Discover upcoming classes. Enroll or join a waitlist."
      />

      <SearchAndFilters
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by class name…"
        filters={filters}
        filterValues={filterValues}
        onFilterChange={(k, v) => setFilterValues(prev => ({ ...prev, [k]: v }))}
        dateRangeFilters={dateRangeFilters}
      />

      {filteredClasses.length === 0 ? (
        <div className="empty-state">No classes available</div>
      ) : (
        <div className="card-grid">
          {filteredClasses.map(cls => (
            <ClassCard
              key={cls.id}
              cls={cls}
              variant="member-find"
              onEnroll={() => handleEnroll(cls.id)}
              onJoinWaitlist={() => handleJoinWaitlist(cls.id)}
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
