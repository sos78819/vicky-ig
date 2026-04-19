# IG-PAGE — Instagram 個人頁面 React 專案

## 快速啟動

### 第一步：安裝 Node.js（如果還沒裝）
前往 https://nodejs.org 下載並安裝 LTS 版本。

### 第二步：安裝依賴套件
打開終端機（命令提示字元 / PowerShell），進入專案資料夾：

```bash
cd C:\Users\linyc\Desktop\IG-PAGE
npm install
```

### 第三步：啟動開發伺服器

```bash
npm start
```

瀏覽器會自動開啟 http://localhost:3000

---

## 專案結構

```
IG-PAGE/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js / .css        ← 頂部導覽列
│   │   ├── ProfileHeader.js / .css ← 個人資料區（頭像、追蹤數）
│   │   ├── StoryHighlights.js/.css ← 限時動態精選
│   │   ├── PostsGrid.js / .css     ← 貼文九宮格
│   │   └── PostModal.js / .css     ← 點擊貼文的彈窗
│   ├── App.js                      ← 主頁面＋資料設定
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## 如何自訂

### 修改個人資料
打開 `src/App.js`，找到 `mockUser` 物件：

```js
const mockUser = {
  username: 'your.username',   // ← 改這裡
  fullName: '你的名字',         // ← 改這裡
  bio: '✨ 生活紀錄者\n📍 台北', // ← 改這裡（\n 換行）
  postsCount: 42,
  followersCount: 1284,
  followingCount: 368,
};
```

### 替換大頭貼
在 `src/components/ProfileHeader.js` 中，把 `.avatar` 的 `background: #c9c9c9` 改成：
```css
background-image: url('你的圖片路徑');
background-size: cover;
```

### 修改精選限時動態
在 `src/App.js` 找到 `mockHighlights`，新增或修改項目。

### 新增真實貼文圖片
在 `PostsGrid.js` 的 `.post-thumb` 中加入 `background-image`。
