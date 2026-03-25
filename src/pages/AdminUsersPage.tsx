import React, { useState, useMemo } from 'react';
import { UserPlus, MoreVertical } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useToast } from '../context/ToastProvider';
import PageHeader from '../components/PageHeader';
import SearchAndFilters, { FilterConfig, DateRangeFilterConfig } from '../components/SearchAndFilters';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';
import { UserRole } from '../data/types';

export default function AdminUsersPage() {
  const { users, addUser, updateUserStatus, removeUser } = useAppContext();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [showInvite, setShowInvite] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // Invite form state
  const [invName, setInvName] = useState('');
  const [invEmail, setInvEmail] = useState('');
  const [invRole, setInvRole] = useState<'Instructor' | 'Member'>('Member');
  const [invPhone, setInvPhone] = useState('');

  const filters: FilterConfig[] = [
    { key: 'role', label: 'All Roles', options: [{ value: 'Admin', label: 'Admin' }, { value: 'Instructor', label: 'Instructor' }, { value: 'Member', label: 'Member' }] },
    { key: 'status', label: 'All Statuses', options: [{ value: 'Active', label: 'Active' }, { value: 'Inactive', label: 'Inactive' }, { value: 'Invited', label: 'Invited' }] },
  ];

  const dateRangeFilters: DateRangeFilterConfig[] = [
    { keyFrom: 'dateFrom', keyTo: 'dateTo', label: 'Date Added' },
  ];

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterValues.role && u.role !== filterValues.role) return false;
      if (filterValues.status && u.status !== filterValues.status) return false;
      if (filterValues.dateFrom && u.dateAdded < filterValues.dateFrom) return false;
      if (filterValues.dateTo && u.dateAdded > filterValues.dateTo) return false;
      return true;
    });
  }, [users, search, filterValues]);

  const handleInvite = () => {
    if (!invName || !invEmail) return;
    const id = 'user-' + Date.now();
    const newUser = {
      id,
      name: invName,
      email: invEmail,
      role: invRole as UserRole,
      phone: invPhone,
      status: 'Invited' as const,
      dateAdded: new Date().toISOString().split('T')[0],
      ...(invRole === 'Member' ? { notificationPrefs: { classTypes: [], instructorIds: [], instantAlerts: true, weeklySummary: true } } : {}),
    };
    addUser(newUser as any);
    showToast('Invite created');
    setShowInvite(false);
    setInvName(''); setInvEmail(''); setInvRole('Member'); setInvPhone('');
  };

  const handleAction = (userId: string, action: string) => {
    setOpenMenu(null);
    switch(action) {
      case 'activate':
        updateUserStatus(userId, 'Active');
        showToast('User activated');
        break;
      case 'deactivate':
        updateUserStatus(userId, 'Inactive');
        showToast('User deactivated');
        break;
      case 'resend':
        showToast('Invite resent');
        break;
      case 'remove':
        removeUser(userId);
        showToast('User removed');
        break;
    }
  };

  return (
    <div>
      <PageHeader
        title="Users"
        description="Invite instructors and members. Manage user access and accounts."
        action={<button className="btn btn-primary" onClick={() => setShowInvite(true)}><UserPlus size={16} /> Invite User</button>}
      />

      <SearchAndFilters
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search by name or email…"
        filters={filters}
        filterValues={filterValues}
        onFilterChange={(k, v) => setFilterValues(prev => ({ ...prev, [k]: v }))}
        dateRangeFilters={dateRangeFilters}
      />

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Date Added</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(u => (
              <tr key={u.id}>
                <td style={{ fontWeight: 500 }}>{u.name}</td>
                <td>{u.email}</td>
                <td><StatusBadge status={u.role === 'Admin' ? 'active' : u.role.toLowerCase()} /></td>
                <td>{u.dateAdded}</td>
                <td><StatusBadge status={u.status} /></td>
                <td>
                  <div className="table-actions" style={{ position: 'relative' }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => setOpenMenu(openMenu === u.id ? null : u.id)}>
                      <MoreVertical size={16} />
                    </button>
                    {openMenu === u.id && (
                      <div style={{
                        position: 'absolute', right: 0, top: '100%', background: 'white',
                        border: '1px solid var(--warm-200)', borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-md)', zIndex: 10, minWidth: 150, padding: 'var(--space-xs) 0',
                      }}>
                        {u.status !== 'Active' && (
                          <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'flex-start', borderRadius: 0 }} onClick={() => handleAction(u.id, 'activate')}>Activate</button>
                        )}
                        {u.status === 'Active' && (
                          <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'flex-start', borderRadius: 0 }} onClick={() => handleAction(u.id, 'deactivate')}>Deactivate</button>
                        )}
                        {u.status === 'Invited' && (
                          <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'flex-start', borderRadius: 0 }} onClick={() => handleAction(u.id, 'resend')}>Resend Invite</button>
                        )}
                        <button className="btn btn-danger btn-sm" style={{ width: '100%', justifyContent: 'flex-start', borderRadius: 0 }} onClick={() => handleAction(u.id, 'remove')}>Remove User</button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr><td colSpan={6} className="empty-state">No users found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showInvite && (
        <Modal title="Invite User" onClose={() => setShowInvite(false)} footer={
          <>
            <button className="btn btn-secondary" onClick={() => setShowInvite(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleInvite}>Send Invite</button>
          </>
        }>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" value={invName} onChange={e => setInvName(e.target.value)} placeholder="Enter name" />
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={invEmail} onChange={e => setInvEmail(e.target.value)} placeholder="email@example.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Role</label>
            <select className="form-select" value={invRole} onChange={e => setInvRole(e.target.value as any)}>
              <option value="Member">Member</option>
              <option value="Instructor">Instructor</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number <span style={{ color: 'var(--warm-400)' }}>(optional)</span></label>
            <input className="form-input" value={invPhone} onChange={e => setInvPhone(e.target.value)} placeholder="+1 (555) …" />
          </div>
        </Modal>
      )}
    </div>
  );
}
