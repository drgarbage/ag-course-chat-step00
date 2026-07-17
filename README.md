# Class 01 Example01

## 目標

用 AntiGravity 透過提示詞快速建立一個 web 對話介面。

第一堂課為 3 小時學科，不要求完整實作與 API 串接。這個範例只作為講師短示範，讓學員理解 AI Agent 輔助開發的流程，並看到一個可以開啟、可以操作、可以延伸的前端介面。

## 這堂只做

- 使用 AntiGravity 撰寫需求提示詞
- 產生 `index.html`
- 產生 `styles.css`
- 產生 `app.js`
- 建立使用者訊息與 AI 假回覆
- 顯示簡單對話紀錄

## 不做

- 不串接 Gemini API
- 不處理 API key
- 不加入後端伺服器
- 不做 RAG
- 不做 Tool Calling

## AntiGravity Prompt

請在 AntiGravity 中輸入以下提示詞：

```text
請建立一個簡單的 web 對話介面，使用 HTML、CSS、JavaScript，不要使用任何前端框架。

需求：
1. 建立 index.html、styles.css、app.js。
2. 畫面要有標題「我的第一個 AI 助理」。
3. 左側或上方有一個文字輸入框，讓使用者輸入訊息。
4. 有一個「送出」按鈕。
5. 按下送出後，把使用者訊息加入對話紀錄。
6. 系統用假資料回覆：「這是 AI 助理的示範回覆，我收到你的訊息了。」
7. 對話紀錄要區分「使用者」與「AI 助理」。
8. 版面要簡單清楚，適合教學示範。
9. 不要串接任何 API。
10. 程式碼請保持簡短，方便初學者理解。

完成後請說明每個檔案的用途。
```

## 操作方式

1. 講師在 AntiGravity 開啟 `class01/example01`。
2. 貼上上方 prompt。
3. 示範讓 AntiGravity 產生或修改檔案。
4. 用瀏覽器開啟 `index.html`。
5. 輸入訊息並按「送出」。
6. 說明這個介面會在第二堂術科繼續擴充。

## 完成標準

本堂作為學科示範，學員理解以下項目即可：

- AntiGravity 可以根據清楚 prompt 產生 web 介面
- `index.html`、`styles.css`、`app.js` 各自負責不同工作
- 第一堂只用假回覆，不串接 API
- 第二堂術科會讓學員實際下提示詞與修改功能

## 檔案說明

- `index.html`：頁面結構
- `styles.css`：畫面樣式
- `app.js`：對話互動邏輯
