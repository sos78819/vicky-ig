import React from 'react';
import './PostsGrid.css';

export default function PostsGrid({ posts, activeTab, onPostClick }) {
  if (activeTab === 'tagged') {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="1">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
        <h3>尚無標記的貼文</h3>
        <p>當有人在貼文中標記你時，就會顯示在這裡。</p>
      </div>
    );
  }

  return (
    <div className="posts-grid">
      {posts.map((post) => (
        <button
          key={post.id}
          className="post-cell"
          onClick={() => onPostClick(post)}
        >
          <div
            className="post-thumb"
            style={post.image
              ? { backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'top center' }
              : { background: post.color }
            }
          >
            {activeTab === 'reels' && (
              <div className="reel-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M9.5 8.5l7 3.5-7 3.5V8.5z"/>
                </svg>
              </div>
            )}
            {post.images?.length > 1 && (
              <div className="multi-photo-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="6" width="14" height="14" rx="2" fill="white"/>
                  <path d="M6 2h14a2 2 0 012 2v14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
            )}
          </div>
          <div className="post-overlay">
            <div className="overlay-stat">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
              <span>{post.likes}</span>
            </div>
            <div className="overlay-stat">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              </svg>
              <span>{post.comments}</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
