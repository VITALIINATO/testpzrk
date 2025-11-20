import React, { useState, useEffect } from 'react';
import { BackgroundWrapper } from './components/BackgroundWrapper';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { generateMockData } from './services/mockData';
import { TestResult } from './types';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [data, setData] = useState<TestResult[]>([]);

    useEffect(() => {
        // Check session storage for persistence across reloads
        const sessionAuth = sessionStorage.getItem('nato_auth');
        if (sessionAuth === 'true') {
            setIsAuthenticated(true);
            loadData();
        }
    }, []);

    const loadData = () => {
        setIsLoading(true);
        // Simulate network delay
        setTimeout(() => {
            const mockData = generateMockData(50);
            setData(mockData);
            setIsLoading(false);
        }, 800);
    };

    const handleLogin = () => {
        setIsAuthenticated(true);
        sessionStorage.setItem('nato_auth', 'true');
        loadData();
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem('nato_auth');
        setData([]);
    };

    return (
        <BackgroundWrapper>
            {isAuthenticated ? (
                isLoading ? (
                    <div className="flex flex-col items-center justify-center h-screen">
                        <div className="w-16 h-16 border-4 border-military-border border-t-military-accent rounded-full animate-spin mb-4"></div>
                        <div className="text-military-accent animate-pulse tracking-widest text-sm">ЗАВАНТАЖЕННЯ ДАНИХ...</div>
                    </div>
                ) : (
                    <Dashboard data={data} onLogout={handleLogout} />
                )
            ) : (
                <Login onLogin={handleLogin} />
            )}
        </BackgroundWrapper>
    );
};

export default App;