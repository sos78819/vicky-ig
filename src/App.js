import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import ProfileHeader from './components/ProfileHeader';
import StoryHighlights from './components/StoryHighlights';
import PostsGrid from './components/PostsGrid';
import PostModal from './components/PostModal';
import MobileFeed from './components/MobileFeed';
import StoryViewer from './components/StoryViewer';
import { user02Posts, hasUser02Structure, loadUser02Captions, user02StoryImages } from './utils/loadUser02';
import { user03Posts, hasUser03Structure, loadUser03Captions, user03StoryImages } from './utils/loadUser03';
import { user04Posts, hasUser04Structure, loadUser04Captions, user04StoryImages } from './utils/loadUser04';
import './App.css';

// ── 預設使用者資產 ──────────────────────────────
import avatar from './assets/avatar.png';
import pic1 from './assets/pic/DSC02075.jpg';
import pic2 from './assets/pic/DSC02137.jpg';
import pic3 from './assets/pic/DSC02323.jpg';
import pic4 from './assets/pic/Missthistaste.jpg';
import pic5 from './assets/pic/01.jpg';
import pic6 from './assets/pic/Starrysky.jpg';
import pic7 from './assets/pic/Stillmoved.jpg';
import pic8 from './assets/pic/keepgoingon.jpg';

// ── user_01 資產 ────────────────────────────────
import user01Avatar from './assets/user_01.png';
import user01pic1 from './assets/pic/user_01/friut.png';
import user02pic1 from './assets/user_02.jpg';
import user03Avatar from './assets/user_03.png';
// TODO: replace with src/assets/user_04.png when ready
import user04Avatar from './assets/user_04.png';

// ── 共用常數 ────────────────────────────────────
const CAPTIONS = [
  '今天天氣很好 ☀️', '週末出遊記錄 📷', '最近愛上這家咖啡廳 ☕',
  '生活中的小確幸 🌸', '新作品出爐！', '好友聚會 🎉',
  '新作品出爐！', '最近愛上這家咖啡廳 ☕',
];
const TIME_AGO = ['1小時前', '2天前', '1週前', '3天前', '5天前', '2週前', '1個月前', '3週前'];
const HIGHLIGHT_LABELS = ['旅遊', '美食', '日常', '攝影', '工作'];

// ── 工廠函式 ────────────────────────────────────
function buildPosts(pics) {
  const newest = new Date('2026-04-23');
  const oldest = new Date('2024-12-31');
  const totalMs = newest - oldest;
  const n = pics.length;
  return pics.map((image, i) => {
    const ratio = n > 1 ? i / (n - 1) : 0;
    const postedAt = new Date(newest - ratio * totalMs).toISOString();
    return {
      id: i + 1,
      images: [image],
      image,
      likes: Math.floor(Math.random() * 800) + 20,
      comments: Math.floor(Math.random() * 60) + 1,
      caption: CAPTIONS[i % CAPTIONS.length],
      timeAgo: TIME_AGO[i % TIME_AGO.length],
      postedAt,
    };
  });
}

function buildConfig({ userBase, avatarImg, pics, storyText = 'Keep going!!' }) {
  const posts = buildPosts(pics);
  const highlights = pics.slice(0, 5).map((image, i) => ({
    id: i + 1,
    label: HIGHLIGHT_LABELS[i],
    image,
  }));
  return {
    user: { ...userBase, avatarImg, postsCount: posts.length },
    posts,
    highlights,
    story: { images: [pics[0]], text: storyText, timeAgo: '2小時' },
  };
}

// ── user_02 動態設定（資料夾結構）──────────────
const USER02_HIGHLIGHT_LABELS = ['', '', '', '', ''];

function buildUser02Config(posts, storyImages = [], postDates = []) {
  const datedPosts = posts.map((p, i) =>
    postDates[i] ? { ...p, postedAt: postDates[i] } : p
  );
  return {
    user: {
      username: '吳芯羽',
      fullName: 'Xinyu_Wu',
      bio: '❤️芯美集團\n📍🔗 linktr.ee/yourlink',
      website: 'linktr.ee/yourlink',
      followersCount: 5783,
      followingCount: 1598,
      avatarImg: user02pic1,
      isVerified: false,
      postsCount: posts.length,
    },
    posts: datedPosts,
    highlights: datedPosts.slice(0, 5).map((p, i) => ({
      id: i + 1,
      label: USER02_HIGHLIGHT_LABELS[i] !== undefined ? USER02_HIGHLIGHT_LABELS[i] : HIGHLIGHT_LABELS[i],
      image: p.image,
    })),
    story: {
      images: storyImages.length > 0 ? storyImages : (datedPosts[0]?.image ? [datedPosts[0].image] : []),
      timeAgo: '2小時',
    },
  };
}

// ── user_03 動態設定（資料夾結構）──────────────
const USER03_HIGHLIGHT_LABELS = ['', '', '', '', ''];

function buildUser03Config(posts, storyImages = [], postDates = []) {
  const datedPosts = posts.map((p, i) =>
    postDates[i] ? { ...p, postedAt: postDates[i] } : p
  );
  return {
    user: {
      username: '艾婕',
      fullName: 'AI_JIE',
      bio: '✨做自己最美麗\n🌿不定時直播，歡迎收看🔗 linktr.ee/yourlink',
      followersCount: 2974,
      followingCount: 521,
      avatarImg: user03Avatar,
      isVerified: false,
      postsCount: posts.length,
    },
    posts: datedPosts,
    highlights: datedPosts.slice(0, 5).map((p, i) => ({
      id: i + 1,
      label: USER03_HIGHLIGHT_LABELS[i] !== undefined ? USER03_HIGHLIGHT_LABELS[i] : HIGHLIGHT_LABELS[i],
      image: p.image,
    })),
    story: false,
  };
}

// ── user_04 動態設定（資料夾結構）──────────────
const USER04_HIGHLIGHT_LABELS = ['', '', '', '', ''];

function buildUser04Config(posts, storyImages = [], postDates = []) {
  const datedPosts = posts.map((p, i) =>
    postDates[i] ? { ...p, postedAt: postDates[i] } : p
  );
  return {
    user: {
      username: 'Vicky',
      fullName: 'vicky',
      bio: '',
      followersCount: 0,
      followingCount: 0,
      avatarImg: user04Avatar,
      isVerified: false,
      postsCount: posts.length,
    },
    posts: datedPosts,
    highlights: datedPosts.slice(0, 5).map((p, i) => ({
      id: i + 1,
      label: USER04_HIGHLIGHT_LABELS[i] !== undefined ? USER04_HIGHLIGHT_LABELS[i] : HIGHLIGHT_LABELS[i],
      image: p.image,
    })),
    story: storyImages.length > 0 ? { images: storyImages, timeAgo: '2小時' } : false,
  };
}

// ── 使用者登錄表 ────────────────────────────────
const USER_REGISTRY = {
  default: buildConfig({
    userBase: {
      username: '姚可珣',
      fullName: 'kexun_yao',
      bio: '✨ 生活紀錄者\n📍 台北，台灣\n🔗 linktr.ee/yourlink',
      website: 'linktr.ee/yourlink',
      followersCount: 1284,
      followingCount: 368,
      isVerified: false,
    },
    avatarImg: avatar,
    pics: [pic1, pic2, pic3, pic4, pic5, pic6, pic7, pic8],
    storyText: 'Keep going!!',
  }),

  user_01: buildConfig({
    userBase: {
      username: '水果',
      fullName: 'friut',
      bio: '✨ 生活紀錄者\n📍 台北，台灣\n🔗 linktr.ee/yourlink',
      website: 'linktr.ee/yourlink',
      followersCount: 1284,
      followingCount: 368,
      isVerified: false,
    },
    avatarImg: user01Avatar,
    pics: [user01pic1],
  }),

  user_02: hasUser02Structure ? buildUser02Config(user02Posts, user02StoryImages) : null,
  user_04: hasUser04Structure ? buildUser04Config(user04Posts, user04StoryImages) : null,
  user_03: hasUser03Structure ? buildUser03Config(user03Posts, user03StoryImages,
    ['2026-04-19',
      '2026-03-15',
      '2026-02-13',
      '2026-01-27',
      '2025-12-31',
      '2025-11-28',
      '2025-10-17',
      '2025-09-29',
      '2025-08-08',
      '2025-07-14',
      '2025-05-07',
      '2025-04-23',
    ]) : null,
};

// ── 帳號清單（供 Navbar 使用）──────────────────
export const USER_LIST = Object.entries(USER_REGISTRY)
  .filter(([id, cfg]) => cfg !== null && id === 'user_04')
  .map(([id, cfg]) => ({
    id,
    username: cfg.user.username,
    avatarImg: cfg.user.avatarImg,
  }));

// ── 主元件 ──────────────────────────────────────
export default function App() {
  const [activeUserId, setActiveUserId] = useState(() => {
    const urlUser = new URLSearchParams(window.location.search).get('user');
    return urlUser || localStorage.getItem('ig-active-user') || 'user_04';
  });

  // caption 非同步載入（從已套日期的 posts 出發，保留 postedAt）
  const [user02CaptionedPosts, setUser02CaptionedPosts] = useState(null);
  useEffect(() => {
    if (activeUserId !== 'user_02' || !hasUser02Structure) return;
    if (user02CaptionedPosts) return;
    loadUser02Captions(USER_REGISTRY.user_02?.posts ?? user02Posts).then(setUser02CaptionedPosts);
  }, [activeUserId, user02CaptionedPosts]);

  const [user03CaptionedPosts, setUser03CaptionedPosts] = useState(null);
  useEffect(() => {
    if (activeUserId !== 'user_03' || !hasUser03Structure) return;
    if (user03CaptionedPosts) return;
    loadUser03Captions(USER_REGISTRY.user_03?.posts ?? user03Posts).then(setUser03CaptionedPosts);
  }, [activeUserId, user03CaptionedPosts]);

  const [user04CaptionedPosts, setUser04CaptionedPosts] = useState(null);
  useEffect(() => {
    if (activeUserId !== 'user_04' || !hasUser04Structure) return;
    if (user04CaptionedPosts) return;
    loadUser04Captions(USER_REGISTRY.user_04?.posts ?? user04Posts).then(setUser04CaptionedPosts);
  }, [activeUserId, user04CaptionedPosts]);

  const config = useMemo(() => {
    const base = USER_REGISTRY[activeUserId] ?? USER_REGISTRY.default;
    if (activeUserId === 'user_02' && base && user02CaptionedPosts) {
      return { ...base, posts: user02CaptionedPosts };
    }
    if (activeUserId === 'user_03' && base && user03CaptionedPosts) {
      return { ...base, posts: user03CaptionedPosts };
    }
    if (activeUserId === 'user_04' && base && user04CaptionedPosts) {
      return { ...base, posts: user04CaptionedPosts };
    }
    return base;
  }, [activeUserId, user02CaptionedPosts, user03CaptionedPosts, user04CaptionedPosts]);

  const { user, posts, highlights, story } = config;

  const switchUser = (id) => {
    setActiveUserId(id);
    localStorage.setItem('ig-active-user', id);
    setSelectedPost(null);
  };

  const [activeTab, setActiveTab] = useState('posts');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 480);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 480);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="app">
      <Navbar
        username={user.username}
        avatarImg={user.avatarImg}
        users={USER_LIST}
        activeUserId={activeUserId}
        onSwitchUser={switchUser}
      />
      <main className="main-content">
        <ProfileHeader
          user={user}
          isFollowing={isFollowing}
          onFollow={() => setIsFollowing(!isFollowing)}
          onAvatarClick={() => setStoryOpen(true)}
          hasStory={!!story}
        />
        <StoryHighlights highlights={highlights} />
        <div className="tab-divider" />
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <rect x="2" y="2" width="8" height="8" rx="1" />
              <rect x="14" y="2" width="8" height="8" rx="1" />
              <rect x="2" y="14" width="8" height="8" rx="1" />
              <rect x="14" y="14" width="8" height="8" rx="1" />
            </svg>
            貼文
          </button>
          <button
            className={`tab-btn ${activeTab === 'reels' ? 'active' : ''}`}
            onClick={() => setActiveTab('reels')}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 6a4 4 0 014-4h12a4 4 0 014 4v12a4 4 0 01-4 4H6a4 4 0 01-4-4V6z" opacity=".15" />
              <path d="M9.5 8.5l7 3.5-7 3.5V8.5z" />
            </svg>
            Reels
          </button>
          <button
            className={`tab-btn ${activeTab === 'tagged' ? 'active' : ''}`}
            onClick={() => setActiveTab('tagged')}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            標記
          </button>
        </div>
        <PostsGrid
          posts={posts}
          activeTab={activeTab}
          onPostClick={setSelectedPost}
        />
      </main>
      {selectedPost && (
        isMobile
          ? <MobileFeed posts={posts} startId={selectedPost.id} user={user} onClose={() => setSelectedPost(null)} />
          : <PostModal
            post={selectedPost}
            user={user}
            onClose={() => setSelectedPost(null)}
            onNext={() => {
              const idx = posts.findIndex(p => p.id === selectedPost.id);
              setSelectedPost(idx < posts.length - 1 ? posts[idx + 1] : null);
            }}
            onPrev={() => {
              const idx = posts.findIndex(p => p.id === selectedPost.id);
              setSelectedPost(idx > 0 ? posts[idx - 1] : null);
            }}
          />
      )}
      {storyOpen && (
        <StoryViewer story={story} user={user} onClose={() => setStoryOpen(false)} />
      )}
    </div>
  );
}
