export interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswerIndex: number;
}

export interface QuizResult {
    score: number;
    total: number;
}