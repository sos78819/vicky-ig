import React, { useEffect, useState, useRef } from 'react';
import './StoryViewer.css';

const DURATION = 5000;

export default function StoryViewer({ story, user, onClose }) {
  const [progress, setProgress] = useState(0);
  const startRef = useRef(null);
  const rafRef = useRef(null);
  const pausedRef = useRef(false);
  const pauseTimeRef = useRef(null);

  useEffect(() => {
    const animate = (timestamp) => {
      if (pausedRef.current) return;
      if (!startRef.current) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const pct = Math.min((elapsed / DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        onClose();
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    document.body.style.overflow = 'hidden';
    return () => {
      cancelAnimationFrame(rafRef.current);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handlePauseStart = () => {
    pausedRef.current = true;
    pauseTimeRef.current = performance.now();
    cancelAnimationFrame(rafRef.current);
  };

  const handlePauseEnd = () => {
    if (!pausedRef.current) return;
    const paused = performance.now() - pauseTimeRef.current;
    startRef.current += paused;
    pausedRef.current = false;
    rafRef.current = requestAnimationFrame(function animate(ts) {
      if (pausedRef.current) return;
      const elapsed = ts - startRef.current;
      const pct = Math.min((elapsed / DURATION) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        onClose();
      }
    });
  };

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
          <div className="story-progress-fill" style={{ width: `${progress}%` }} />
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

        <div className="story-text-overlay">
          <p className="story-text">{story.text}</p>
        </div>

        <div className="story-bottom-gradient" />
      </div>
    </div>
  );
}
