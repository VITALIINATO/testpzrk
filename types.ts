export interface TestResult {
    id: string;
    cadetName: string;
    testName: string;
    score: number;
    maxScore: number;
    date: string; // ISO string
    status: 'Passed' | 'Failed';
    durationSeconds: number;
}

export interface DashboardStats {
    totalTests: number;
    averageScore: number;
    passRate: number;
    activeCadets: number;
}

export enum TestType {
    IGLA = "Ігла Перун Стінгер",
    RBS70 = "RBS-70",
    AIR_TARGETS = "Повітряні цілі"
}