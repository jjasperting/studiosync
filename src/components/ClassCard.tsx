import React from 'react';
import { Calendar, Clock, MapPin, Users, User } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { StudioClass } from '../data/types';
import { formatDate, formatTimeRange } from '../utils/date';
import { useAppContext } from '../context/AppContext';

export type ClassCardVariant = 'instructor' | 'member-find' | 'member-my' | 'admin';

const CLASS_TYPE_EMOJI: Record<string, string> = {
  'Yoga': '🧘',
  'Hot Yoga': '🔥',
  'Pilates': '🤸',
  'Spin': '🚴',
  'Barre': '🩰',
};

const CLASS_TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  'Yoga':     { bg: 'var(--accent-green-light)', color: 'var(--accent-green)' },
  'Hot Yoga': { bg: '#ffe4d6', color: '#c2440f' },
  'Pilates':  { bg: 'var(--accent-blue-light)',  color: 'var(--accent-blue)' },
  'Spin':     { bg: 'var(--accent-amber-light)', color: 'var(--accent-amber)' },
  'Barre':    { bg: 'var(--accent-purple-light)', color: 'var(--accent-purple)' },
};

function ClassTypeBadge({ type }: { type: string }) {
  const emoji = CLASS_TYPE_EMOJI[type] ?? '';
  const colors = CLASS_TYPE_COLORS[type] ?? { bg: 'var(--warm-100)', color: 'var(--warm-700)' };
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: '3px 8px',
      borderRadius: 6,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.3px',
      background: colors.bg,
      color: colors.color,
    }}>
      {emoji} {type}
    </span>
  );
}

interface ClassCardProps {
  cls: StudioClass;
  variant: ClassCardVariant;
  enrollmentStatus?: string;
  onEdit?: () => void;
  onCancel?: () => void;
  onReassign?: () => void;
  onViewAttendees?: () => void;
  onEnroll?: () => void;
  onJoinWaitlist?: () => void;
  onWithdraw?: () => void;
  onFollowInstructor?: () => void;
  onUnfollowInstructor?: () => void;
  isFollowingInstructor?: boolean;
  onViewRoster?: () => void;
}

export default function ClassCard({
  cls, variant, enrollmentStatus,
  onEdit, onCancel, onReassign, onViewAttendees,
  onEnroll, onJoinWaitlist, onWithdraw,
  onFollowInstructor, onUnfollowInstructor, isFollowingInstructor,
  onViewRoster,
}: ClassCardProps) {
  const { users } = useAppContext();
  const instructor = users.find(u => u.id === cls.instructorId);
  const instructorPhoto = instructor?.photo;

  const isFull = cls.enrolledCount >= cls.capacity;
  const capacityPercent = Math.min(100, (cls.enrolledCount / cls.capacity) * 100);
  const capacityClass = capacityPercent >= 100 ? 'capacity-fill-full' : capacityPercent >= 75 ? 'capacity-fill-warn' : 'capacity-fill-ok';

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-sm)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center', flexWrap: 'wrap' }}>
          <ClassTypeBadge type={cls.classType} />
          {cls.status !== 'Scheduled' && <StatusBadge status={cls.status} />}
          {variant === 'member-my' && enrollmentStatus && <StatusBadge status={enrollmentStatus} />}
          {variant === 'member-find' && isFull && cls.status === 'Scheduled' && <StatusBadge status="Full" />}
        </div>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          padding: '3px 10px',
          borderRadius: 6,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.3px',
          background: 'var(--warm-100)',
          color: 'var(--warm-600)',
          border: '1px solid var(--warm-200)',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          <MapPin size={11} />{cls.room}
        </span>
      </div>

      <h3 className="card-title">{cls.title}</h3>
      <p className="card-desc">{cls.description}</p>

      <div className="card-meta">
        <span className="card-meta-item"><Calendar size={14} />{formatDate(cls.date)}</span>
        <span className="card-meta-item"><Clock size={14} />{formatTimeRange(cls.startTime, cls.endTime)}</span>
        <span className="card-meta-item"><Users size={14} />{cls.enrolledCount}/{cls.capacity}</span>
        {cls.waitlistCount > 0 && (
          <span className="card-meta-item" style={{ color: 'var(--accent-purple)' }}>+{cls.waitlistCount} waitlist</span>
        )}
      </div>

      <div className="capacity-bar">
        <div className={`capacity-fill ${capacityClass}`} style={{ width: `${capacityPercent}%` }} />
      </div>

      {/* Instructor variant — row of management actions */}
      {variant === 'instructor' && (
        <div className="card-actions">
          {cls.status !== 'Cancelled' ? (
            <>
              <button className="btn btn-secondary btn-sm" onClick={onEdit}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={onCancel}>Cancel</button>
              <button className="btn btn-ghost btn-sm" onClick={onReassign}>Reassign</button>
              <button className="btn btn-ghost btn-sm" onClick={onViewAttendees}>View Attendees</button>
            </>
          ) : (
            <span className="text-muted">Class cancelled</span>
          )}
        </div>
      )}

      {/* Instructor footer — all non-instructor variants */}
      {variant !== 'instructor' && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-sm)',
          marginTop: 'var(--space-md)',
        }}>
          {instructorPhoto ? (
            <img
              src={instructorPhoto}
              alt={cls.instructorName}
              style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', background: 'var(--warm-100)', flexShrink: 0 }}
            />
          ) : (
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'var(--warm-100)', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <User size={15} color="var(--warm-400)" />
            </div>
          )}
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--warm-700)', flex: 1 }}>{cls.instructorName}</span>
          {(variant === 'member-find' || (variant === 'member-my' && (enrollmentStatus === 'Enrolled' || enrollmentStatus === 'Waitlisted'))) && (
            <button
              className={`btn btn-sm ${isFollowingInstructor ? 'btn-secondary' : 'btn-ghost'}`}
              style={{ flexShrink: 0 }}
              onClick={isFollowingInstructor ? onUnfollowInstructor : onFollowInstructor}
            >
              {isFollowingInstructor ? 'Unfollow' : 'Follow'}
            </button>
          )}
        </div>
      )}

      {/* Full-width CTA — member and admin variants */}
      {variant === 'member-find' && cls.status === 'Scheduled' && (
        <div style={{ marginTop: 'var(--space-md)' }}>
          {!isFull ? (
            <button className="btn btn-primary btn-wide" onClick={onEnroll}>Enroll</button>
          ) : (
            <button className="btn btn-outline btn-wide" onClick={onJoinWaitlist}>Join Waitlist</button>
          )}
        </div>
      )}

      {variant === 'member-my' && (enrollmentStatus === 'Enrolled' || enrollmentStatus === 'Waitlisted') && (
        <div style={{ marginTop: 'var(--space-md)' }}>
          <button className="btn btn-danger-outline btn-wide" onClick={onWithdraw}>Withdraw</button>
        </div>
      )}
      {variant === 'member-my' && (enrollmentStatus === 'Withdrawn' || enrollmentStatus === 'Cancelled') && (
        <div style={{ marginTop: 'var(--space-md)', textAlign: 'center' }}>
          <span className="text-muted" style={{ fontSize: 13 }}>
            {enrollmentStatus === 'Withdrawn' ? 'Withdrawn' : 'Class was cancelled'}
          </span>
        </div>
      )}

      {variant === 'admin' && (
        <div style={{ marginTop: 'var(--space-md)' }}>
          <button className="btn btn-outline btn-wide" onClick={onViewRoster}>View Roster</button>
        </div>
      )}
    </div>
  );
}
