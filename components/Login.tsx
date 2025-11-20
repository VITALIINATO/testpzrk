import React, { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';

interface LoginProps {
    onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Hardcoded password for demonstration as requested
        if (password === 'admin' || password === 'nato2025') {
            onLogin();
        } else {
            setError(true);
            setTimeout(() => setError(false), 2000);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md animate-fade-in">
                <div className="
                    bg-military-surface/90 
                    backdrop-blur-md 
                    border-2 border-military-border 
                    rounded-xl 
                    shadow-[0_0_20px_rgba(0,80,0,0.7),inset_0_0_15px_rgba(0,30,0,0.8)]
                    p-8 
                    relative 
                    overflow-hidden
                ">
                    {/* Glowing Border Effect */}
                    <div className="absolute -inset-2 bg-gradient-to-br from-green-800/20 to-transparent z-[-1] animate-pulse" />

                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-military-border/30 mb-4 border border-military-border shadow-[0_0_10px_rgba(40,100,40,0.5)]">
                            <ShieldCheck className="w-8 h-8 text-military-accent" />
                        </div>
                        <h1 className="text-2xl font-bold text-military-accent animate-glow tracking-wider">
                            СИСТЕМА КОНТРОЛЮ
                        </h1>
                        <p className="text-military-light/70 text-sm mt-2">
                            Введіть код доступу для входу в адмін-панель
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-military-border" />
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={`
                                    block w-full pl-10 pr-3 py-3
                                    bg-[#0a1f0a] 
                                    border-2 ${error ? 'border-red-500' : 'border-military-border'}
                                    text-military-light placeholder-military-light/30
                                    rounded-lg
                                    focus:outline-none focus:ring-2 focus:ring-military-accent/50 focus:border-military-accent
                                    transition-all duration-300
                                    shadow-inner
                                `}
                                placeholder="Пароль доступу"
                            />
                        </div>

                        <button
                            type="submit"
                            className="
                                w-full py-3 px-4
                                bg-gradient-to-b from-[#1a472a] to-[#0d3b1d]
                                border border-military-border
                                text-military-light font-bold text-lg tracking-wide
                                rounded-lg
                                shadow-[0_4px_8px_rgba(0,0,0,0.5)]
                                hover:from-[#206040] hover:to-[#0d4b2d]
                                hover:shadow-[0_0_15px_rgba(40,160,40,0.4)]
                                hover:-translate-y-1
                                active:translate-y-0.5
                                transition-all duration-200
                            "
                        >
                            ВХІД В СИСТЕМУ
                        </button>
                    </form>
                    
                    {error && (
                        <div className="mt-4 text-center text-red-400 text-sm bg-red-900/20 py-2 rounded border border-red-900/50 animate-pulse">
                            ДОСТУП ЗАБОРОНЕНО: НЕВІРНИЙ КОД
                        </div>
                    )}
                    
                    <div className="mt-6 text-center text-xs text-military-light/40">
                        SECURE CONNECTION // NATO STANDARD
                    </div>
                </div>
            </div>
        </div>
    );
};