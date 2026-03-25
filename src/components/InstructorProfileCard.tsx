import React from 'react';

interface InstructorProfileCardProps {
  name: string;
  photo?: string;
  tagline?: string;
  isFollowing: boolean;
  onToggleFollow: () => void;
}

export default function InstructorProfileCard({ name, photo, tagline, isFollowing, onToggleFollow }: InstructorProfileCardProps) {
  return (
    <div className="instructor-card">
      <img className="instructor-avatar" src={photo || `https://api.dicebear.com/9.x/notionists/svg?seed=${name}`} alt={name} />
      <div className="instructor-info">
        <div className="instructor-name">{name}</div>
        {tagline && <div className="instructor-tagline">{tagline}</div>}
      </div>
      <button
        className={`btn btn-sm ${isFollowing ? 'btn-primary' : 'btn-secondary'}`}
        onClick={onToggleFollow}
      >
        {isFollowing ? 'Following' : 'Follow'}
      </button>
    </div>
  );
}
