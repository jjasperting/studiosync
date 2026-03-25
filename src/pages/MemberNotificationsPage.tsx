import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastProvider';
import PageHeader from '../components/PageHeader';
import InstructorProfileCard from '../components/InstructorProfileCard';
import { ClassType } from '../data/types';

const CLASS_TYPES: ClassType[] = ['Yoga', 'Hot Yoga', 'Pilates', 'Spin', 'Barre'];

export default function MemberNotificationsPage() {
  const { members, currentMemberId, toggleClassType, followInstructor, unfollowInstructor, updateNotificationPrefs, users } = useAppContext();
  const { showToast } = useToast();

  const member = members.find(m => m.id === currentMemberId);
  const instructors = users.filter(u => u.role === 'Instructor' && u.status === 'Active');

  if (!member) return <div className="empty-state">Member not found</div>;

  const prefs = member.notificationPrefs;
  const followedTypes = prefs.classTypes;
  const followedInstructors = prefs.instructorIds;

  const handleToggleType = (type: ClassType) => {
    toggleClassType(currentMemberId, type);
    showToast('Preferences saved');
  };

  const handleToggleInstant = () => {
    updateNotificationPrefs(currentMemberId, { ...prefs, instantAlerts: !prefs.instantAlerts });
    showToast('Preferences saved');
  };

  const handleToggleWeekly = () => {
    updateNotificationPrefs(currentMemberId, { ...prefs, weeklySummary: !prefs.weeklySummary });
    showToast('Preferences saved');
  };

  const handleToggleFollow = (instructorId: string) => {
    if (followedInstructors.includes(instructorId)) {
      unfollowInstructor(currentMemberId, instructorId);
    } else {
      followInstructor(currentMemberId, instructorId);
    }
    showToast('Preferences saved');
  };

  const followedInstructorNames = instructors
    .filter(i => followedInstructors.includes(i.id))
    .map(i => i.name);

  return (
    <div>
      <PageHeader
        title="Notification Preferences"
        description="Choose which class types and instructors you'd like to be notified about."
      />

      {/* Section A: Class Types */}
      <div className="section">
        <h2 className="section-title">Class Types</h2>
        <p className="text-muted" style={{ marginBottom: 'var(--space-md)' }}>Select class types you're interested in to receive notifications when new classes are posted.</p>
        <div className="notif-tiles">
          {CLASS_TYPES.map(type => (
            <div
              key={type}
              className={`notif-tile ${followedTypes.includes(type) ? 'selected' : ''}`}
              onClick={() => handleToggleType(type)}
            >
              {type}
            </div>
          ))}
        </div>
      </div>



      {/* Section B: Instructors */}
      <div className="section">
        <h2 className="section-title">Instructors</h2>
        <p className="text-muted" style={{ marginBottom: 'var(--space-md)' }}>Follow instructors to get notified when they post new classes.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-sm)' }}>
          {instructors.map(inst => (
            <InstructorProfileCard
              key={inst.id}
              name={inst.name}
              photo={inst.photo}
              tagline={inst.tagline}
              isFollowing={followedInstructors.includes(inst.id)}
              onToggleFollow={() => handleToggleFollow(inst.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
