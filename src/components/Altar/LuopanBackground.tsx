import React from 'react';

export const LuopanBackground: React.FC = () => {
    return (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-0 opacity-10">
             {/* Outer Ring: 24 Mountains (Spinning Slow Reverse) */}
            <div className="absolute w-[800px] h-[800px] border border-tao-gold rounded-full animate-spin-reverse-slow opacity-30 flex items-center justify-center">
                <div className="absolute w-full h-full border-t border-b border-tao-gold/20 rotate-45"></div>
                <div className="absolute w-full h-full border-t border-b border-tao-gold/20 -rotate-45"></div>
            </div>

            {/* Middle Ring: Hexagrams (Spinning Slow) */}
            <div className="absolute w-[600px] h-[600px] border border-tao-gold rounded-full animate-spin-slow opacity-40 border-dashed">
            </div>

            {/* Inner Ring: Tai Chi / Bagua */}
            <div className="absolute w-[300px] h-[300px] border-2 border-tao-gold rounded-full opacity-50 flex items-center justify-center">
                 <svg width="200" height="200" viewBox="0 0 100 100" className="animate-spin-slow">
                    <path d="M50 0 A50 50 0 1 1 50 100 A50 50 0 1 0 50 0 Z" fill="none" stroke="#f5d90a" strokeWidth="1" />
                    {/* Simplified Tai Chi Curve */}
                    <path d="M50 0 A25 25 0 1 1 50 50 A25 25 0 1 0 50 100 A50 50 0 0 1 50 0" fill="currentColor" fillOpacity="0.2" />
                    <circle cx="50" cy="25" r="4" fill="#f5d90a" />
                    <circle cx="50" cy="75" r="4" fill="#050505" stroke="#f5d90a" />
                 </svg>
            </div>
        </div>
    );
};
