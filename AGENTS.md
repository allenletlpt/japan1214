# 專案工作流程規範

處理本專案（`japan1214`）的網站修改時，請遵守以下流程：

1. **每次修改網站必更新時間**：每次修改網站內容時，必須同步更新 `index.html` 頁首右上角 `#update-badge` 的更新時間（`.ub-short` 與 `.ub-full` 的 `<time datetime="...">` 與顯示文字，皆使用目前台灣時間 `+08:00`，格式分別為 `MM/DD HH:MM` 與 `YYYY/MM/DD HH:MM（台灣時間）`）。
2. **修改後自動推送至 GitHub**：完成修改後，自動執行 `git add`、`git commit` 並 `git push origin main` 上傳至 `https://github.com/allenletlpt/japan1214.git`。
3. **推送後於 Antigravity 內建瀏覽器預覽確認**：推送完成後，使用 Antigravity 內建瀏覽器（`browser` subagent）開啟線上網址 `https://allenletlpt.github.io/japan1214/`，確認修改內容與右上角更新時間皆已正確更新（若遇 GitHub Pages 部署延遲或快取，稍候並重新載入確認）。
