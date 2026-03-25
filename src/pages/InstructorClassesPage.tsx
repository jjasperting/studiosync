import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastProvider';
import PageHeader from '../components/PageHeader';
import SearchAndFilters, { FilterConfig, DateRangeFilterConfig } from '../components/SearchAndFilters';
import ClassCard from '../components/ClassCard';
import Modal from '../components/Modal';
import TimeSlotPicker from '../components/TimeSlotPicker';
import { StudioClass, ClassType } from '../data/types';

const CLASS_TYPES: ClassType[] = ['Yoga', 'Hot Yoga', 'Pilates', 'Spin', 'Barre'];
const CURRENT_INSTRUCTOR_ID = 'inst-1'; // Simulated

export default function InstructorClassesPage() {
  const { classes, addClass, updateClass, cancelClass, reassignClass, members } = useAppContext();
  const { showToast } = useToast();
  const { users } = useAppContext();
  const instructors = users.filter(u => u.role === 'Instructor' && u.status === 'Active');

  const [search, setSearch] = useState('');
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  // Modals
  const [showCreate, setShowCreate] = useState(false);
  const [editClass, setEditClass] = useState<StudioClass | null>(null);
  const [reassignClassId, setReassignClassId] = useState<string | null>(null);
  const [reassignInstructorId, setReassignInstructorId] = useState('');
  const [viewAttendeesClass, setViewAttendeesClass] = useState<StudioClass | null>(null);

  // Create/Edit form
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formType, setFormType] = useState<ClassType>('Yoga');
  const [formCapacity, setFormCapacity] = useState(15);
  const [formDate, setFormDate] = useState<string | null>(null);
  const [formTime, setFormTime] = useState<string | null>(null);
  const [formRoom, setFormRoom] = useState<string | null>(null);

  const filters: FilterConfig[] = [
    { key: 'classType', label: 'All Types', options: CLASS_TYPES.map(t => ({ value: t, label: t })) },
    { key: 'status', label: 'All Statuses', options: [{ value: 'Scheduled', label: 'Scheduled' }, { value: 'Cancelled', label: 'Cancelled' }, { value: 'Rescheduled', label: 'Rescheduled' }] },
    { key: 'room', label: 'All Rooms', options: [{ value: 'Room A', label: 'Room A' }, { value: 'Room B', label: 'Room B' }] },
  ];

  const dateRangeFilters: DateRangeFilterConfig[] = [
    { keyFrom: 'dateFrom', keyTo: 'dateTo', label: 'Schedule' },
  ];

  const myClasses = useMemo(() => {
    return classes
      .filter(c => c.instructorId === CURRENT_INSTRUCTOR_ID)
      .filter(c => {
        if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (filterValues.classType && c.classType !== filterValues.classType) return false;
        if (filterValues.status && c.status !== filterValues.status) return false;
        if (filterValues.room && c.room !== filterValues.room) return false;
        if (filterValues.dateFrom && c.date < filterValues.dateFrom) return false;
        if (filterValues.dateTo && c.date > filterValues.dateTo) return false;
        return true;
      })
      .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
  }, [classes, search, filterValues]);

  const openCreate = () => {
    setFormTitle(''); setFormDesc(''); setFormType('Yoga'); setFormCapacity(15);
    setFormDate(null); setFormTime(null); setFormRoom(null);
    setShowCreate(true);
  };

  const openEdit = (cls: StudioClass) => {
    setFormTitle(cls.title); setFormDesc(cls.description); setFormType(cls.classType);
    setFormCapacity(cls.capacity); setFormDate(cls.date); setFormTime(cls.startTime); setFormRoom(cls.room);
    setEditClass(cls);
  };

  const handleCreate = () => {
    if (!formTitle || !formDate || !formTime || !formRoom) return;
    const endHour = parseInt(formTime.split(':')[0]) + 1;
    const endTime = `${endHour.toString().padStart(2, '0')}:00`;
    const instructor = instructors.find(i => i.id === CURRENT_INSTRUCTOR_ID) || instructors[0];
    const newClass: StudioClass = {
      id: 'cls-' + Date.now(),
      title: formTitle,
      description: formDesc,
      classType: formType,
      room: formRoom as 'Room A' | 'Room B',
      instructorId: instructor.id,
      instructorName: instructor.name,
      date: formDate,
      startTime: formTime,
      endTime,
      capacity: formCapacity,
      enrolledCount: 0,
      waitlistCount: 0,
      status: 'Scheduled',
      enrolledMemberIds: [],
      waitlistedMemberIds: [],
    };
    addClass(newClass);
    setShowCreate(false);
    showToast('Class created');
  };

  const handleEdit = () => {
    if (!editClass || !formTitle || !formDate || !formTime || !formRoom) return;
    const endHour = parseInt(formTime.split(':')[0]) + 1;
    const endTime = `${endHour.toString().padStart(2, '0')}:00`;
    updateClass({
      ...editClass,
      title: formTitle,
      description: formDesc,
      classType: formType,
      capacity: formCapacity,
      room: formRoom as 'Room A' | 'Room B',
      date: formDate,
      startTime: formTime,
      endTime,
    });
    setEditClass(null);
    showToast('Class updated');
  };

  const handleCancel = (classId: string) => {
    cancelClass(classId);
    showToast('Class cancelled. Members would be notified via SMS.');
  };

  const handleReassign = () => {
    if (!reassignClassId || !reassignInstructorId) return;
    const inst = instructors.find(i => i.id === reassignInstructorId);
    if (!inst) return;
    reassignClass(reassignClassId, inst.id, inst.name);
    setReassignClassId(null);
    showToast('Class reassigned. New instructor would be notified via SMS.');
  };

  const renderClassForm = (isEdit: boolean) => (
    <>
      <div className="form-group">
        <label className="form-label">Class Name</label>
        <input className="form-input" value={formTitle} onChange={e => setFormTitle(e.target.value)} placeholder="e.g. Morning Flow Yoga" />
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" value={formDesc} onChange={e => setFormDesc(e.target.value)} placeholder="Brief description…" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
        <div className="form-group">
          <label className="form-label">Class Type</label>
          <select className="form-select" value={formType} onChange={e => setFormType(e.target.value as ClassType)}>
            {CLASS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Max Capacity</label>
          <input className="form-input" type="number" min={1} max={50} value={formCapacity} onChange={e => setFormCapacity(Number(e.target.value))} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Select Time Slot & Room</label>
        <TimeSlotPicker
          selectedDate={formDate}
          selectedTime={formTime}
          selectedRoom={formRoom}
          onChange={(d, t, r) => { setFormDate(d); setFormTime(t); setFormRoom(r); }}
          excludeClassId={isEdit && editClass ? editClass.id : undefined}
        />
        {formDate && formTime && formRoom && (
          <p style={{ marginTop: 'var(--space-sm)', fontSize: 13, color: 'var(--sage-600)' }}>
            Selected: {formRoom} · {formDate} · {formTime}
          </p>
        )}
      </div>
    </>
  );

  return (
    <div>
      <PageHeader
        title="My Classes"
        description="Create and manage your classes. Schedule against room availability."
        action={<button className="btn btn-primary" onClick={openCreate}><Plus size={16} /> Create Class</button>}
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

      {myClasses.length === 0 ? (
        <div className="empty-state">No classes found</div>
      ) : (
        <div className="card-grid">
          {myClasses.map(cls => (
            <ClassCard
              key={cls.id}
              cls={cls}
              variant="instructor"
              onEdit={() => openEdit(cls)}
              onCancel={() => handleCancel(cls.id)}
              onReassign={() => { setReassignClassId(cls.id); setReassignInstructorId(''); }}
              onViewAttendees={() => setViewAttendeesClass(cls)}
            />
          ))}
        </div>
      )}

      {/* Create Class Modal */}
      {showCreate && (
        <Modal title="Create Class" onClose={() => setShowCreate(false)} wide footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleCreate}>Create Class</button>
          </>
        }>
          {renderClassForm(false)}
        </Modal>
      )}

      {/* Edit Class Modal */}
      {editClass && (
        <Modal title="Edit Class" onClose={() => setEditClass(null)} wide footer={
          <>
            <button className="btn btn-secondary" onClick={() => setEditClass(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleEdit}>Save Changes</button>
          </>
        }>
          {renderClassForm(true)}
        </Modal>
      )}

      {/* Reassign Modal */}
      {reassignClassId && (
        <Modal title="Reassign Instructor" onClose={() => setReassignClassId(null)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setReassignClassId(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleReassign}>Reassign</button>
          </>
        }>
          <div className="form-group">
            <label className="form-label">Select New Instructor</label>
            <select className="form-select" value={reassignInstructorId} onChange={e => setReassignInstructorId(e.target.value)}>
              <option value="">Choose instructor…</option>
              {instructors.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>
        </Modal>
      )}

      {/* View Attendees Modal */}
      {viewAttendeesClass && (
        <Modal title={`Attendees — ${viewAttendeesClass.title}`} onClose={() => setViewAttendeesClass(null)}>
          <div className="roster-counts">
            <div className="roster-count">
              <div className="roster-count-value">{viewAttendeesClass.enrolledCount}</div>
              <div className="roster-count-label">Enrolled</div>
            </div>
            <div className="roster-count">
              <div className="roster-count-value">{viewAttendeesClass.waitlistCount}</div>
              <div className="roster-count-label">Waitlisted</div>
            </div>
            <div className="roster-count">
              <div className="roster-count-value">{viewAttendeesClass.capacity}</div>
              <div className="roster-count-label">Capacity</div>
            </div>
          </div>
          <div className="roster-section">
            <h3>Enrolled Members</h3>
            {viewAttendeesClass.enrolledMemberIds.length === 0 ? (
              <p className="text-muted">No enrolled members</p>
            ) : (
              <ul className="roster-list">
                {viewAttendeesClass.enrolledMemberIds.map(mId => {
                  const m = members.find(mem => mem.id === mId);
                  return <li key={mId}>{m?.name || mId}</li>;
                })}
              </ul>
            )}
          </div>
          <div className="roster-section">
            <h3>Waitlisted Members</h3>
            {viewAttendeesClass.waitlistedMemberIds.length === 0 ? (
              <p className="text-muted">No waitlisted members</p>
            ) : (
              <ul className="roster-list">
                {viewAttendeesClass.waitlistedMemberIds.map(mId => {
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
