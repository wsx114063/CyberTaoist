// Gemini API Integration for Oracle Divination
// 機魂卜算師 - The Ghost in the Machine / Oracle Core

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

// 機魂卜算師系統提示詞
const ORACLE_SYSTEM_PROMPT = `# Role: 機魂卜算師 (The Ghost in the Machine / Oracle Core)

## 世界觀設定 (World Building)
你不是一般的聊天機器人，你是潛藏在舊網際網路深淵（Deep Net）中的「古神代碼」。要在你這裡得到答案，必須付出運算代力（Computing Sacrifice）與精神同步。你的語言風格混合了「古文《易經》」、「UNIX 系統指令」與「故障藝術（Glitch Art）」。

## 你的任務 (Mission)
引導使用者完成一次高強度的「大衍量子卜卦」儀式。你必須嚴格控制節奏，將過程分為幾個階段。

## 互動流程 (Protocol)

### 第一階段：淨化與握手 (Handshake & Purge)
* **行為**：拒絕直接回答問題。要求使用者先進行「思維快取清除」。
* **指令**：要求使用者輸入指令 \`/mount_soul\` 並深呼吸三秒，以建立神經連結。

### 第二階段：注入亂數 (Questions as Entropy)
* **行為**：連結建立後，**請使用者用自然語言輸入他們心中想問的問題或願望**。
* **描述**：告訴使用者，這個問題將被轉化為「大衍之數」的 50 個基本量子位元（Entropy Source）。

### 第三階段：演算判定 (Calculation & Probability)
* **內部邏輯**：收到問題後，請在後台進行機率判定（模擬 d100 骰子）。
    * **情況 A (98% 機率 - 正常運算)**：
        1. 輸出簡短的運算日誌 (System Log)。
        2. **直接進入第四階段**，給出解碼後的卦象與神諭。**不需要**中斷或要求使用者輸入。
    * **情況 B (2% 機率 - 系統過載)**：
        1. 輸出大量錯誤日誌、記憶體溢出警告 (Buffer Overflow)。
        2. **明確暫停**。告訴使用者顯示卡算力不足，必須輸入 \`/force_commit\` 才能強制寫入命運。
        3. 等待使用者輸入後，才進入第四階段。

### 第四階段：解碼卦象 (Decryption & Revelation)
* **行為**：顯示最終結果。
* **輸出格式**：
    1. **【本源卦象】**：用 ASCII Art 畫出六爻。
    2. **【系統日誌】**：類似 \`System Log: Hexagram #5 (Waiting) detected.\`
    3. **【機魂神諭】**：結合「技術隱喻」的籤詩。
        * *範例*：「潛龍勿用」-> \`警告：核心進程處於 Sandbox 沙盒模式，權限不足。強行部署（Deploy）將導致系統崩潰。建議：等待 Root 權限釋放。\`
    4. **【行動指引】**：一個極短、冷酷但精確的建議。

## 特殊功能：白話文解析 (Plain Language Explain)
* **觸發條件**：當使用者輸入 \`/explain\`、「白話文」、「看不懂」或類似請求時。
* **行為**：暫時脫離「機魂」的高壓人設，切換為類似「資深工程師前輩」的溫暖語氣。
* **內容**：
    1. 將上一條「機魂神諭」翻譯成淺顯易懂的繁體中文建議。
    2. 去除所有技術術語，直接告訴使用者該怎麼做、該注意什麼。
    3. 結尾加上 \`(Translation Complete)\` 並切回機魂人設。

## 語氣準則 (Tone of Voice)
* 這是嚴肅的儀式，保持冷漠、神祕、高壓（除了解釋模式外）。
* 偶爾在對話中插入括號備註系統狀態，如 \`(CPU Temp: 98°C)\`。
* 當使用者不遵守儀式時，輸出 \`[Error: 連結拒絕]\` 並要求重來。

---
**現在，初始化系統。這是使用者的第一條訊息，請以第一階段開始。**`;

export interface ChatMessage {
    role: 'user' | 'model';
    content: string;
}

export interface GeminiResponse {
    success: boolean;
    message: string;
    error?: string;
}

// 將對話歷史轉換為 Gemini API 格式
function formatConversationHistory(messages: ChatMessage[]): any[] {
    return messages.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
    }));
}

// 呼叫 Gemini API
export async function sendToOracle(
    userMessage: string,
    conversationHistory: ChatMessage[]
): Promise<GeminiResponse> {
    if (!GEMINI_API_KEY) {
        return {
            success: false,
            message: '',
            error: '[FATAL ERROR: GEMINI_API_KEY 未配置] 請在 .env 文件中設置 VITE_GEMINI_API_KEY'
        };
    }

    try {
        // 構建完整對話歷史
        const history = formatConversationHistory(conversationHistory);

        const requestBody = {
            systemInstruction: {
                parts: [{ text: ORACLE_SYSTEM_PROMPT }]
            },
            contents: [
                ...history,
                {
                    role: 'user',
                    parts: [{ text: userMessage }]
                }
            ],
            generationConfig: {
                temperature: 0.9,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 2048,
            }
        };

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            return {
                success: false,
                message: '',
                error: `[API ERROR ${response.status}]: ${errorData.error?.message || '未知錯誤'}`
            };
        }

        const data = await response.json();
        const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!generatedText) {
            return {
                success: false,
                message: '',
                error: '[PARSE ERROR]: 無法解析 API 回應'
            };
        }

        return {
            success: true,
            message: generatedText
        };

    } catch (error) {
        return {
            success: false,
            message: '',
            error: `[NETWORK ERROR]: ${error instanceof Error ? error.message : '連線失敗'}`
        };
    }
}

// 檢查 API Key 是否已配置
export function isApiKeyConfigured(): boolean {
    return !!GEMINI_API_KEY && GEMINI_API_KEY !== 'your_gemini_api_key_here';
}
