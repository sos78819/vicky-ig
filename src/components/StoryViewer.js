import React, { useEffect, useState, useCallback, useRef } from 'react';
import './StoryViewer.css';

export default function StoryViewer({ story, user, onClose }) {
  const images = story.images ?? (story.image ? [story.image] : []);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const holdTimerRef = useRef(null);
  const pointerDownTimeRef = useRef(0);

  const goNext = useCallback(() => {
    setIdx(i => {
      if (i < images.length - 1) return i + 1;
      onClose();
      return i;
    });
  }, [images.length, onClose]);

  const goPrev = useCallback(() => {
    setIdx(i => Math.max(0, i - 1));
  }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose, goNext, goPrev]);

  const handlePointerDown = () => {
    pointerDownTimeRef.current = Date.now();
    holdTimerRef.current = setTimeout(() => setPaused(true), 150);
  };

  const handlePointerUp = (e) => {
    clearTimeout(holdTimerRef.current);
    const held = Date.now() - pointerDownTimeRef.current;
    setPaused(false);
    if (held < 200) {
      const rect = e.currentTarget.getBoundingClientRect();
      if (e.clientX - rect.left < rect.width / 3) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  const handlePointerLeave = () => {
    clearTimeout(holdTimerRef.current);
    setPaused(false);
  };

  return (
    <div className="story-backdrop" onClick={onClose}>
      <div
        className="story-container"
        onClick={e => e.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
      >
        <div className="story-image" style={{ backgroundImage: `url(${images[idx]})` }} />

        <div className="story-top-gradient" />

        <div className="story-progress-bars">
          {images.map((_, i) => (
            <div key={i} className="story-progress-track">
              {i < idx
                ? <div className="story-progress-fill story-progress-fill--done" />
                : i === idx
                  ? <div
                      className="story-progress-fill"
                      style={{ animationPlayState: paused ? 'paused' : 'running' }}
                      onAnimationEnd={goNext}
                    />
                  : null}
            </div>
          ))}
        </div>

        <div className="story-header">
          <div className="story-user">
            {user.avatarImg && (
              <div className="story-avatar" style={{ backgroundImage: `url(${user.avatarImg})` }} />
            )}
            <span className="story-username">{user.username}</span>
            <span className="story-time">{story.timeAgo}</span>
          </div>
          <button
            className="story-close"
            onPointerDown={e => e.stopPropagation()}
            onPointerUp={e => { e.stopPropagation(); onClose(); }}
            aria-label="關閉"
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="story-bottom-gradient" />
      </div>
    </div>
  );
}
