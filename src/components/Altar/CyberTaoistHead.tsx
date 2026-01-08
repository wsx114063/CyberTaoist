import React from 'react';
import cyberTaoistImg from '../../assets/cyber_taoist.jpg';

export const CyberTaoistHead: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center opacity-90 hover:opacity-100 transition-opacity duration-500 group">
            <div className="relative">
                <img
                    src={cyberTaoistImg}
                    alt="賽博道士"
                    className="max-h-[30vh] w-auto object-contain border-2 border-tao-gold/50 shadow-lg shadow-tao-gold/20 group-hover:border-tao-gold group-hover:shadow-tao-gold/40 transition-all duration-300"
                />
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-tao-gold/10 to-transparent pointer-events-none"></div>
            </div>
            <span className="text-[10px] mt-2 text-ghost-green tracking-widest group-hover:text-tao-gold transition-colors">MAOSHAN.SYS</span>
        </div>
    );
};
