# IG-PAGE — Claude Code 專案說明

## 專案概述
Instagram 個人頁面仿製，純前端 React，無後端、無資料庫。

## 技術棧
- React 18 (Create React App)
- Plain CSS（每個元件有對應的 .css 檔）
- 無 TypeScript、無 UI library、無狀態管理套件

## 檔案結構
```
src/
├── App.js                  ← 主頁面，所有 mock 資料在這裡
├── components/
│   ├── Navbar.js/css       ← 頂部導覽列
│   ├── ProfileHeader.js/css← 頭像、追蹤數、個人資料
│   ├── StoryHighlights.js/css ← 限時動態精選
│   ├── PostsGrid.js/css    ← 九宮格貼文
│   └── PostModal.js/css    ← 點擊貼文的彈窗
└── assets/
    ├── pic/
    ├── avatar.png
    ├── avatarData.js
    └── still_moved.jpg
```

## Mock 資料位置（App.js）
- `mockUser` — 使用者資料（username, bio, 追蹤數等）
- `mockHighlights` — 限時動態精選清單
- `mockPosts` — 42 筆貼文（顏色佔位圖）

## 開發規範
- 不引入新 dependency（除非任務明確要求）
- CSS 類名用 kebab-case
- 元件各自有對應 .css，不混用
- 資料統一在 App.js 管理，向下 props 傳遞
- 請注意手機螢幕兼容(以400px為準)

## 啟動方式
```bash
npm start   # http://localhost:3000
```

---

## 如何提需求（TASK.md 格式）

在專案根目錄建立 `TASK.md`，內容如下格式：

```markdown
## 任務：[功能名稱]
**目標：** 一句話說明要做什麼

**需求：**
- 具體需求 1
- 具體需求 2

**限制：**
- 不能動到 xxx 元件
- 保持現有 CSS 變數
```

然後告訴我：「照 TASK.md 開發」即可。
