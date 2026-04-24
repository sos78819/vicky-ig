import mammoth from 'mammoth';

// ── 掃描 user_02 資料夾（build-time，webpack require.context）──────────
const imgCtx = require.context(
  '../assets/pic/user_02',
  true,
  /\.(jpe?g|png|gif|webp)$/i
);

const docxCtx = require.context(
  '../assets/pic/user_02',
  true,
  /\.docx$/i
);

const TIME_AGO = [
  '1小時前','2天前','1週前','3天前','5天前',
  '2週前','1個月前','3週前','2個月前','3個月前','半年前','1年前',
];

function parsePostsSync() {
  const postMap = {};

  imgCtx.keys().forEach(key => {
    // key: './post01/01.jpg'
    const match = key.match(/^\.\/(post\d+)\//i);
    if (!match) return;
    const folder = match[1].toLowerCase();
    if (!postMap[folder]) postMap[folder] = { images: [], docxUrl: null };
    postMap[folder].images.push({ key, src: imgCtx(key) });
  });

  docxCtx.keys().forEach(key => {
    const match = key.match(/^\.\/(post\d+)\//i);
    if (!match) return;
    const folder = match[1].toLowerCase();
    if (postMap[folder]) postMap[folder].docxUrl = docxCtx(key);
  });

  const folders = Object.keys(postMap).sort();
  const newest = new Date('2026-04-23');
  const oldest = new Date('2024-12-31');
  const totalMs = newest - oldest;
  const n = folders.length;
  return folders.map((folder, i) => {
      const images = postMap[folder].images
        .sort((a, b) => a.key.localeCompare(b.key, undefined, { numeric: true }))
        .map(img => img.src);
      const ratio = n > 1 ? i / (n - 1) : 0;
      const postedAt = new Date(newest - ratio * totalMs).toISOString();
      return {
        id: i + 1,
        images,
        image: images[0],
        docxUrl: postMap[folder].docxUrl,
        likes: Math.floor(Math.random() * 800) + 20,
        comments: Math.floor(Math.random() * 60) + 1,
        caption: '',
        timeAgo: TIME_AGO[i % TIME_AGO.length],
        postedAt,
      };
    });
}

export const user02Posts = parsePostsSync();
export const hasUser02Structure = user02Posts.length > 0;

// ── story 資料夾圖片（限動用）──────────────────────────────────────────────
const storyCtx = require.context('../assets/pic/user_02/story', false, /\.(jpe?g|png|gif|webp)$/i);
export const user02StoryImages = storyCtx.keys().sort().map(key => storyCtx(key));

// ── 非同步載入所有 docx caption ──────────────────────────────────────────
export async function loadUser02Captions(posts) {
  return Promise.all(posts.map(async post => {
    if (!post.docxUrl) return post;
    try {
      const res = await fetch(post.docxUrl);
      const buf = await res.arrayBuffer();
      const { value } = await mammoth.extractRawText({ arrayBuffer: buf });
      return { ...post, caption: value.trim() };
    } catch {
      return post;
    }
  }));
}
