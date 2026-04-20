import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProfileHeader from './components/ProfileHeader';
import StoryHighlights from './components/StoryHighlights';
import PostsGrid from './components/PostsGrid';
import PostModal from './components/PostModal';
import './App.css';

import pic1 from './assets/pic/DSC02075.jpg';
import pic2 from './assets/pic/DSC02137.jpg';
import pic3 from './assets/pic/DSC02323.jpg';
import pic4 from './assets/pic/Miss this taste.jpg';
import pic5 from './assets/pic/On my way.PNG';
import pic6 from './assets/pic/Starry sky.JPG';
import pic7 from './assets/pic/Still moved.JPG';
import pic8 from './assets/pic/keep going on.JPG';

const PICS = [pic1, pic2, pic3, pic4, pic5, pic6, pic7, pic8];

const mockUser = {
  username: 'your.username',
  fullName: '你的名字',
  bio: '✨ 生活紀錄者\n📍 台北，台灣\n🔗 linktr.ee/yourlink',
  website: 'linktr.ee/yourlink',
  postsCount: 42,
  followersCount: 1284,
  followingCount: 368,
  avatarColor: '#c9c9c9',
  isVerified: false,
};

const mockHighlights = [
  { id: 1, label: '旅遊', image: pic5 },
  { id: 2, label: '美食', image: pic4 },
  { id: 3, label: '日常', image: pic8 },
  { id: 4, label: '攝影', image: pic1 },
  { id: 5, label: '工作', image: pic7 },
];

const COLORS = [
  '#e8c8a0','#a0c8e8','#c8e8a0','#e8a0c8','#e8e0a0',
  '#a0e8c8','#c8a0e8','#e8b0a0','#a0b0e8','#b0e8a0',
  '#e8d0b0','#b0d0e8','#d0b0e8','#e8b0d0','#b0e8d0',
  '#d0e8b0','#e8c0b0','#b0c0e8','#c0b0e8','#e8b0c0',
  '#c0e8b0','#e8d0c0','#c0d0e8','#d0c0e8','#e8c0d0',
  '#c0e8d0','#d0e8c0','#e8c8b8','#b8c8e8','#c8b8e8',
  '#e8b8c8','#c8e8b8','#e8d8b8','#b8d8e8','#d8b8e8',
  '#e8b8d8','#b8e8d8','#d8e8b8','#e8c8c0','#c0c8e8',
  '#c8c0e8','#e8c0c8','#c8e8c0','#e8d8c0',
];

const mockPosts = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  image: PICS[i % PICS.length],
  color: COLORS[i % COLORS.length],
  likes: Math.floor(Math.random() * 800) + 20,
  comments: Math.floor(Math.random() * 60) + 1,
  caption: ['今天天氣很好 ☀️', '週末出遊記錄 📷', '最近愛上這家咖啡廳 ☕', '生活中的小確幸 🌸', '新作品出爐！', '好友聚會 🎉'][i % 6],
  timeAgo: ['1小時前', '2天前', '1週前', '3天前', '5天前', '2週前'][i % 6],
}));

export default function App() {
  const [activeTab, setActiveTab] = useState('posts');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="app">
      <Navbar username={mockUser.username} />
      <main className="main-content">
        <ProfileHeader
          user={mockUser}
          isFollowing={isFollowing}
          onFollow={() => setIsFollowing(!isFollowing)}
        />
        <StoryHighlights highlights={mockHighlights} />
        <div className="tab-divider" />
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <rect x="2" y="2" width="8" height="8" rx="1"/>
              <rect x="14" y="2" width="8" height="8" rx="1"/>
              <rect x="2" y="14" width="8" height="8" rx="1"/>
              <rect x="14" y="14" width="8" height="8" rx="1"/>
            </svg>
            貼文
          </button>
          <button
            className={`tab-btn ${activeTab === 'reels' ? 'active' : ''}`}
            onClick={() => setActiveTab('reels')}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 6a4 4 0 014-4h12a4 4 0 014 4v12a4 4 0 01-4 4H6a4 4 0 01-4-4V6z" opacity=".15"/>
              <path d="M9.5 8.5l7 3.5-7 3.5V8.5z"/>
            </svg>
            Reels
          </button>
          <button
            className={`tab-btn ${activeTab === 'tagged' ? 'active' : ''}`}
            onClick={() => setActiveTab('tagged')}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            標記
          </button>
        </div>
        <PostsGrid
          posts={mockPosts}
          activeTab={activeTab}
          onPostClick={setSelectedPost}
        />
      </main>
      {selectedPost && (
        <PostModal
          post={selectedPost}
          user={mockUser}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  );
}
