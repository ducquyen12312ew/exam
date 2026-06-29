export interface Question {
  id: number;
  question: string;

  choices: string[];

  /**
   * Chỉ số đáp án đúng
   * A = 0
   * B = 1
   * C = 2
   * D = 3
   *
   * Nếu nhiều đáp án:
   * [0,1] = A hoặc B
   */
  answer: number[];
}

export interface QuizPackage {
  id: string;

  title: string;

  total: number;

  createdAt: string;

  questions: Question[];
}

export interface ParsedQuiz {
  questions: Question[];
}