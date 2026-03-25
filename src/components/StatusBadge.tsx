import React from 'react';

type BadgeType = 'scheduled' | 'cancelled' | 'rescheduled' | 'enrolled' | 'waitlisted' | 'withdrawn' | 'active' | 'inactive' | 'invited' | 'full';

const labelMap: Record<BadgeType, string> = {
  scheduled: 'Scheduled',
  cancelled: 'Cancelled',
  rescheduled: 'Rescheduled',
  enrolled: 'Enrolled',
  waitlisted: 'Waitlisted',
  withdrawn: 'Withdrawn',
  active: 'Active',
  inactive: 'Inactive',
  invited: 'Invited',
  full: 'Full',
};

interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const key = status.toLowerCase() as BadgeType;
  return (
    <span className={`badge badge-${key}`}>
      {labelMap[key] || status}
    </span>
  );
}
