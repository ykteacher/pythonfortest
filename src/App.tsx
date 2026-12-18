import { useCallback, useEffect, useState } from 'react';
import { HistoryView } from './components/HistoryView';
import { QuizMode, QuizWorkspace } from './components/QuizWorkspace';
import { ResultsView } from './components/ResultsView';
import {
  prepareQuizQuestions,
  QuizAttempt,
  QuizQuestion,
} from './data/questions';

type ActiveTab = 'quiz' | 'results' | 'history';

const HISTORY_STORAGE_KEY = 'py_for_quiz_history_v1';

function loadHistory(): QuizAttempt[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [shuffleOrder, setShuffleOrder] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    prepareQuizQuestions(false),
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [mode, setMode] = useState<QuizMode>('exam');
  const [activeTab, setActiveTab] = useState<ActiveTab>('quiz');
  const [latestAttempt, setLatestAttempt] = useState<QuizAttempt | null>(null);
  const [history, setHistory] = useState<QuizAttempt[]>(() => loadHistory());

  useEffect(() => {
    if (activeTab !== 'quiz') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTab]);

  const startNewQuiz = useCallback(
    (nextShuffleOrder = shuffleOrder) => {
      setQuestions(prepareQuizQuestions(nextShuffleOrder));
      setCurrentIndex(0);
      setAnswers({});
      setElapsedSeconds(0);
      setActiveTab('quiz');
    },
    [shuffleOrder],
  );

  const handleToggleShuffleOrder = () => {
    const next = !shuffleOrder;
    setShuffleOrder(next);
    startNewQuiz(next);
  };

  const handleSelectOption = (questionId: number, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleFinishQuiz = () => {
    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    for (const q of questions) {
      const selectedId = answers[q.id];
      if (!selectedId) {
        blankCount += 1;
        continue;
      }
      const chosen = q.options.find((opt) => opt.id === selectedId);
      if (chosen?.isCorrect) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }

    const attempt: QuizAttempt = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      completedAt: new Date().toISOString(),
      elapsedSeconds,
      totalQuestions: questions.length,
      correctCount,
      wrongCount,
      blankCount,
      scorePercent: Math.round((correctCount / questions.length) * 100),
      answers: { ...answers },
      questions,
    };

    const nextHistory = [attempt, ...history].slice(0, 15);
    setHistory(nextHistory);
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Storage quota errors ignored
    }

    setLatestAttempt(attempt);
    setActiveTab('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Ignored
    }
  };

  const handleOpenAttempt = (attempt: QuizAttempt) => {
    setLatestAttempt(attempt);
    setActiveTab('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Navigation Bar (3-zone contract) */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Python Döngü Testi
          </button>

          <nav
            aria-label="Ana menü"
            className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'quiz'
                  ? 'border-sky-600 text-slate-900'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Sınav
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('results')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'results'
                  ? 'border-sky-600 text-slate-900'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Sonuçlar
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'history'
                  ? 'border-sky-600 text-slate-900'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Geçmiş ({history.length})
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => startNewQuiz(shuffleOrder)}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Yeni Test
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'quiz' && (
          <QuizWorkspace
            questions={questions}
            currentIndex={currentIndex}
            answers={answers}
            elapsedSeconds={elapsedSeconds}
            mode={mode}
            shuffleOrder={shuffleOrder}
            onModeChange={setMode}
            onToggleShuffleOrder={handleToggleShuffleOrder}
            onSelectOption={handleSelectOption}
            onNavigate={setCurrentIndex}
            onFinish={handleFinishQuiz}
            onRestart={() => startNewQuiz(shuffleOrder)}
          />
        )}

        {activeTab === 'results' &&
          (latestAttempt ? (
            <ResultsView
              attempt={latestAttempt}
              onRetry={() => startNewQuiz(shuffleOrder)}
            />
          ) : (
            <section className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-2xl mx-auto">
              <h1 className="text-xl font-semibold text-slate-900 mb-2">
                Henüz Sonuç Oluşturulmadı
              </h1>
              <p className="text-sm text-slate-600 mb-6">
                Sonuç raporunu ve soru bazlı çözümleri görmek için sınava devam
                edip Testi Bitir düğmesine tıklayabilirsiniz.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('quiz')}
                  className="px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 transition-colors cursor-pointer"
                >
                  Sınava Dön
                </button>
                <button
                  type="button"
                  onClick={handleFinishQuiz}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Mevcut Cevaplarla Bitir
                </button>
              </div>
            </section>
          ))}

        {activeTab === 'history' && (
          <HistoryView
            history={history}
            onOpenAttempt={handleOpenAttempt}
            onClearHistory={handleClearHistory}
            onStartNew={() => startNewQuiz(shuffleOrder)}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>Python for ve while Döngüleri · 20 Soruluk Etkileşimli Test</span>
          <span>Klavye Kısayolları: A-D / 1-4 ile seç, Ok tuşları ile geç</span>
        </div>
      </footer>
    </div>
  );
}
