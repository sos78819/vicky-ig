import React, { useEffect, useRef, useState } from 'react';
import './MobileFeed.css';

function formatPostedAt(isoStr) {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}年${m}月${d}日`;
}

function FeedPost({ post, user }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const touchStartX = useRef(null);

  const images = post.images?.length > 0 ? post.images : [post.image];
  const currentImage = images[carouselIdx] ?? post.image;

  const avatarStyle = user.avatarImg
    ? { backgroundImage: `url(${user.avatarImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {};

  const imageStyle = currentImage
    ? { backgroundImage: `url(${currentImage})`, backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#000' }
    : { backgroundColor: post.color };

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0 && carouselIdx < images.length - 1) setCarouselIdx(i => i + 1);
      if (delta > 0 && carouselIdx > 0) setCarouselIdx(i => i - 1);
    }
    touchStartX.current = null;
  };

  return (
    <article className="feed-post">
      <div className="feed-header">
        <div className="feed-avatar" style={avatarStyle} />
        <div className="feed-user-info">
          <p className="feed-username">{user.username}</p>
          <p className="feed-location">{formatPostedAt(post.postedAt)}</p>
        </div>
        <button className="feed-more">
          <svg width="20" height="4" viewBox="0 0 20 4" fill="#262626">
            <circle cx="2" cy="2" r="2"/><circle cx="10" cy="2" r="2"/><circle cx="18" cy="2" r="2"/>
          </svg>
        </button>
      </div>

      <div
        className="feed-image-wrap"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="feed-image" style={imageStyle} />
        {images.length > 1 && (
          <div className="feed-carousel-dots">
            {images.map((_, i) => (
              <span key={i} className={`feed-carousel-dot ${i === carouselIdx ? 'active' : ''}`} />
            ))}
          </div>
        )}
      </div>

      <div className="feed-actions">
        <div className="feed-action-left">
          <button className="feed-action-btn" onClick={() => setLiked(!liked)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill={liked ? '#ed4956' : 'none'} stroke={liked ? '#ed4956' : '#262626'} strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </button>
          <button className="feed-action-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
            </svg>
          </button>
          <button className="feed-action-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
        <button className="feed-action-btn" onClick={() => setSaved(!saved)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill={saved ? '#262626' : 'none'} stroke="#262626" strokeWidth="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
          </svg>
        </button>
      </div>

      <div className="feed-info">
        <p className="feed-likes">{post.likes + (liked ? 1 : 0)} 人說讚</p>
        <p className="feed-caption">
          <span className="feed-caption-user">{user.username}</span> {post.caption}
        </p>
        <p className="feed-time">{post.timeAgo}</p>
      </div>
    </article>
  );
}

export default function MobileFeed({ posts, startId, user, onClose }) {
  const startRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    startRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' });
  }, []);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div className="mobile-feed-backdrop">
      <button className="mobile-feed-close" onClick={onClose} aria-label="關閉">
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </button>
      <div className="mobile-feed-scroll">
        {posts.map(post => (
          <div key={post.id} ref={post.id === startId ? startRef : null}>
            <FeedPost post={post} user={user} />
          </div>
        ))}
      </div>
    </div>
  );
}
