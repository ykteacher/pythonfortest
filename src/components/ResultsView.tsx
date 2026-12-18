import {
  Check,
  CircleCheck,
  CircleDashed,
  CircleX,
  Clock,
  Copy,
  RotateCcw,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { QuestionTopic, QuizAttempt } from '../data/questions';
import { PythonCodeBlock } from './PythonCodeBlock';
import { formatDuration } from './QuizWorkspace';

interface ResultsViewProps {
  attempt: QuizAttempt;
  onRetry: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'blank';

function getPerformanceLabel(percent: number): string {
  if (percent >= 90) return 'Çok İyi Düzey';
  if (percent >= 75) return 'İyi Düzey';
  if (percent >= 50) return 'Orta Düzey';
  return 'Tekrar Gerekli';
}

export function ResultsView({ attempt, onRetry }: ResultsViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const topicStats = useMemo(() => {
    const stats = new Map<
      QuestionTopic,
      { topic: QuestionTopic; correct: number; total: number }
    >();

    for (const q of attempt.questions) {
      const current = stats.get(q.topic) ?? {
        topic: q.topic,
        correct: 0,
        total: 0,
      };
      current.total += 1;
      const selectedId = attempt.answers[q.id];
      const chosen = q.options.find((opt) => opt.id === selectedId);
      if (chosen?.isCorrect) {
        current.correct += 1;
      }
      stats.set(q.topic, current);
    }

    return Array.from(stats.values());
  }, [attempt]);

  const enrichedQuestions = useMemo(() => {
    return attempt.questions.map((q, index) => {
      const selectedId = attempt.answers[q.id];
      const selectedOption = q.options.find((opt) => opt.id === selectedId);
      const correctOption = q.options.find((opt) => opt.isCorrect)!;
      const status: 'correct' | 'wrong' | 'blank' = !selectedOption
        ? 'blank'
        : selectedOption.isCorrect
          ? 'correct'
          : 'wrong';

      return {
        question: q,
        displayNumber: index + 1,
        selectedOption,
        correctOption,
        status,
      };
    });
  }, [attempt]);

  const filteredQuestions = useMemo(() => {
    if (filter === 'all') return enrichedQuestions;
    return enrichedQuestions.filter((item) => item.status === filter);
  }, [enrichedQuestions, filter]);

  const handleCopySummary = async () => {
    const lines = [
      `# Python Döngü (for & while) Test Sonucu`,
      `- Puan: ${attempt.correctCount} / ${attempt.totalQuestions} (%${attempt.scorePercent})`,
      `- Doğru: ${attempt.correctCount} | Yanlış: ${attempt.wrongCount} | Boş: ${attempt.blankCount}`,
      `- Süre: ${formatDuration(attempt.elapsedSeconds)}`,
      '',
      '## Konu Dağılımı',
      ...topicStats.map((t) => `- ${t.topic}: ${t.correct}/${t.total}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const levelLabel = getPerformanceLabel(attempt.scorePercent);

  return (
    <div className="space-y-8">
      {/* Top Score & Summary Panel */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <span>Test Sonuç Raporu</span>
              <span aria-hidden="true">·</span>
              <span>{levelLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{attempt.totalQuestions} Soru</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              {attempt.correctCount} / {attempt.totalQuestions} Doğru Cevap (%
              {attempt.scorePercent})
            </h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
              Python <code className="font-mono text-slate-900">for</code> ve{' '}
              <code className="font-mono text-slate-900">while</code> döngüsü
              sorularındaki performansınız aşağıda konu başlıklarına göre ve soru
              bazlı çözümlerle listelenmiştir.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Özet Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Özeti Kopyala</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Şıkları Karıştırıp Tekrar Çöz</span>
            </button>
          </div>
        </div>

        {/* 4-column metric strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 mb-1">
              <CircleCheck className="w-4 h-4 shrink-0" />
              <span>Doğru</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
              {attempt.correctCount}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-medium text-rose-700 mb-1">
              <CircleX className="w-4 h-4 shrink-0" />
              <span>Yanlış</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
              {attempt.wrongCount}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-700 mb-1">
              <CircleDashed className="w-4 h-4 shrink-0" />
              <span>Boş</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
              {attempt.blankCount}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600 mb-1">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Tamamlama Süresi</span>
            </div>
            <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
              {formatDuration(attempt.elapsedSeconds)}
            </div>
          </div>
        </div>
      </section>

      {/* Topic Breakdown */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-5">
          Konu Başlıklarına Göre Başarı
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {topicStats.map((item) => {
            const pct = Math.round((item.correct / item.total) * 100);
            return (
              <div key={item.topic} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-800">{item.topic}</span>
                  <span className="font-mono text-xs text-slate-600 tabular-nums">
                    {item.correct} / {item.total} (%{pct})
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      pct >= 75
                        ? 'bg-emerald-600'
                        : pct >= 50
                          ? 'bg-sky-600'
                          : 'bg-amber-600'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Detailed Question-by-Question Review */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Soru Bazlı Çözüm İncelemesi
          </h2>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
            role="tablist"
            aria-label="Soru filtresi"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tümü ({attempt.totalQuestions})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'correct'}
              onClick={() => setFilter('correct')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'correct'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Doğru ({attempt.correctCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'wrong'}
              onClick={() => setFilter('wrong')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'wrong'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Yanlış ({attempt.wrongCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'blank'}
              onClick={() => setFilter('blank')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'blank'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Boş ({attempt.blankCount})
            </button>
          </div>
        </div>

        {filteredQuestions.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
            Bu filtreye uyan soru bulunmuyor.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredQuestions.map(
              ({
                question,
                displayNumber,
                selectedOption,
                correctOption,
                status,
              }) => (
                <article
                  key={question.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-900 tabular-nums">
                        Soru {displayNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{question.topic}</span>
                    </div>

                    {status === 'correct' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CircleCheck className="w-4 h-4" />
                        <span>Doğru</span>
                      </span>
                    )}
                    {status === 'wrong' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                        <CircleX className="w-4 h-4" />
                        <span>Yanlış</span>
                      </span>
                    )}
                    {status === 'blank' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                        <CircleDashed className="w-4 h-4" />
                        <span>Boş Bırakıldı</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 mb-4">
                    {question.prompt}
                  </h3>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-6">
                      <PythonCodeBlock code={question.code} compact />
                    </div>

                    <div className="lg:col-span-6 space-y-3 text-sm">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="text-xs text-slate-500 mb-1">
                            Sizin Cevabınız
                          </div>
                          <div
                            className={`font-mono font-semibold ${
                              status === 'correct'
                                ? 'text-emerald-700'
                                : status === 'wrong'
                                  ? 'text-rose-700'
                                  : 'text-amber-700'
                            }`}
                          >
                            {selectedOption
                              ? `${selectedOption.label}) ${selectedOption.text}`
                              : 'Cevaplanmadı'}
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200">
                          <div className="text-xs text-emerald-700 mb-1">
                            Doğru Cevap
                          </div>
                          <div className="font-mono font-semibold text-emerald-900">
                            {correctOption.label}) {correctOption.text}
                          </div>
                        </div>
                      </div>

                      <p className="text-slate-600 leading-relaxed pt-1">
                        <span className="font-semibold text-slate-900">
                          Çözüm:{' '}
                        </span>
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        )}
      </section>
    </div>
  );
}
