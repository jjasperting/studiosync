import React from 'react';
import { NavLink } from 'react-router-dom';
import { Users, CalendarDays, Bell, Search, Shield } from 'lucide-react';

const roles = [
  {
    icon: <Shield size={24} />,
    title: 'Admin',
    desc: 'Invite and manage instructors and members. View all classes and download reports.',
    links: [
      { to: '/admin/users', label: 'Manage Users' },
      { to: '/admin/classes', label: 'All Classes' },
    ],
    color: 'var(--accent-blue)',
    bg: 'var(--accent-blue-light)',
  },
  {
    icon: <CalendarDays size={24} />,
    title: 'Instructor',
    desc: 'Create and manage your own classes. View room availability, manage attendees, and handle rescheduling.',
    links: [
      { to: '/instructor/classes', label: 'My Classes' },
    ],
    color: 'var(--accent-green)',
    bg: 'var(--accent-green-light)',
  },
  {
    icon: <Users size={24} />,
    title: 'Member',
    desc: 'Discover classes, enroll or join waitlists, and manage your notification preferences.',
    links: [
      { to: '/member/find', label: 'Find Classes' },
      { to: '/member/my-classes', label: 'My Classes' },
      { to: '/member/notifications', label: 'Notifications' },
    ],
    color: 'var(--accent-purple)',
    bg: 'var(--accent-purple-light)',
  },
];

export default function HomePage() {
  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, color: 'var(--sage-700)', marginBottom: 'var(--space-sm)' }}>
          StudioSync
        </h1>
        <p style={{ fontSize: 16, color: 'var(--warm-500)', maxWidth: 500, margin: '0 auto', lineHeight: 1.6 }}>
          Interactive prototype for a scheduling and class-booking app designed for a single-location wellness studio.
        </p>
        <p style={{ fontSize: 13, color: 'var(--warm-400)', marginTop: 'var(--space-sm)' }}>
          This prototype demonstrates key workflows for three user roles. All data is simulated — no real backend.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
        {roles.map(r => (
          <div key={r.title} className="card" style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'flex-start' }}>
            <div style={{ background: r.bg, color: r.color, borderRadius: 'var(--radius-md)', padding: 'var(--space-md)', flexShrink: 0 }}>
              {r.icon}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--warm-900)', marginBottom: 4 }}>{r.title}</h2>
              <p style={{ fontSize: 13, color: 'var(--warm-500)', marginBottom: 'var(--space-md)', lineHeight: 1.5 }}>{r.desc}</p>
              <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
                {r.links.map(l => (
                  <NavLink key={l.to} to={l.to} className="btn btn-secondary btn-sm">{l.label}</NavLink>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
