import React, { useState, useEffect, useRef } from 'react';
import './PostModal.css';

function formatPostedAt(isoStr) {
  if (!isoStr) return '';
  const date = new Date(isoStr);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}年${m}月${d}日`;
}

export default function PostModal({ post, user, onClose, onNext, onPrev }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [comment, setComment] = useState('');
  const [carouselIdx, setCarouselIdx] = useState(0);

  const images = post.images?.length > 0 ? post.images : [post.image];
  const carouselIdxRef = useRef(0);
  carouselIdxRef.current = carouselIdx;
  const imagesLenRef = useRef(images.length);
  imagesLenRef.current = images.length;

  useEffect(() => {
    setLiked(false);
    setSaved(false);
    setComment('');
    setCarouselIdx(0);
  }, [post.id]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        if (carouselIdxRef.current < imagesLenRef.current - 1) setCarouselIdx(i => i + 1);
        else onNext?.();
      }
      if (e.key === 'ArrowLeft') {
        if (carouselIdxRef.current > 0) setCarouselIdx(i => i - 1);
        else onPrev?.();
      }
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onNext, onPrev]);

  const avatarStyle = user.avatarImg
    ? { backgroundImage: `url(${user.avatarImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {};

  const currentImage = images[carouselIdx] ?? post.image;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <button className="modal-close" onClick={onClose}>
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path d="M18 6L6 18M6 6l12 12" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </button>
      <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
        <div className="modal-image-wrap">
          <div
            className="modal-image"
            style={currentImage
              ? { backgroundImage: `url(${currentImage})`, backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#000' }
              : { background: post.color }
            }
          />
          {images.length > 1 && carouselIdx > 0 && (
            <button className="carousel-arrow carousel-arrow-left" onClick={() => setCarouselIdx(i => i - 1)}>
              <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 1L1 7l6 6"/>
              </svg>
            </button>
          )}
          {images.length > 1 && carouselIdx < images.length - 1 && (
            <button className="carousel-arrow carousel-arrow-right" onClick={() => setCarouselIdx(i => i + 1)}>
              <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 1l6 6-6 6"/>
              </svg>
            </button>
          )}
          {images.length > 1 && (
            <div className="carousel-dots">
              {images.map((_, i) => (
                <button key={i} className={`carousel-dot ${i === carouselIdx ? 'active' : ''}`} onClick={() => setCarouselIdx(i)} />
              ))}
            </div>
          )}
        </div>
        <div className="modal-side">
          <div className="modal-header">
            <div className="modal-avatar" style={avatarStyle} />
            <div>
              <p className="modal-username">{user.username}</p>
              <p className="modal-location">{formatPostedAt(post.postedAt)}</p>
            </div>
            <button className="modal-more">
              <svg width="20" height="4" viewBox="0 0 20 4" fill="#262626">
                <circle cx="2" cy="2" r="2"/><circle cx="10" cy="2" r="2"/><circle cx="18" cy="2" r="2"/>
              </svg>
            </button>
          </div>

          <div className="modal-comments">
            <div className="comment-item">
              <div className="comment-avatar" style={avatarStyle} />
              <div className="comment-body">
                <span className="comment-user">{user.username}</span>
                <span className="comment-text"> {post.caption}</span>
                <div className="comment-meta">
                  <span>{post.timeAgo}</span>
                  <button>回覆</button>
                </div>
              </div>
            </div>
            <div className="comment-item">
              <div className="comment-avatar" style={{ background: '#a0c8e8' }} />
              <div className="comment-body">
                <span className="comment-user">best_friend_tw</span>
                <span className="comment-text"> 超好看的！❤️</span>
                <div className="comment-meta">
                  <span>1天前</span>
                  <button>回覆</button>
                </div>
              </div>
            </div>
            <div className="comment-item">
              <div className="comment-avatar" style={{ background: '#c8e8a0' }} />
              <div className="comment-body">
                <span className="comment-user">traveler_diary</span>
                <span className="comment-text"> 下次帶我一起去 😍</span>
                <div className="comment-meta">
                  <span>2天前</span>
                  <button>回覆</button>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-actions">
            <div className="action-row">
              <div className="action-left">
                <button className={`action-btn ${liked ? 'liked' : ''}`} onClick={() => setLiked(!liked)}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill={liked ? '#ed4956' : 'none'} stroke={liked ? '#ed4956' : '#262626'} strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
                  </svg>
                </button>
                <button className="action-btn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                  </svg>
                </button>
                <button className="action-btn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
              <button className={`action-btn ${saved ? 'saved' : ''}`} onClick={() => setSaved(!saved)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill={saved ? '#262626' : 'none'} stroke="#262626" strokeWidth="2">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
                </svg>
              </button>
            </div>
            <p className="likes-count">{post.likes + (liked ? 1 : 0)} 人說讚</p>
            <p className="post-time">{post.timeAgo}</p>
          </div>

          <div className="modal-input">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10"/><path d="M8 13s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>
            </svg>
            <input
              type="text"
              placeholder="新增留言⋯"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            {comment && (
              <button className="post-comment-btn" onClick={() => setComment('')}>發佈</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
