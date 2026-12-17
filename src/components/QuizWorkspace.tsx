import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleCheck,
  CircleX,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { useEffect } from 'react';
import { QuizQuestion } from '../data/questions';
import { PythonCodeBlock } from './PythonCodeBlock';

export type QuizMode = 'exam' | 'practice';

interface QuizWorkspaceProps {
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<number, string>;
  elapsedSeconds: number;
  mode: QuizMode;
  shuffleOrder: boolean;
  onModeChange: (mode: QuizMode) => void;
  onToggleShuffleOrder: () => void;
  onSelectOption: (questionId: number, optionId: string) => void;
  onNavigate: (index: number) => void;
  onFinish: () => void;
  onRestart: () => void;
}

export function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuizWorkspace({
  questions,
  currentIndex,
  answers,
  elapsedSeconds,
  mode,
  shuffleOrder,
  onModeChange,
  onToggleShuffleOrder,
  onSelectOption,
  onNavigate,
  onFinish,
  onRestart,
}: QuizWorkspaceProps) {
  const currentQuestion = questions[currentIndex];
  const selectedOptionId = answers[currentQuestion.id];
  const answeredCount = Object.keys(answers).length;
  const remainingCount = questions.length - answeredCount;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  const selectedOption = currentQuestion.options.find(
    (opt) => opt.id === selectedOptionId,
  );
  const showImmediateFeedback = mode === 'practice' && Boolean(selectedOption);

  // Keyboard navigation (A/B/C/D or 1-4, Left/Right arrows)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'arrowleft' && currentIndex > 0) {
        e.preventDefault();
        onNavigate(currentIndex - 1);
      } else if (key === 'arrowright' && currentIndex < questions.length - 1) {
        e.preventDefault();
        onNavigate(currentIndex + 1);
      } else if (['1', '2', '3', '4', 'a', 'b', 'c', 'd'].includes(key)) {
        const map: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
        };
        const option = currentQuestion.options[map[key]];
        if (option) {
          onSelectOption(currentQuestion.id, option.id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, currentQuestion, onNavigate, onSelectOption, questions.length]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Interactive Stage (7 cols ~58%) */}
      <section
        aria-label="Aktif soru"
        className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500 mb-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-900 tabular-nums">
              Soru {currentIndex + 1} / {questions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{currentQuestion.topic}</span>
          </div>
          <span className="text-xs text-slate-500">Şıklar rastgele sıralandı</span>
        </div>

        <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 leading-snug text-balance mb-6">
          {currentQuestion.prompt}
        </h1>

        <div className="mb-6">
          <PythonCodeBlock code={currentQuestion.code} />
        </div>

        <div className="space-y-3" role="radiogroup" aria-label="Cevap seçenekleri">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOptionId === option.id;

            let optionClasses =
              'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-sky-50/40';
            let labelBadgeClasses = 'bg-slate-100 text-slate-700 border-slate-200';
            let statusText: string | null = null;

            if (showImmediateFeedback) {
              if (option.isCorrect) {
                optionClasses = 'border-emerald-500 bg-emerald-50/60 text-slate-900';
                labelBadgeClasses =
                  'bg-emerald-600 text-white border-emerald-600';
                statusText = 'Doğru Cevap';
              } else if (isSelected && !option.isCorrect) {
                optionClasses = 'border-rose-500 bg-rose-50/60 text-slate-900';
                labelBadgeClasses = 'bg-rose-600 text-white border-rose-600';
                statusText = 'Seçiminiz (Yanlış)';
              }
            } else if (isSelected) {
              optionClasses = 'border-sky-600 bg-sky-50/70 text-slate-900';
              labelBadgeClasses = 'bg-sky-600 text-white border-sky-600';
              statusText = 'Seçildi';
            }

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(currentQuestion.id, option.id)}
                className={`w-full min-h-[52px] flex items-center justify-between gap-4 px-4 py-3 rounded-xl border text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${optionClasses}`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center text-sm font-semibold shrink-0 transition-colors ${labelBadgeClasses}`}
                  >
                    {option.label}
                  </span>
                  <span className="font-mono text-[15px] font-medium truncate">
                    {option.text}
                  </span>
                </div>

                {statusText && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium shrink-0 whitespace-nowrap">
                    {showImmediateFeedback && option.isCorrect && (
                      <>
                        <CircleCheck className="w-4 h-4 text-emerald-600" />
                        <span className="text-emerald-700">{statusText}</span>
                      </>
                    )}
                    {showImmediateFeedback && isSelected && !option.isCorrect && (
                      <>
                        <CircleX className="w-4 h-4 text-rose-600" />
                        <span className="text-rose-700">{statusText}</span>
                      </>
                    )}
                    {!showImmediateFeedback && isSelected && (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-sky-600" />
                        <span className="text-sky-700">{statusText}</span>
                      </>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {showImmediateFeedback && (
          <div className="mt-5 pt-5 border-t border-slate-200 text-sm text-slate-700 leading-relaxed">
            <span className="font-semibold text-slate-900">Açıklama: </span>
            {currentQuestion.explanation}
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Önceki Soru</span>
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => onNavigate(currentIndex + 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Sonraki Soru</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onFinish}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Testi Bitir ve Sonuçları Gör</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* Right Control & Question Navigator Deck (5 cols ~42%) */}
      <aside
        aria-label="Sınav kontrol paneli"
        className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-6"
      >
        <div>
          <div className="flex items-center justify-between gap-4 mb-2">
            <h2 className="text-base font-semibold text-slate-900">
              İlerleme Durumu
            </h2>
            <span className="font-mono text-sm font-medium text-slate-700 tabular-nums">
              {formatDuration(elapsedSeconds)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 mb-2 tabular-nums">
            <span>{answeredCount} cevaplandı</span>
            <span>{remainingCount} boş</span>
          </div>

          <div
            className="h-2 w-full bg-slate-100 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-sky-600 transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Çalışma Modu
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => onModeChange('exam')}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'exam'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sınav Modu
            </button>
            <button
              type="button"
              onClick={() => onModeChange('practice')}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === 'practice'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Alıştırma Modu
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-500 leading-relaxed">
            {mode === 'exam'
              ? 'Doğru ve yanlışlar tüm test tamamlandığında sonuç ekranında gösterilir.'
              : 'Seçim yaptığınız anda doğru cevap ve adım adım açıklama gösterilir.'}
          </p>
        </div>

        <div className="pt-5 border-t border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-900">
              Soru Haritası
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              1 – {questions.length}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(answers[q.id]);
              const ansOpt = q.options.find((o) => o.id === answers[q.id]);

              let cellStyle =
                'border-slate-200 bg-white text-slate-600 hover:border-slate-300';
              if (isCurrent) {
                cellStyle =
                  'border-sky-600 bg-sky-600 text-white font-semibold';
              } else if (mode === 'practice' && ansOpt) {
                cellStyle = ansOpt.isCorrect
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 font-medium'
                  : 'border-rose-300 bg-rose-50 text-rose-800 font-medium';
              } else if (isAnswered) {
                cellStyle =
                  'border-sky-200 bg-sky-50 text-sky-800 font-medium';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  aria-label={`Soru ${idx + 1}${isAnswered ? ', cevaplandı' : ', boş'}`}
                  className={`h-10 rounded-lg border text-sm tabular-nums transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${cellStyle}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-5 border-t border-slate-200 space-y-3">
          <button
            type="button"
            onClick={onToggleShuffleOrder}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Shuffle className="w-3.5 h-3.5 text-slate-500" />
              <span>Soru Sırasını Karıştır</span>
            </span>
            <span className="text-slate-900 font-semibold">
              {shuffleOrder ? 'Açık' : 'Kapalı'}
            </span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onRestart}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Yeniden Başlat</span>
            </button>
            <button
              type="button"
              onClick={onFinish}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Testi Bitir</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
