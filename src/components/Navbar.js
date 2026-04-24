import React, { useState, useRef, useEffect } from 'react';
import './Navbar.css';
import lumigramLogo from '../assets/lumigram.jpg';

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
          <img src={lumigramLogo} alt="lumigram" height={32} />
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
