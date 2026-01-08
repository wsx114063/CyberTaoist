import React, { useRef, useEffect, useState } from 'react';
import { TalismanValidator, type ValidationResult } from './Validator';
import { type TalismanPattern } from '../../lib/taoism/patterns';
import { clsx } from 'clsx';

interface Point {
    x: number;
    y: number;
}

interface CyberBrushProps {
    pattern: TalismanPattern;
    onComplete: (result: ValidationResult) => void;
}

export const CyberBrush: React.FC<CyberBrushProps> = ({ pattern, onComplete }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const isDrawingRef = useRef(false);
    const pointsRef = useRef<Point[]>([]);

    // UI State
    const [status, setStatus] = useState<'IDLE' | 'DRAWING' | 'ANALYZING' | 'SUCCESS' | 'FAIL'>('IDLE');

    // Reset when pattern changes
    useEffect(() => {
        clearCanvas();
        setStatus('IDLE');
        pointsRef.current = [];
        isDrawingRef.current = false;
    }, [pattern]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Use logical resolution
        const width = 400;
        const height = 400;

        // High DPI setup
        const dpr = window.devicePixelRatio || 1;

        // Force the canvas backing store size
        canvas.width = width * dpr;
        canvas.height = height * dpr;

        // Force display size
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.scale(dpr, dpr);
            // Default styles
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#ff3333';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#f5d90a';
        }
    }, []);

    // Helper to get consistent coordinates relative to the canvas
    const getCoords = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };

        const rect = canvas.getBoundingClientRect();

        let clientX, clientY;
        if ('touches' in e) {
            // Use first touch
            const touch = (e as TouchEvent).touches[0];
            clientX = touch.clientX;
            clientY = touch.clientY;
        } else {
            clientX = (e as MouseEvent).clientX;
            clientY = (e as MouseEvent).clientY;
        }

        // Calculate relative position
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
        isDrawingRef.current = true;
        setStatus('DRAWING');

        const { x, y } = getCoords(e);
        pointsRef.current = [{ x, y }];

        const ctx = canvasRef.current?.getContext('2d');
        if (ctx) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y); // Draw a dot
            ctx.stroke();
        }
    };

    const draw = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawingRef.current) return;

        // Prevent default only if it's cancelable to stop scrolling
        if (e.cancelable) e.preventDefault();

        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;

        const { x, y } = getCoords(e);
        const currentPoints = pointsRef.current;
        const lastPoint = currentPoints.length > 0 ? currentPoints[currentPoints.length - 1] : null;

        if (lastPoint) {
            // Re-apply style properties on every frame to be safe against context loss/reset
            ctx.lineWidth = 5;
            ctx.strokeStyle = '#ff3333';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#f5d90a';
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            ctx.beginPath();
            ctx.moveTo(lastPoint.x, lastPoint.y);
            ctx.lineTo(x, y);
            ctx.stroke();
        }

        pointsRef.current.push({ x, y });
    };

    const stopDrawing = () => {
        if (!isDrawingRef.current) return;
        isDrawingRef.current = false;
        setStatus('ANALYZING');

        const result = TalismanValidator.validate(pointsRef.current, pattern);

        setTimeout(() => {
            if (result.passed) {
                setStatus('SUCCESS');
                onComplete(result);
            } else {
                setStatus('FAIL');
                setTimeout(() => {
                    clearCanvas();
                    setStatus('IDLE');
                }, 1500);
            }
        }, 800);
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (canvas && ctx) {
            // Clearing with logical size is sufficient because context is scaled
            ctx.clearRect(0, 0, 400, 400);
            pointsRef.current = [];
        }
    };

    return (
        <div ref={containerRef} className="relative flex flex-col items-center justify-center p-4">
            <div className={clsx(
                "relative transition-colors duration-300 bg-transparent isolate",
                status === 'IDLE' && "",
                status === 'DRAWING' && "",
                status === 'SUCCESS' && "",
                status === 'FAIL' && ""
            )}>
                {/* Guide Overlay - Use specific low z-index but ensure it's visible */}
                <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center" style={{ zIndex: 10 }}>
                    <svg width="400" height="400" viewBox="0 0 400 400">
                        <path d={pattern.pathData}
                            fill="none" stroke="#f5d90a" strokeWidth="3" strokeDasharray="5,5" />
                    </svg>
                </div>

                {/* Canvas - High z-index to sit on top of everything */}
                <canvas
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                    style={{
                        width: '400px',
                        height: '400px',
                        touchAction: 'none',
                        position: 'relative',
                        zIndex: 20, // Explicitly higher than SVG
                        cursor: 'crosshair'
                    }}
                />
            </div>

            <div className="mt-4 font-mono text-sm h-6 text-center w-full font-serif">
                {status === 'IDLE' && <span className="text-gray-500 animate-pulse">等待輸入... [WAITING]</span>}
                {status === 'DRAWING' && <span className="text-cinnabar text-glow-red">靈力注入中... [INPUT_STREAM]</span>}
                {status === 'ANALYZING' && <span className="text-tao-gold">校驗符咒迴路... [VERIFYING]</span>}
                {status === 'SUCCESS' && <span className="text-tao-gold font-bold">敕令生效。 [SUCCESS]</span>}
                {status === 'FAIL' && <span className="text-cinnabar bg-black px-2 border border-cinnabar font-bold block">
                    ❌ 廢物！心不誠，符不靈！重來！[FAILED]
                </span>}
            </div>
        </div>
    );
};
