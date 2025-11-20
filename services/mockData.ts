import { TestResult, TestType } from '../types';

const NAMES = [
    "Петренко І.В.", "Коваленко О.О.", "Бойко С.М.", "Мельник А.П.", 
    "Шевченко Т.Г.", "Ткаченко В.В.", "Кравчук М.І.", "Олійник Д.С."
];

const generateRandomDate = (start: Date, end: Date) => {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
};

export const generateMockData = (count: number = 50): TestResult[] => {
    const data: TestResult[] = [];
    const testTypes = Object.values(TestType);

    for (let i = 0; i < count; i++) {
        const isPassed = Math.random() > 0.2; // 80% pass rate
        const maxScore = 100;
        const score = isPassed 
            ? Math.floor(Math.random() * (100 - 70 + 1) + 70) 
            : Math.floor(Math.random() * (69 - 20 + 1) + 20);
        
        data.push({
            id: `TEST-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            cadetName: NAMES[Math.floor(Math.random() * NAMES.length)],
            testName: testTypes[Math.floor(Math.random() * testTypes.length)],
            score: score,
            maxScore: maxScore,
            date: generateRandomDate(new Date(2024, 0, 1), new Date()).toISOString(),
            status: isPassed ? 'Passed' : 'Failed',
            durationSeconds: Math.floor(Math.random() * 600) + 120 // 2 to 12 minutes
        });
    }
    
    // Sort by date descending
    return data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};