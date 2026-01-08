import React from 'react';

export const DigitalCandle: React.FC<{ position: 'left' | 'right' }> = ({ position }) => {
    return (
        <div className={`fixed bottom-0 ${position === 'left' ? 'left-8' : 'right-8'} flex flex-col items-center z-20 opacity-80`}>
            {/* Flame (Glitch Block) */}
            <div className="w-4 h-6 bg-gradient-to-t from-red-600 to-yellow-400 animate-flicker mb-1 shadow-[0_0_15px_rgba(255,50,50,0.8)]">
                {/* Inner core */}
                <div className="w-1 h-2 bg-white mx-auto mt-2"></div>
            </div>
            
            {/* Candle Body (Progress Bar Style) */}
            <div className="w-8 h-48 border border-tao-gold bg-black relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full bg-gradient-to-b from-red-900/50 to-transparent h-full animate-pulse"></div>
                {/* Digital Text */}
                <div className="absolute bottom-2 w-full text-[10px] text-center text-tao-gold font-mono writing-mode-vertical rotate-180">
                    {position === 'left' ? '延年益壽' : '消災解厄'}
                </div>
            </div>
            
            {/* Base */}
            <div className="w-12 h-4 bg-dark-wood border-t border-tao-gold"></div>
        </div>
    );
};
