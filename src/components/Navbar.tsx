import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/admin/users', label: 'Admin: Users' },
  { to: '/instructor/classes', label: 'Instructor: Classes' },
  { to: '/member/find', label: 'Find Classes' },
  { to: '/member/my-classes', label: 'My Classes' },
  { to: '/member/notifications', label: 'Notifications' },
  { to: '/admin/classes', label: 'Admin: All Classes' },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">StudioSync</NavLink>
        <div className="navbar-links">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
