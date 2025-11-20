import React, { ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

export const BackgroundWrapper: React.FC<Props> = ({ children }) => {
    // Translating the complex body CSS from the user request into a React wrapper
    return (
        <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center text-military-light font-sans">
            {/* Main Background Layers */}
            <div 
                className="fixed inset-0 z-0 animate-scan"
                style={{
                    backgroundImage: `
                        radial-gradient(circle at 10% 20%, rgba(20, 60, 20, 0.3) 0%, transparent 25%),
                        linear-gradient(45deg, rgba(139, 69, 19, 0.08) 0%, rgba(245, 222, 179, 0.08) 10%, transparent 90%),
                        linear-gradient(to bottom, #194619, #001400)
                    `,
                    backgroundSize: '300% 300%, 20px 20px, cover'
                }}
            />

            {/* Scanlines Overlay */}
            <div 
                className="fixed inset-0 z-0 pointer-events-none opacity-30"
                style={{
                    background: `repeating-linear-gradient(0deg, 
                        rgba(0, 20, 0, 0.1) 0px, 
                        rgba(0, 40, 0, 0.2) 1px, 
                        transparent 1px, 
                        transparent 4px)`
                }}
            />

            {/* Content Container */}
            <div className="relative z-10 w-full h-full flex flex-col">
                {children}
            </div>
        </div>
    );
};