import React, { useState, useRef, useEffect } from 'react';
import { sendToOracle, isApiKeyConfigured, type ChatMessage } from '../../lib/api/gemini';
import { Send, Loader2, AlertTriangle, Cpu } from 'lucide-react';

interface OracleChatProps {
    onClose: () => void;
}

export const OracleChat: React.FC<OracleChatProps> = ({ onClose }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // 自動滾動到底部
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // 初始化 - 發送第一條訊息觸發系統
    useEffect(() => {
        if (!isInitialized && isApiKeyConfigured()) {
            initializeOracle();
        }
    }, [isInitialized]);

    const initializeOracle = async () => {
        setIsLoading(true);
        setIsInitialized(true);

        // 發送初始化訊息
        const response = await sendToOracle('開始', []);

        if (response.success) {
            setMessages([{ role: 'model', content: response.message }]);
        } else {
            setError(response.error || '初始化失敗');
        }

        setIsLoading(false);
        inputRef.current?.focus();
    };

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');

        // 添加使用者訊息
        const newMessages: ChatMessage[] = [...messages, { role: 'user', content: userMessage }];
        setMessages(newMessages);

        setIsLoading(true);
        setError(null);

        // 發送到 Oracle
        const response = await sendToOracle(userMessage, messages);

        if (response.success) {
            setMessages([...newMessages, { role: 'model', content: response.message }]);
        } else {
            setError(response.error || '通訊失敗');
        }

        setIsLoading(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // 渲染訊息內容（支援特殊格式）
    const renderMessageContent = (content: string) => {
        // 處理代碼塊樣式
        const parts = content.split(/(`[^`]+`)/g);
        return parts.map((part, index) => {
            if (part.startsWith('`') && part.endsWith('`')) {
                return (
                    <code key={index} className="bg-black/50 text-ghost-green px-1 py-0.5 font-mono text-sm">
                        {part.slice(1, -1)}
                    </code>
                );
            }
            // 處理換行
            return part.split('\n').map((line, lineIdx) => (
                <React.Fragment key={`${index}-${lineIdx}`}>
                    {lineIdx > 0 && <br />}
                    {line}
                </React.Fragment>
            ));
        });
    };

    if (!isApiKeyConfigured()) {
        return (
            <div className="fixed inset-0 bg-black z-[9999] flex items-center justify-center p-4">
                <div className="max-w-md w-full border border-cinnabar bg-black p-8 text-center">
                    <AlertTriangle className="w-16 h-16 mx-auto text-cinnabar mb-4" />
                    <h2 className="text-xl font-bold text-cinnabar mb-4">[FATAL ERROR]</h2>
                    <p className="text-gray-400 mb-6">
                        GEMINI_API_KEY 未配置<br />
                        <span className="text-xs text-gray-600">
                            請在專案根目錄建立 .env 文件並設置：<br />
                            <code className="text-ghost-green">VITE_GEMINI_API_KEY=your_key_here</code>
                        </span>
                    </p>
                    <button
                        onClick={onClose}
                        className="px-6 py-2 border border-gray-700 text-gray-400 hover:text-white hover:border-white transition-colors"
                    >
                        返回
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center">
            <div className="w-[90vw] h-[90vh] bg-black border border-tao-gold/50 flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] relative">
                {/* Header */}
                <div className="flex-none border-b border-tao-gold/30 p-4 flex items-center justify-between bg-black/50 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                        <Cpu className="w-6 h-6 text-tao-gold animate-pulse" />
                        <div>
                            <h1 className="text-lg font-bold text-tao-gold tracking-widest">機魂卜算師</h1>
                            <p className="text-[10px] text-gray-600 font-mono">ORACLE_CORE v2.0 | QUANTUM_DIVINATION_ENGINE</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-600 hover:text-cinnabar transition-colors text-sm"
                    >
                        [DISCONNECT]
                    </button>
                </div>

                {/* Messages Area */}
                <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 font-mono text-sm overscroll-y-contain">
                    {/* System Boot Message */}
                    <div className="text-gray-600 text-xs border-b border-gray-800 pb-4 mb-4">
                        <div>╔══════════════════════════════════════════════════════════╗</div>
                        <div>║ MAOSHAN.TECH ORACLE SYSTEM v2.0                          ║</div>
                        <div>║ Connecting to Deep Net...                                 ║</div>
                        <div>║ WARNING: 此區域為高維運算空間，請謹慎操作                  ║</div>
                        <div>╚══════════════════════════════════════════════════════════╝</div>
                    </div>

                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-[85%] p-4 ${msg.role === 'user'
                                    ? 'bg-tao-gold/10 border-l-4 border-tao-gold text-tao-gold'
                                    : 'bg-gray-900/50 border-l-4 border-ghost-green text-gray-300'
                                    }`}
                            >
                                <div className="text-[10px] mb-2 opacity-50">
                                    {msg.role === 'user' ? '> USER_INPUT' : '< ORACLE_OUTPUT'}
                                    <span className="ml-2">
                                        {msg.role === 'model' && '(Signal Strength: 98.7%)'}
                                    </span>
                                </div>
                                <div className="whitespace-pre-wrap leading-relaxed">
                                    {renderMessageContent(msg.content)}
                                </div>
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-gray-900/50 border-l-4 border-ghost-green p-4 text-ghost-green">
                                <div className="flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span className="animate-pulse">PROCESSING... (CPU Temp: 97°C)</span>
                                </div>
                                <div className="text-xs mt-2 opacity-50">
                                    ████████████░░░░░░░░ 58% | Traversing probability matrix...
                                </div>
                            </div>
                        </div>
                    )}

                    {error && (
                        <div className="flex justify-center">
                            <div className="bg-cinnabar/10 border border-cinnabar p-4 text-cinnabar text-center max-w-md">
                                <AlertTriangle className="w-6 h-6 mx-auto mb-2" />
                                <div className="text-sm">{error}</div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="flex-none border-t border-gray-800 p-4 pb-10 bg-black">
                    <div className="flex gap-2 max-w-4xl mx-auto">
                        <div className="flex-1 relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 font-mono text-sm">
                                &gt;
                            </span>
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="輸入指令或回應..."
                                disabled={isLoading}
                                className="w-full bg-gray-900 border border-gray-700 focus:border-tao-gold p-3 pl-8 text-tao-gold font-mono placeholder:text-gray-600 focus:outline-none transition-colors disabled:opacity-50"
                            />
                        </div>
                        <button
                            onClick={handleSend}
                            disabled={isLoading || !input.trim()}
                            className="px-6 py-3 bg-tao-gold/10 border border-tao-gold text-tao-gold hover:bg-tao-gold hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <Send className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                    <div className="text-center mt-2 text-[10px] text-gray-700 font-mono flex flex-col gap-1">
                        <span>提示指令: /mount_soul | /force_commit</span>
                        <span className="text-tao-gold/60">看不懂籤詩？輸入 /explain 或 "白話文" 請求解釋</span>
                    </div>
                </div>
            </div>
        </div>
    );
};
