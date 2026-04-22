import React, { useState, useRef, useEffect } from 'react';
import './Navbar.css';

export default function Navbar({ username, avatarImg, users = [], activeUserId, onSwitchUser }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  const avatarStyle = avatarImg
    ? { backgroundImage: `url(${avatarImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {};

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <svg viewBox="0 0 132 132" width="103" height="36" fill="#262626">
            <path d="M3.8 73.2c0-5.2-.1-10.4 0-15.5.2-9.5 2.5-18.4 8.6-25.9C18.7 23.9 27 19.9 37 19.1c7.1-.6 14.3-.3 21.4-.3 7.6 0 15.2-.4 22.8.2 10.8.9 19.5 5.5 25.7 14.6 4.5 6.6 6.3 14 6.4 21.8.1 9.3.1 18.7 0 28-.1 8.7-2.4 16.8-7.8 23.8-6.5 8.4-15.2 12.7-25.8 13.4-9.3.6-18.6.3-27.9.3-7.1 0-14.3.4-21.4-.3C18.1 119.7 9.3 114.5 5 104c-2.4-5.8-3.3-11.8-3.3-18.1.1-4.2.1-8.5.1-12.7zm60.1 37.2c4.5 0 9.1.1 13.6 0 5.7-.2 11.2-1.3 16-4.6 7.3-4.9 10.8-12.1 11-20.7.2-9.4.2-18.8 0-28.2-.2-8.3-3.5-15.3-10.4-20.3-5-3.6-10.6-5-16.7-5.1-9.1-.1-18.2-.1-27.3 0-5.4.1-10.5 1.3-15.1 4.2-7.6 4.8-11.4 11.9-11.7 20.7-.3 9.5-.2 19-.1 28.5.1 8.1 3.1 15 9.6 20.1 5.2 4 11.1 5.3 17.4 5.4 4.6.1 9.1 0 13.7 0z"/>
            <path d="M63.9 43.9c11.1 0 19.9 8.9 19.9 20 0 11-9 20-20 20-11.1 0-20-9-19.9-20.1.1-11 8.9-19.9 20-19.9zm-.1 8.9c-6 0-11 5-11 11.1 0 6 5 11 11.1 11 6 0 11-5.1 10.9-11.1 0-6-5-11-11-11z"/>
            <path d="M91 37.3c0 2.7-2.2 4.9-4.9 4.9-2.7 0-4.8-2.2-4.8-4.9 0-2.7 2.2-4.9 4.9-4.9 2.7.1 4.8 2.3 4.8 4.9z"/>
          </svg>
        </div>
        <div className="navbar-search">
          <div className="search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8e8e8e" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text" placeholder="搜尋" />
          </div>
        </div>
        <div className="navbar-icons">
          <button className="icon-btn" title="首頁">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#262626">
              <path d="M9.005 16.545a2.997 2.997 0 012.997-2.997A2.997 2.997 0 0115 16.545V22h7V11.543L12 2 2 11.543V22h7.005z"/>
            </svg>
          </button>
          <button className="icon-btn" title="探索">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
              <circle cx="11" cy="11" r="9"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
          </button>
          <button className="icon-btn" title="Reels">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="4"/>
              <path d="M9.5 8.5l7 3.5-7 3.5V8.5z" fill="#262626" stroke="none"/>
            </svg>
          </button>
          <button className="icon-btn" title="訊息">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
            </svg>
          </button>
          <button className="icon-btn" title="通知">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
            </svg>
          </button>

          <div className="nav-account-wrap" ref={dropdownRef}>
            <button
              className="avatar-btn"
              title="切換帳號"
              onClick={() => setOpen(v => !v)}
            >
              <div className="nav-avatar" style={avatarStyle} />
            </button>

            {open && (
              <div className="account-dropdown">
                <p className="dropdown-label">切換帳號</p>
                {users.map(u => (
                  <button
                    key={u.id}
                    className={`dropdown-user ${u.id === activeUserId ? 'active' : ''}`}
                    onClick={() => { onSwitchUser(u.id); setOpen(false); }}
                  >
                    <div
                      className="dropdown-avatar"
                      style={u.avatarImg
                        ? { backgroundImage: `url(${u.avatarImg})`, backgroundSize: 'cover', backgroundPosition: 'center' }
                        : {}}
                    />
                    <span>{u.username}</span>
                    {u.id === activeUserId && (
                      <svg className="dropdown-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0095f6" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
