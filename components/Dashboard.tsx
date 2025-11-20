import React, { useMemo } from 'react';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, Legend 
} from 'recharts';
import { LogOut, User, Target, ClipboardCheck, AlertTriangle, Download } from 'lucide-react';
import { TestResult, TestType } from '../types';

interface DashboardProps {
    data: TestResult[];
    onLogout: () => void;
}

const COLORS = ['#2a5c38', '#8b4513', '#ccc560', '#1e3a8a'];

export const Dashboard: React.FC<DashboardProps> = ({ data, onLogout }) => {
    
    // Calculate Stats
    const stats = useMemo(() => {
        const total = data.length;
        const passed = data.filter(r => r.status === 'Passed').length;
        const avgScore = Math.round(data.reduce((acc, curr) => acc + curr.score, 0) / total);
        const passRate = Math.round((passed / total) * 100);
        return { total, passed, avgScore, passRate };
    }, [data]);

    // Prepare Chart Data: Pass/Fail per Test Type
    const chartData = useMemo(() => {
        const types = Object.values(TestType);
        return types.map(type => {
            const filtered = data.filter(d => d.testName === type);
            return {
                name: type.split(' ')[0], // Shorten name
                Passed: filtered.filter(d => d.status === 'Passed').length,
                Failed: filtered.filter(d => d.status === 'Failed').length,
            };
        });
    }, [data]);

    const passRateData = [
        { name: 'Здали', value: stats.passed },
        { name: 'Не здали', value: stats.total - stats.passed },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto p-4 md:p-6 space-y-6 animate-fade-in pb-20">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-center bg-military-surface border-b-2 border-military-border p-4 rounded-t-xl backdrop-blur-sm">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                    <div className="p-2 bg-military-border/20 rounded border border-military-border">
                        <Target className="text-military-accent w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-military-accent tracking-wider shadow-black drop-shadow-md">
                            ЦЕНТР УПРАВЛІННЯ
                        </h1>
                        <p className="text-xs text-military-light/60 uppercase tracking-[2px]">
                            Статистика підготовки особового складу
                        </p>
                    </div>
                </div>
                <button 
                    onClick={onLogout}
                    className="flex items-center px-4 py-2 bg-red-900/30 hover:bg-red-900/50 text-red-200 border border-red-800/50 rounded transition-colors text-sm font-bold"
                >
                    <LogOut className="w-4 h-4 mr-2" /> ВИХІД
                </button>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Всього тестів", value: stats.total, icon: ClipboardCheck, color: "text-blue-300" },
                    { label: "Успішність", value: `${stats.passRate}%`, icon: Target, color: "text-green-400" },
                    { label: "Сер. бал", value: stats.avgScore, icon: User, color: "text-military-accent" },
                    { label: "Провалено", value: stats.total - stats.passed, icon: AlertTriangle, color: "text-red-400" }
                ].map((stat, i) => (
                    <div key={i} className="bg-military-surface border border-military-border p-4 rounded-lg shadow-lg hover:bg-military-green/30 transition-colors">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-military-light/60 text-xs uppercase font-bold tracking-wider">{stat.label}</p>
                                <p className={`text-3xl font-bold mt-1 ${stat.color} drop-shadow-md`}>{stat.value}</p>
                            </div>
                            <stat.icon className={`w-6 h-6 ${stat.color} opacity-80`} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Bar Chart */}
                <div className="lg:col-span-2 bg-military-surface border border-military-border rounded-lg p-4 shadow-xl">
                    <h3 className="text-military-accent font-bold mb-4 flex items-center">
                        <span className="w-2 h-6 bg-military-accent mr-3"></span>
                        РЕЗУЛЬТАТИ ПО ТИПАХ ОЗБРОЄННЯ
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#2a5c38" opacity={0.3} />
                                <XAxis dataKey="name" stroke="#e0e8d0" tick={{ fill: '#e0e8d0', fontSize: 12 }} />
                                <YAxis stroke="#e0e8d0" tick={{ fill: '#e0e8d0' }} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#001400', borderColor: '#2a5c38', color: '#e0e8d0' }}
                                    itemStyle={{ color: '#e0e8d0' }}
                                />
                                <Legend />
                                <Bar dataKey="Passed" name="Здано" fill="#2a5c38" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Failed" name="Провалено" fill="#7f1d1d" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pie Chart */}
                <div className="bg-military-surface border border-military-border rounded-lg p-4 shadow-xl">
                    <h3 className="text-military-accent font-bold mb-4 flex items-center">
                        <span className="w-2 h-6 bg-military-accent mr-3"></span>
                        ЗАГАЛЬНА ЕФЕКТИВНІСТЬ
                    </h3>
                    <div className="h-[300px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={passRateData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    <Cell fill="#2a5c38" stroke="#000" />
                                    <Cell fill="#7f1d1d" stroke="#000" />
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#001400', borderColor: '#2a5c38' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text Overlay */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
                            <span className="text-4xl font-bold text-military-light">{stats.passRate}%</span>
                            <span className="text-xs text-military-light/50">ГОТОВНІСТЬ</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Results Table */}
            <div className="bg-military-surface border border-military-border rounded-lg overflow-hidden shadow-xl">
                <div className="p-4 border-b border-military-border flex justify-between items-center bg-[#0a1f0a]">
                    <h3 className="text-military-accent font-bold flex items-center">
                        <span className="w-2 h-6 bg-military-accent mr-3"></span>
                        ЖУРНАЛ ТЕСТУВАНЬ
                    </h3>
                    <button className="text-xs flex items-center bg-military-green hover:bg-military-border px-3 py-1 rounded text-military-light transition">
                        <Download className="w-3 h-3 mr-1" /> ЕКСПОРТ .CSV
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-[#142814] text-military-accent uppercase text-xs font-bold">
                            <tr>
                                <th className="p-4 border-b border-military-border/50">Дата / Час</th>
                                <th className="p-4 border-b border-military-border/50">Курсант</th>
                                <th className="p-4 border-b border-military-border/50">Тема</th>
                                <th className="p-4 border-b border-military-border/50 text-center">Бал</th>
                                <th className="p-4 border-b border-military-border/50 text-center">Статус</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-military-border/30">
                            {data.slice(0, 10).map((row) => (
                                <tr key={row.id} className="hover:bg-military-green/20 transition-colors">
                                    <td className="p-4 font-mono text-military-light/80">
                                        {new Date(row.date).toLocaleDateString('uk-UA')} <span className="opacity-50">|</span> {new Date(row.date).toLocaleTimeString('uk-UA', {hour: '2-digit', minute:'2-digit'})}
                                    </td>
                                    <td className="p-4 font-bold text-military-light tracking-wide">
                                        {row.cadetName}
                                    </td>
                                    <td className="p-4 text-military-light/90">
                                        {row.testName}
                                    </td>
                                    <td className="p-4 text-center">
                                        <span className={`font-bold ${row.score >= 90 ? 'text-military-accent' : 'text-military-light'}`}>
                                            {row.score}/{row.maxScore}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center">
                                        <span className={`
                                            px-3 py-1 rounded text-xs font-bold border
                                            ${row.status === 'Passed' 
                                                ? 'bg-green-900/30 text-green-400 border-green-800' 
                                                : 'bg-red-900/30 text-red-400 border-red-800'}
                                        `}>
                                            {row.status === 'Passed' ? 'ЗАРАХОВАНО' : 'НЕ ЗАРАХОВАНО'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-3 bg-[#0a1f0a] text-center text-xs text-military-light/40 uppercase tracking-widest">
                    Відображено останні 10 записів з бази даних
                </div>
            </div>

            <footer className="text-center text-military-light/40 text-xs py-4">
                &copy; 2025 NATO TRAINING COMMAND SYSTEM. ALL RIGHTS RESERVED.
            </footer>
        </div>
    );
};