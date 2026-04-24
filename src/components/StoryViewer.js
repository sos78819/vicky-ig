import React, { useEffect, useState } from 'react';
import './StoryViewer.css';

export default function StoryViewer({ story, user, onClose }) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handlePauseStart = () => setPaused(true);
  const handlePauseEnd = () => setPaused(false);

  return (
    <div className="story-backdrop" onClick={onClose}>
      <div
        className="story-container"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={handlePauseStart}
        onMouseUp={handlePauseEnd}
        onTouchStart={handlePauseStart}
        onTouchEnd={handlePauseEnd}
      >
        <div className="story-image" style={{ backgroundImage: `url(${story.image})` }} />

        <div className="story-top-gradient" />

        <div className="story-progress-track">
          <div
            className="story-progress-fill"
            style={{ animationPlayState: paused ? 'paused' : 'running' }}
            onAnimationEnd={onClose}
          />
        </div>

        <div className="story-header">
          <div className="story-user">
            {user.avatarImg && (
              <div className="story-avatar" style={{ backgroundImage: `url(${user.avatarImg})` }} />
            )}
            <span className="story-username">{user.username}</span>
            <span className="story-time">{story.timeAgo}</span>
          </div>
          <button className="story-close" onClick={onClose} aria-label="關閉">
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* <div className="story-text-overlay">
          <p className="story-text">{story.text}</p>
        </div> */}

        <div className="story-bottom-gradient" />
      </div>
    </div>
  );
}
