# ☯️ CyberTaoist (茅山科技)

**MAOSHAN.TECH | 陰陽轉化運算中心**

CyberTaoist 是一個結合傳統道教文化與賽博龐克美學的 Web 應用程式。透過數位化的儀式，為現代人提供心靈寄託與命運指引。

![CyberTaoist Interface](https://via.placeholder.com/800x400?text=CyberTaoist+Preview)

## ✨ 特色功能

*   **✍️ 畫符改運 (Cyber Talisman)**：
    *   數位畫符體驗，系統根據繪製精準度評分。
    *   支援五行符咒（金、木、水、火、土）與二十種不同功效的靈符。
    *   內建「機魂評分系統」與籤詩解讀。
*   **🔮 機魂卜算師 (Oracle Core)**：
    *   基於 Gemini AI 的量子卜卦系統。
    *   沈浸式終端機介面 (Terminal UI)。
    *   嚴謹的四階段儀式：淨化、亂數注入、運算過載、解碼卦象。
    *   支援 `/explain` 指令，將艱澀的籤詩轉譯為白話文建議。
*   **📅 八字算命 (Fate Calculation)**：
    *   自動排盤系統，分析本命元神與五行喜用。
    *   提供個人化的補運建議。

## 🚀 快速開始

### 1. 安裝依賴

確保您的電腦已安裝 [Node.js](https://nodejs.org/) (建議 v18+)。

```bash
git clone https://github.com/your-username/cyber-taoist.git
cd cyber-taoist
npm install
```

### 2. 環境設定 (.env)

本專案使用 Google Gemini API 進行卜卦運算。您需要申請一組 API Key。

1.  複製範例設定檔：
    ```bash
    cp .env.example .env
    ```
2.  編輯 `.env` 檔案，填入您的 API Key：
    ```properties
    # .env
    VITE_GEMINI_API_KEY=您的_Google_Gemini_API_Key
    ```
    > 💡 **取得 API Key**: 前往 [Google AI Studio](https://aistudio.google.com/) 申請。

### 3. 啟動開發伺服器

```bash
npm run dev
```
啟動後，請在瀏覽器開啟 `http://localhost:5173`。

## 📖 使用指南：機魂卜算師

機魂卜算師是一個高互動性的 AI 角色，請遵循以下儀式流程：

1.  **建立連結**：
    *   進入介面後，輸入指令 `/mount_soul` 初始化系統。
2.  **注入亂數 (提問)**：
    *   輸入您心中想問的問題或願望（例如：「我該換工作嗎？」）。
    *   系統會將您的問題視為「亂數來源」進行運算。
3.  **運算過載**：
    *   系統會模擬複雜的運算過程。
    *   若出現「系統過載」或「算力不足」的提示，請依照指示輸入 `/force_commit` 強制寫入命運。
4.  **解讀神諭**：
    *   系統將顯示卦象與籤詩。
    *   **看不懂？** 輸入 `/explain` 或「白話文」，機魂將切換為「資深工程師」模式為您解析。

## 🛠️ 技術棧

*   **Framework**: React + Vite
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS
*   **AI Integration**: Google Gemini API
*   **Icons**: Lucide React

## 📄 授權

MIT License
