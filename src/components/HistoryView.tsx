import { ArrowRight, Trash2 } from 'lucide-react';
import { QuizAttempt } from '../data/questions';
import { formatDuration } from './QuizWorkspace';

interface HistoryViewProps {
  history: QuizAttempt[];
  onOpenAttempt: (attempt: QuizAttempt) => void;
  onClearHistory: () => void;
  onStartNew: () => void;
}

export function HistoryView({
  history,
  onOpenAttempt,
  onClearHistory,
  onStartNew,
}: HistoryViewProps) {
  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('tr-TR', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  if (history.length === 0) {
    return (
      <section className="bg-white border border-slate-200 rounded-2xl p-10 text-center max-w-2xl mx-auto">
        <h1 className="text-xl font-semibold text-slate-900 mb-2">
          Henüz Tamamlanmış Test Yok
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          20 soruluk Python for ve while döngüsü testini tamamladığınızda
          sonuçlarınız karşılaştırma yapabilmeniz için burada saklanır.
        </p>
        <button
          type="button"
          onClick={onStartNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 transition-colors cursor-pointer"
        >
          <span>Testi Başlat</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    );
  }

  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">
            Geçmiş Test Sonuçları
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Son {history.length} denemeniz tarayıcı belleğinde saklanır.
          </p>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Geçmişi Temizle</span>
        </button>
      </div>

      <div className="divide-y divide-slate-200">
        {history.map((item, idx) => (
          <div
            key={item.id}
            className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-semibold text-slate-900 tabular-nums">
                  Deneme #{history.length - idx}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-slate-500">{formatDate(item.completedAt)}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 tabular-nums">
                <span className="font-mono font-semibold text-slate-900">
                  {item.correctCount} / {item.totalQuestions} (%{item.scorePercent})
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{item.correctCount} doğru</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{item.wrongCount} yanlış</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{item.blankCount} boş</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>Süre: {formatDuration(item.elapsedSeconds)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenAttempt(item)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
            >
              <span>Sonucu İncele</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
