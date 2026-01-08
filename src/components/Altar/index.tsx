import React, { useState } from 'react';
import { DestinyEngine } from '../../lib/taoism/lunar';
import { PATTERNS_BY_ELEMENT, ALL_PATTERNS, PATTERNS_BY_CATEGORY, type TalismanPattern } from '../../lib/taoism/patterns';
import { getFortunePoem, type FortunePoem } from '../../lib/taoism/poems';
import { type ValidationResult } from '../Talisman/Validator';
import { CyberBrush } from '../Talisman/CyberBrush';
import { LuopanBackground } from './LuopanBackground';
import { DigitalCandle } from './DigitalCandle';
import { CyberTaoistHead } from './CyberTaoistHead';
import { TalismanFrame } from './TalismanFrame';
import { OracleChat } from '../Oracle/OracleChat';
import { Sparkles, Zap, RotateCcw, ChevronDown } from 'lucide-react';
import talismanBg from '../../assets/talisman_bg.jpg';

// 品質等級對應的樣式
const GRADE_STYLES: Record<string, { color: string; glow: string; bg: string }> = {
    '上上': { color: 'text-tao-gold', glow: 'text-glow-gold', bg: 'bg-tao-gold/20' },
    '上': { color: 'text-tao-gold', glow: '', bg: 'bg-tao-gold/10' },
    '中': { color: 'text-gray-300', glow: '', bg: 'bg-gray-500/10' },
    '下': { color: 'text-orange-400', glow: '', bg: 'bg-orange-500/10' },
    '下下': { color: 'text-cinnabar', glow: 'text-glow-red', bg: 'bg-cinnabar/20' }
};

export const Altar: React.FC = () => {
    const [step, setStep] = useState<'INIT' | 'FORTUNE' | 'FATE' | 'SELECT' | 'RITUAL' | 'CALCULATING' | 'REVELATION' | 'ORACLE'>('INIT');
    const [birthDate, setBirthDate] = useState('');
    const [destinyData, setDestinyData] = useState<any>(null);
    const [targetPattern, setTargetPattern] = useState<TalismanPattern | null>(null);
    const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
    const [fortunePoem, setFortunePoem] = useState<FortunePoem | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const handleCalculateFate = () => {
        if (!birthDate) return;
        const result = DestinyEngine.calculate(new Date(birthDate));
        setDestinyData(result);
        setStep('FATE');
    };

    const startRitual = (pattern?: TalismanPattern) => {
        if (pattern) {
            setTargetPattern(pattern);
            setStep('RITUAL');
            return;
        }

        // 自動選擇補運符咒
        if (!destinyData) return;
        const rawLuckyElement = destinyData.luckyElement.split(' ')[0];

        let autoPattern = PATTERNS_BY_ELEMENT['Metal'];
        if (PATTERNS_BY_ELEMENT[rawLuckyElement]) {
            autoPattern = PATTERNS_BY_ELEMENT[rawLuckyElement];
        } else {
            autoPattern = ALL_PATTERNS[Math.floor(Math.random() * ALL_PATTERNS.length)];
        }

        setTargetPattern(autoPattern);
        setStep('RITUAL');
    };

    const handleTalismanComplete = (result: ValidationResult) => {
        setValidationResult(result);
        const poem = getFortunePoem(result.grade);
        setFortunePoem(poem);

        // Play spell animation
        setStep('CALCULATING');
    };

    const resetAll = () => {
        setStep('INIT');
        setBirthDate('');
        setDestinyData(null);
        setTargetPattern(null);
        setValidationResult(null);
        setFortunePoem(null);
        setSelectedCategory(null);
    };

    const goToSelect = () => {
        setStep('SELECT');
    };

    return (
        <div className="min-h-screen bg-cyber-void text-tao-gold p-4 font-mono relative flex flex-col items-center">
            {/* Background Layers */}
            <LuopanBackground />
            <div className="scanline"></div>

            {/* Foreground Ornaments */}
            <DigitalCandle position="left" />
            <DigitalCandle position="right" />

            {/* Main Content Area */}
            <main className="z-30 w-full max-w-5xl flex flex-col items-center gap-8 relative">

                {step === 'INIT' && (
                    <div className="flex flex-col gap-8 items-center w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Taoist Figure - Centered at top */}
                        <div className="flex flex-col items-center">
                            <CyberTaoistHead />
                            <h1 className="text-3xl font-serif font-bold tracking-[0.5em] text-glow-gold mt-4">茅山科技</h1>
                            <div className="text-[10px] text-ghost-green tracking-widest mt-1">MAOSHAN.TECH | 陰陽轉化運算中心</div>
                        </div>

                        {/* Horizontal Divider */}
                        <div className="w-full max-w-4xl h-[2px] bg-gradient-to-r from-transparent via-tao-gold to-transparent"></div>

                        {/* Feature Cards - Horizontal Layout with Talisman Background */}
                        <div className="flex flex-row gap-[10%] w-full justify-center flex-wrap px-4">

                            {/* Card 1: 畫符改運 */}
                            <div className="w-72 h-[380px] border-2 border-tao-gold/50 bg-black/90 relative group hover:border-tao-gold hover:bg-tao-gold/5 transition-all duration-300 cursor-pointer flex flex-col overflow-hidden"
                                onClick={() => setStep('SELECT')}>
                                {/* Talisman Background */}
                                <div
                                    className="absolute inset-0 opacity-50 transition-opacity duration-300"
                                    style={{
                                        backgroundImage: `url(${talismanBg})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'no-repeat'
                                    }}
                                ></div>

                                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-tao-gold"></div>
                                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-tao-gold"></div>
                                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-tao-gold"></div>
                                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-tao-gold"></div>

                                <div className="text-center flex-1 flex flex-col justify-center p-6 relative z-10">
                                    <div className="text-6xl mb-6">✍️</div>
                                    <h3 className="text-2xl font-serif font-bold text-tao-gold mb-3 tracking-widest group-hover:text-glow-gold">
                                        畫符改運
                                    </h3>
                                    <p className="text-sm text-gray-400 mb-4">
                                        繪製靈符 · 補運轉命
                                    </p>
                                </div>
                                <div className="text-xs text-tao-gold/60 font-mono text-center border-t border-tao-gold/20 p-4 relative z-10 bg-black/60">
                                    20種符咒 | 五級評分 | 籤詩解讀
                                </div>
                            </div>

                            {/* Card 2: 機魂卜算師 */}
                            <div className="w-72 h-[380px] border-2 border-ghost-green/50 bg-black/90 relative group hover:border-ghost-green hover:bg-ghost-green/5 transition-all duration-300 cursor-pointer flex flex-col overflow-hidden"
                                onClick={() => setStep('ORACLE')}>
                                {/* Talisman Background */}
                                <div
                                    className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                                    style={{
                                        backgroundImage: `url(${talismanBg})`,
                                        backgroundSize: '60px auto',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'repeat'
                                    }}
                                ></div>

                                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-ghost-green"></div>
                                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-ghost-green"></div>
                                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-ghost-green"></div>
                                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-ghost-green"></div>

                                <div className="text-center flex-1 flex flex-col justify-center p-6 relative z-10">
                                    <div className="text-6xl mb-6">🔮</div>
                                    <h3 className="text-2xl font-serif font-bold text-ghost-green mb-3 tracking-widest group-hover:text-glow-green">
                                        機魂卜算師
                                    </h3>
                                    <p className="text-sm text-gray-400 mb-4">
                                        量子卜卦 · 神諭解讀
                                    </p>
                                </div>
                                <div className="text-xs text-ghost-green/60 font-mono text-center border-t border-ghost-green/20 p-4 relative z-10 bg-black/60">
                                    LLM AI | 四階儀式 | 易經卦象
                                </div>
                            </div>

                            {/* Card 3: 算命 */}
                            <div className="w-72 h-[380px] border-2 border-cinnabar/50 bg-black/90 relative group hover:border-cinnabar hover:bg-cinnabar/5 transition-all duration-300 cursor-pointer flex flex-col overflow-hidden"
                                onClick={() => setStep('FORTUNE')}>
                                {/* Talisman Background */}
                                <div
                                    className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300"
                                    style={{
                                        backgroundImage: `url(${talismanBg})`,
                                        backgroundSize: '60px auto',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'repeat'
                                    }}
                                ></div>

                                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cinnabar"></div>
                                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cinnabar"></div>
                                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cinnabar"></div>
                                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cinnabar"></div>

                                <div className="text-center flex-1 flex flex-col justify-center p-6 relative z-10">
                                    <div className="text-6xl mb-6">📅</div>
                                    <h3 className="text-2xl font-serif font-bold text-cinnabar mb-3 tracking-widest group-hover:text-glow-red">
                                        算命
                                    </h3>
                                    <p className="text-sm text-gray-400 mb-4">
                                        八字命理 · 五行分析
                                    </p>
                                </div>
                                <div className="text-xs text-cinnabar/60 font-mono text-center border-t border-cinnabar/20 p-4 relative z-10 bg-black/60">
                                    天干地支 | 喜用神 | 命理推算
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {step === 'FORTUNE' && (
                    <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="border-2 border-cinnabar bg-black/90 p-8 relative">
                            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cinnabar"></div>
                            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cinnabar"></div>
                            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cinnabar"></div>
                            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cinnabar"></div>

                            <div className="text-center mb-8">
                                <div className="text-6xl mb-4">📅</div>
                                <h2 className="text-3xl font-serif font-bold text-cinnabar tracking-widest text-glow-red">
                                    算命 · 命理分析
                                </h2>
                                <p className="text-sm text-gray-500 mt-2 font-mono">FORTUNE_CALCULATION.SYS</p>
                            </div>

                            <div className="mb-8">
                                <label className="block text-sm text-gray-400 mb-3 text-center">
                                    ▌ 請輸入您的出生日期
                                </label>
                                <input
                                    type="date"
                                    value={birthDate}
                                    onChange={(e) => setBirthDate(e.target.value)}
                                    className="w-full bg-black border-2 border-gray-700 p-4 text-xl focus:border-cinnabar focus:outline-none text-tao-gold transition-all font-mono text-center"
                                    autoFocus
                                />
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => setStep('INIT')}
                                    className="flex-1 px-4 py-3 border border-gray-700 text-gray-400 hover:text-white hover:border-white transition-colors"
                                >
                                    ← 返回
                                </button>
                                <button
                                    onClick={() => {
                                        if (birthDate) {
                                            handleCalculateFate();
                                        }
                                    }}
                                    disabled={!birthDate}
                                    className="flex-1 px-4 py-3 bg-cinnabar/10 border-2 border-cinnabar text-cinnabar hover:bg-cinnabar hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold tracking-widest"
                                >
                                    開始算命
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {step === 'FATE' && destinyData && (
                    <div className="w-full animate-in zoom-in-95 duration-500">
                        <div className="grid grid-cols-2 gap-4 mb-6 text-center">
                            <div className="p-4 border border-tao-gold/30 bg-black/60 relative overflow-hidden group">
                                <h3 className="text-xs text-gray-500 mb-1 tracking-widest">本命元神 [DAY_MASTER]</h3>
                                <p className="text-4xl text-white font-serif font-bold mt-2 text-glow-gold">{destinyData.dayMaster.split(' ')[0]}</p>
                                <p className="text-xs text-tao-gold font-mono mt-1">{destinyData.dayMaster.split(' ')[1]}</p>
                            </div>
                            <div className="p-4 border border-tao-gold/30 bg-black/60 relative overflow-hidden group">
                                <h3 className="text-xs text-gray-500 mb-1 tracking-widest">命理所缺 [NULL_PTR]</h3>
                                <p className="text-4xl text-cinnabar font-serif font-bold mt-2 text-glow-red">{destinyData.luckyElement.split(' ')[1].replace(/[\[\]]/g, '')}</p>
                                <p className="text-xs text-tao-gold font-mono mt-1">{destinyData.luckyElement.split(' ')[0]}</p>
                            </div>
                        </div>

                        <div className="text-center p-6 bg-dark-wood border-t-2 border-b-2 border-tao-gold/50 my-4">
                            <p className="text-md text-gray-300 mb-6 max-w-md mx-auto leading-relaxed font-serif">
                                <span className="text-cinnabar font-bold">[系統警告]</span> 檢測到命盤五行流轉不暢。<br />
                                <span className="font-mono text-xs text-ghost-green">ERROR: FIVE_ELEMENTS_IMBALANCE</span>
                                <br /><br />
                                請選擇符咒進行<span className="text-tao-gold font-bold text-glow-gold">「改運儀式」</span>
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={() => startRitual()}
                                    className="px-8 py-3 border-2 border-tao-gold text-tao-gold hover:bg-tao-gold hover:text-black transition-all box-glow-gold font-bold tracking-[0.2em]"
                                >
                                    自動補運靈符
                                </button>
                                <button
                                    onClick={goToSelect}
                                    className="px-8 py-3 border border-gray-600 text-gray-400 hover:border-tao-gold hover:text-tao-gold transition-all font-bold tracking-[0.2em]"
                                >
                                    選擇符咒
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {step === 'SELECT' && (
                    <div className="w-full animate-in fade-in duration-500">
                        <h2 className="text-xl font-serif text-center mb-6 tracking-widest">選擇靈符</h2>

                        {/* Category Tabs */}
                        <div className="flex flex-wrap justify-center gap-2 mb-6">
                            {Object.keys(PATTERNS_BY_CATEGORY).map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                                    className={`px-4 py-2 border text-sm transition-all ${selectedCategory === cat
                                        ? 'border-tao-gold bg-tao-gold/20 text-tao-gold'
                                        : 'border-gray-700 text-gray-400 hover:border-tao-gold/50'
                                        }`}
                                >
                                    {cat}符
                                    <ChevronDown size={14} className={`inline ml-1 transition-transform ${selectedCategory === cat ? 'rotate-180' : ''}`} />
                                </button>
                            ))}
                        </div>

                        {/* Pattern Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-[400px] overflow-y-auto p-2">
                            {(selectedCategory ? PATTERNS_BY_CATEGORY[selectedCategory] : ALL_PATTERNS).map(pattern => (
                                <button
                                    key={pattern.id}
                                    onClick={() => startRitual(pattern)}
                                    className="p-3 border border-gray-700 bg-black/60 hover:border-tao-gold hover:bg-tao-gold/10 transition-all text-left group"
                                >
                                    <div className="text-sm font-bold text-tao-gold group-hover:text-glow-gold truncate">{pattern.name}</div>
                                    <div className="text-[10px] text-gray-500 mt-1">{pattern.category} · {pattern.element}</div>
                                    <div className="text-xs text-gray-400 mt-2 line-clamp-2">{pattern.description}</div>
                                </button>
                            ))}
                        </div>

                        <div className="text-center mt-6">
                            <button
                                onClick={() => setStep('INIT')}
                                className="text-xs text-gray-500 hover:text-white transition-colors"
                            >
                                ← 返回首頁
                            </button>
                        </div>
                    </div>
                )}

                {step === 'RITUAL' && targetPattern && (
                    <div className="flex flex-col items-center animate-in fade-in duration-500 w-full">
                        <div className="mb-4 flex flex-col items-center gap-2">
                            <div className="flex items-center gap-2 text-cinnabar bg-black px-6 py-2 border-l-4 border-r-4 border-cinnabar">
                                <Zap size={18} />
                                <span className="tracking-widest font-bold text-lg">請畫：{targetPattern.name}</span>
                            </div>
                            <span className="text-xs text-ghost-green font-mono tracking-wider">{targetPattern.description}</span>
                            <span className="text-[10px] text-gray-500">{targetPattern.category}符 · {targetPattern.element}</span>
                        </div>

                        <TalismanFrame>
                            <CyberBrush
                                pattern={targetPattern}
                                onComplete={handleTalismanComplete}
                            />
                        </TalismanFrame>

                        <div className="mt-8 p-4 border border-cinnabar/30 bg-cinnabar/5 rounded w-full max-w-md text-center">
                            <div className="text-xs text-gray-400">
                                <p className="font-bold text-cinnabar mb-1 text-lg">⚠️ 畫符規範 [STRICT_MODE]</p>
                                <p>必須一筆呵成，嚴禁塗改。畫符品質將決定改運效果。</p>
                            </div>
                        </div>
                    </div>
                )}

                {step === 'CALCULATING' && (
                    <SpellCastingAnimation onComplete={() => setStep('REVELATION')} />
                )}

                {step === 'REVELATION' && validationResult && fortunePoem && targetPattern && (
                    <div className="w-full text-center animate-in zoom-in-90 duration-1000">
                        <div className="mb-8 p-8 border-2 border-tao-gold bg-black/90 relative">
                            {/* Grade Badge */}
                            <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-1 border-2 ${GRADE_STYLES[validationResult.grade].bg} border-current ${GRADE_STYLES[validationResult.grade].color}`}>
                                <span className={`text-2xl font-bold font-serif ${GRADE_STYLES[validationResult.grade].glow}`}>
                                    【{validationResult.grade}籤】
                                </span>
                            </div>

                            <Sparkles className="w-12 h-12 mx-auto text-tao-gold mb-4 mt-4 animate-spin-slow" />

                            <h2 className="text-2xl font-bold text-white mb-2 tracking-widest font-serif text-glow-gold">
                                {fortunePoem.title}
                            </h2>

                            {/* Score Display */}
                            <div className="flex justify-center items-center gap-4 mb-6">
                                <div className="text-sm text-gray-500">
                                    繪符評分: <span className={`font-bold ${GRADE_STYLES[validationResult.grade].color}`}>{validationResult.score}</span>/100
                                </div>
                                <div className="text-sm text-gray-500">
                                    符力等級: <span className={`font-bold ${GRADE_STYLES[validationResult.grade].color}`}>{validationResult.grade}</span>
                                </div>
                            </div>

                            {/* Poem Display */}
                            <div className="border-t border-b border-gray-800 py-6 my-4 bg-dark-wood/50">
                                <div className="text-lg text-tao-gold font-serif leading-loose whitespace-pre-line">
                                    {fortunePoem.poem}
                                </div>
                            </div>

                            {/* Interpretation */}
                            <div className="text-sm text-gray-300 mb-4 px-4">
                                <span className="text-ghost-green">【解曰】</span> {fortunePoem.interpretation}
                            </div>

                            {/* Feedback */}
                            <div className={`text-xs ${GRADE_STYLES[validationResult.grade].color} font-mono mt-4`}>
                                {validationResult.feedback}
                            </div>

                            {/* Pattern Info */}
                            <div className="mt-6 pt-4 border-t border-gray-800">
                                <p className="text-ghost-green text-sm font-mono">
                                    TALISMAN_DEPLOYED: [{targetPattern.name}] | ELEMENT: [{targetPattern.element}]
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => setStep('SELECT')}
                                className="flex items-center justify-center gap-2 px-6 py-2 border border-tao-gold/50 text-tao-gold hover:bg-tao-gold/10 transition-colors"
                            >
                                <RotateCcw size={16} />
                                再抽一符
                            </button>
                            <button
                                onClick={resetAll}
                                className="text-xs text-gray-500 hover:text-white transition-colors tracking-widest border-b border-transparent hover:border-white pb-1"
                            >
                                [ 重置系統 / SYSTEM_RESET ]
                            </button>
                        </div>
                    </div>
                )}

            </main>

            {/* Oracle Chat - Full Screen Step */}
            {step === 'ORACLE' && (
                <OracleChat onClose={() => setStep('INIT')} />
            )}
        </div>
    );
};

interface SpellCastingAnimationProps {
    onComplete: () => void;
}

const SpellCastingAnimation: React.FC<SpellCastingAnimationProps> = ({ onComplete }) => {
    const videoRef = React.useRef<HTMLVideoElement>(null);

    React.useEffect(() => {
        const videoElement = videoRef.current;
        if (videoElement) {
            const playPromise = videoElement.play();
            if (playPromise !== undefined) {
                playPromise.catch((error) => {
                    console.error("Video play failed:", error);
                });
            }
        }
    }, []);

    return (
        // 1. 外層增加 flex items-center justify-center 讓內容上下左右完全置中
        <div className="fixed inset-0 z-[10000] bg-black pointer-events-none flex items-center justify-center">
            <video
                ref={videoRef}
                src="/animation.mp4"
                muted
                autoPlay
                playsInline
                // 2. 移除 absolute 定位，改用 RWD 設定：
                // w-full h-full: 嘗試佔滿空間
                // object-contain: 保持影片比例，縮放到「剛好塞進螢幕」，不會被裁切 (若比例不同會留黑邊)
                // max-h-screen: 確保高度不超過螢幕
                className="w-full h-full max-h-screen object-contain"
                onEnded={onComplete}
                onError={(e) => console.error("Video error:", e)}
            />

        </div>
    );
};
