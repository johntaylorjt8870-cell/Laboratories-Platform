export interface TabProps {
  /** الانتقال إلى تبويب آخر. */
  go: (id: string) => void;
  /** التبويبات التي زارها الطالب. */
  visited: string[];
  /** أفضل نتيجة في الاختبار النهائي (من 10) أو null. */
  quizBest: number | null;
  onQuizScore: (score: number) => void;
}
