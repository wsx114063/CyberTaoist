import React, { type ReactNode } from 'react';

export const TalismanFrame: React.FC<{ children: ReactNode }> = ({ children }) => {
    return (
        <div className="relative p-1">
             {/* Traditional Corner Ornaments */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-tao-gold"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-tao-gold"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-tao-gold"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-tao-gold"></div>
            
            {/* Center "Chiling" (Order) text */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyber-void px-2 text-cinnabar text-xs font-bold tracking-widest border border-cinnabar/50">
                敕令
            </div>

            <div className="border border-gray-800 bg-black/50 backdrop-blur-sm p-4 paper-texture">
                {children}
            </div>
        </div>
    );
};
