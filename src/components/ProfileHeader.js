import './ProfileHeader.css';

function formatCount(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 10000) return (n / 1000).toFixed(1) + 'K';
  return n.toLocaleString();
}

export default function ProfileHeader({ user, isFollowing, onFollow, onAvatarClick, hasStory }) {
  return (
    <header className="profile-header">
      <div className="avatar-wrap">
        <button
          className="avatar-story-btn"
          onClick={hasStory ? onAvatarClick : undefined}
          style={!hasStory ? { cursor: 'default' } : undefined}
          aria-label="查看限時動態"
        >
          <div className={hasStory ? 'avatar-ring' : 'avatar-ring avatar-ring--no-story'}>
            <div className="avatar" style={{ backgroundImage: `url(${user.avatarImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
          </div>
        </button>
        <button className="avatar-add">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
            <path d="M12 4v16m8-8H4" stroke="white" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="profile-info">
        <div className="profile-top">
          <h1 className="username">{user.username}</h1>
          {user.isVerified && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#0095f6">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
            </svg>
          )}
          <div className="profile-actions">
            <button
              className={`btn-follow ${isFollowing ? 'following' : ''}`}
              onClick={onFollow}
            >
              {isFollowing ? '追蹤中' : '追蹤'}
            </button>
            {isFollowing && (
              <button className="btn-message">傳送訊息</button>
            )}
            <button className="btn-suggest">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#262626">
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
              </svg>
            </button>
            <button className="btn-more">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#262626">
                <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="stats">
          <div className="stat">
            <span className="stat-num">{formatCount(user.postsCount)}</span>
            <span className="stat-label">則貼文</span>
          </div>
          <button className="stat stat-btn">
            <span className="stat-num">{formatCount(user.followersCount)}</span>
            <span className="stat-label">位粉絲</span>
          </button>
          <button className="stat stat-btn">
            <span className="stat-num">{formatCount(user.followingCount)}</span>
            <span className="stat-label">位追蹤中</span>
          </button>
        </div>

        <div className="bio">
          <p className="full-name">{user.fullName}</p>
          {user.bio.split('\n').map((line, i) => (
            <p key={i} className="bio-line">{line}</p>
          ))}
          {user.website && (
            <a href={`https://${user.website}`} className="website" target="_blank" rel="noreferrer">
              {user.website}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
