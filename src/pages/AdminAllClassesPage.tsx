import React, { useState, useMemo } from 'react';
import { Download } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastProvider';
import PageHeader from '../components/PageHeader';
import SearchAndFilters, { FilterConfig, DateRangeFilterConfig } from '../components/SearchAndFilters';
import ClassCard from '../components/ClassCard';
import Modal from '../components/Modal';
import { downloadCSV } from '../utils/csv';
import { ClassType } from '../data/types';

const CLASS_TYPES: ClassType[] = ['Yoga', 'Hot Yoga', 'Pilates', 'Spin', 'Barre'];

export default function AdminAllClassesPage() {
  const { classes, members } = useAppContext();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [rosterClass, setRosterClass] = useState<typeof classes[0] | null>(null);

  const instructorOptions = useMemo(() => {
    const names = [...new Set(classes.map(c => c.instructorName))];
    return names.map(n => ({ value: n, label: n }));
  }, [classes]);

  const filters: FilterConfig[] = [
    { key: 'classType', label: 'All Types', options: CLASS_TYPES.map(t => ({ value: t, label: t })) },
    { key: 'instructor', label: 'All Instructors', options: instructorOptions },
    { key: 'status', label: 'All Statuses', options: [{ value: 'Scheduled', label: 'Scheduled' }, { value: 'Cancelled', label: 'Cancelled' }, { value: 'Rescheduled', label: 'Rescheduled' }] },
    { key: 'room', label: 'All Rooms', options: [{ value: 'Room A', label: 'Room A' }, { value: 'Room B', label: 'Room B' }] },
  ];

  const dateRangeFilters: DateRangeFilterConfig[] = [
    { keyFrom: 'dateFrom', keyTo: 'dateTo', label: 'Schedule' },
  ];

  const filteredClasses = useMemo(() => {
    return classes
      .filter(c => {
        if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (filterValues.classType && c.classType !== filterValues.classType) return false;
        if (filterValues.instructor && c.instructorName !== filterValues.instructor) return false;
        if (filterValues.status && c.status !== filterValues.status) return false;
        if (filterValues.room && c.room !== filterValues.room) return false;
        if (filterValues.dateFrom && c.date < filterValues.dateFrom) return false;
        if (filterValues.dateTo && c.date > filterValues.dateTo) return false;
        return true;
      })
      .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
  }, [classes, search, filterValues]);

  const handleDownload = () => {
    downloadCSV(filteredClasses);
    showToast('CSV downloaded');
  };

  // Reporting data
  const reportData = useMemo(() => {
    const thisMonth = classes.filter(c => c.status !== 'Cancelled');
    const byInstructor: Record<string, { classes: number; attendance: number }> = {};
    thisMonth.forEach(c => {
      if (!byInstructor[c.instructorName]) byInstructor[c.instructorName] = { classes: 0, attendance: 0 };
      byInstructor[c.instructorName].classes++;
      byInstructor[c.instructorName].attendance += c.enrolledCount;
    });
    return {
      total: thisMonth.length,
      byInstructor,
      totalAttendance: thisMonth.reduce((acc, c) => acc + c.enrolledCount, 0),
    };
  }, [classes]);

  return (
    <div>
      <PageHeader
        title="All Classes"
        description="View the full class schedule. Download reports and view rosters."
        action={<button className="btn btn-primary" onClick={handleDownload}><Download size={16} /> Download CSV</button>}
      />

      {/* Reporting panel */}
      <div className="report-panel" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="report-stat">
          <div className="report-stat-value">{reportData.total}</div>
          <div className="report-stat-label">Total Classes</div>
        </div>
        <div className="report-stat">
          <div className="report-stat-value">{reportData.totalAttendance}</div>
          <div className="report-stat-label">Total Enrolled</div>
        </div>
      </div>

      <SearchAndFilters
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search classes…"
        filters={filters}
        filterValues={filterValues}
        onFilterChange={(k, v) => setFilterValues(prev => ({ ...prev, [k]: v }))}
        dateRangeFilters={dateRangeFilters}
        noWrap
      />

      {filteredClasses.length === 0 ? (
        <div className="empty-state">No classes found</div>
      ) : (
        <div className="card-grid">
          {filteredClasses.map(cls => (
            <ClassCard
              key={cls.id}
              cls={cls}
              variant="admin"
              onViewRoster={() => setRosterClass(cls)}
            />
          ))}
        </div>
      )}

      {/* Roster Modal */}
      {rosterClass && (
        <Modal title={`Roster — ${rosterClass.title}`} onClose={() => setRosterClass(null)}>
          <div className="card-meta" style={{ marginBottom: 'var(--space-md)' }}>
            <span className="card-meta-item">Instructor: {rosterClass.instructorName}</span>
            <span className="card-meta-item">Room: {rosterClass.room}</span>
            <span className="card-meta-item">Status: {rosterClass.status}</span>
          </div>
          <div className="roster-counts">
            <div className="roster-count">
              <div className="roster-count-value">{rosterClass.enrolledCount}</div>
              <div className="roster-count-label">Enrolled</div>
            </div>
            <div className="roster-count">
              <div className="roster-count-value">{rosterClass.waitlistCount}</div>
              <div className="roster-count-label">Waitlisted</div>
            </div>
            <div className="roster-count">
              <div className="roster-count-value">{rosterClass.capacity}</div>
              <div className="roster-count-label">Capacity</div>
            </div>
          </div>
          <div className="roster-section">
            <h3>Enrolled Members</h3>
            {rosterClass.enrolledMemberIds.length === 0 ? (
              <p className="text-muted">No enrolled members</p>
            ) : (
              <ul className="roster-list">
                {rosterClass.enrolledMemberIds.map(mId => {
                  const m = members.find(mem => mem.id === mId);
                  return <li key={mId}>{m?.name || mId}</li>;
                })}
              </ul>
            )}
          </div>
          <div className="roster-section">
            <h3>Waitlisted Members</h3>
            {rosterClass.waitlistedMemberIds.length === 0 ? (
              <p className="text-muted">No waitlisted members</p>
            ) : (
              <ul className="roster-list">
                {rosterClass.waitlistedMemberIds.map(mId => {
                  const m = members.find(mem => mem.id === mId);
                  return <li key={mId}>{m?.name || mId}</li>;
                })}
              </ul>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
