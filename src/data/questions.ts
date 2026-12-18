export type QuestionTopic =
  | 'range() Kullanımı'
  | 'Toplama ve Sayaç'
  | 'Liste ve Metin'
  | 'Koşullu Döngüler'
  | 'Adım ve Geri Sayım'
  | 'while Döngüsü';

export interface RawQuestion {
  id: number;
  topic: QuestionTopic;
  prompt: string;
  code: string;
  correctAnswer: string;
  distractors: [string, string, string];
  explanation: string;
}

export type OptionLabel = 'A' | 'B' | 'C' | 'D';

export interface ShuffledOption {
  id: string;
  label: OptionLabel;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion extends RawQuestion {
  options: ShuffledOption[];
}

export interface QuizAttempt {
  id: string;
  completedAt: string;
  elapsedSeconds: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  scorePercent: number;
  answers: Record<number, string>;
  questions: QuizQuestion[];
}

export const RAW_QUESTIONS: RawQuestion[] = [
  {
    id: 1,
    topic: 'range() Kullanımı',
    prompt: 'Yukarıdaki Python kodu çalıştırıldığında ekrana sırasıyla hangi değerler yazdırılır?',
    code: `for i in range(4):
    print(i)`,
    correctAnswer: '0, 1, 2, 3',
    distractors: ['1, 2, 3, 4', '0, 1, 2, 3, 4', '1, 2, 3'],
    explanation:
      'range(4) ifadesi 0’dan başlar ve 4 hariç olmak üzere 0, 1, 2, 3 sayılarını üretir.',
  },
  {
    id: 2,
    topic: 'range() Kullanımı',
    prompt: 'Bu for döngüsü çalıştırıldığında ekrana sırasıyla ne yazdırılır?',
    code: `for sayi in range(1, 5):
    print(sayi)`,
    correctAnswer: '1, 2, 3, 4',
    distractors: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '2, 3, 4, 5'],
    explanation:
      'range(1, 5) başlangıç değeri olan 1’i dahil eder, bitiş değeri olan 5’i hariç tutar.',
  },
  {
    id: 3,
    topic: 'Adım ve Geri Sayım',
    prompt: 'Artış miktarı 2 olan bu döngünün çıktısı sırasıyla nedir?',
    code: `for x in range(0, 8, 2):
    print(x)`,
    correctAnswer: '0, 2, 4, 6',
    distractors: ['0, 2, 4, 6, 8', '2, 4, 6, 8', '0, 1, 2, 3'],
    explanation:
      'range(0, 8, 2) 0’dan başlayıp ikişer artarak 8’den küçük sayıları üretir: 0, 2, 4, 6.',
  },
  {
    id: 4,
    topic: 'Toplama ve Sayaç',
    prompt: 'Döngü tamamlandığında ekrana yazdırılan toplam değeri kaçtır?',
    code: `toplam = 0
for i in range(1, 5):
    toplam = toplam + i
print(toplam)`,
    correctAnswer: '10',
    distractors: ['15', '6', '4'],
    explanation:
      'i sırasıyla 1, 2, 3 ve 4 değerlerini alır. 0 + 1 + 2 + 3 + 4 toplamı 10 olur.',
  },
  {
    id: 5,
    topic: 'Toplama ve Sayaç',
    prompt: 'Kod çalıştırıldığında sayac değişkeninin ekrandaki çıktısı ne olur?',
    code: `sayac = 0
for i in range(5):
    sayac = sayac + 1
print(sayac)`,
    correctAnswer: '5',
    distractors: ['4', '6', '10'],
    explanation:
      'range(5) döngüyü 5 kez çalıştırır. Her adımda sayac 1 arttığı için sonuç 5 olur.',
  },
  {
    id: 6,
    topic: 'Liste ve Metin',
    prompt: 'Liste elemanları üzerinde dönen bu kodun çıktısı sırasıyla nedir?',
    code: `sayilar = [3, 6, 9]
for s in sayilar:
    print(s)`,
    correctAnswer: '3, 6, 9',
    distractors: ['0, 1, 2', '3, 9', '18'],
    explanation:
      'for döngüsü sayilar listesindeki her elemanı sırayla s değişkenine atar ve yazdırır.',
  },
  {
    id: 7,
    topic: 'while Döngüsü',
    prompt: 'Bu while döngüsü çalıştırıldığında ekrana sırasıyla hangi sayılar yazdırılır?',
    code: `i = 1
while i <= 4:
    print(i)
    i = i + 1`,
    correctAnswer: '1, 2, 3, 4',
    distractors: ['1, 2, 3', '0, 1, 2, 3', '1, 2, 3, 4, 5'],
    explanation:
      'i değeri 1’den başlar ve 4’e eşit olana kadar her adımda 1 artarak 1, 2, 3, 4 değerlerini yazdırır.',
  },
  {
    id: 8,
    topic: 'Liste ve Metin',
    prompt: 'Metin (string) üzerinde çalışan bu döngünün çıktısı sırasıyla nedir?',
    code: `kelime = "KOD"
for harf in kelime:
    print(harf)`,
    correctAnswer: 'K, O, D',
    distractors: ['KOD', '0, 1, 2', 'D, O, K'],
    explanation:
      'String ifadelerde for döngüsü metindeki her karakteri baştan sona sırayla tek tek alır.',
  },
  {
    id: 9,
    topic: 'Adım ve Geri Sayım',
    prompt: 'Geriye doğru sayan bu döngü çalıştırıldığında ekrana sırasıyla ne yazdırılır?',
    code: `for i in range(5, 1, -1):
    print(i)`,
    correctAnswer: '5, 4, 3, 2',
    distractors: ['5, 4, 3, 2, 1', '4, 3, 2, 1', '1, 2, 3, 4'],
    explanation:
      '5’ten başlayıp 1’er azalarak ilerler; bitiş değeri olan 1 dahil edilmediği için 2’de durur.',
  },
  {
    id: 10,
    topic: 'while Döngüsü',
    prompt: 'Kod çalıştırıldığında while döngüsü ekrana sırasıyla ne yazdırır?',
    code: `i = 0
while i < 6:
    print(i)
    i = i + 2`,
    correctAnswer: '0, 2, 4',
    distractors: ['0, 2, 4, 6', '2, 4, 6', '0, 1, 2, 3, 4, 5'],
    explanation:
      'i değeri 0’dan başlar ve ikişer artar. i = 6 olduğunda i < 6 koşulu sağlanmadığı için döngü durur.',
  },
  {
    id: 11,
    topic: 'while Döngüsü',
    prompt: 'while döngüsü tamamlandığında ekrana yazdırılan toplam değeri kaçtır?',
    code: `i = 1
toplam = 0
while i <= 3:
    toplam = toplam + i
    i = i + 1
print(toplam)`,
    correctAnswer: '6',
    distractors: ['3', '10', '4'],
    explanation:
      'i sırasıyla 1, 2 ve 3 olur. toplam değerine 1 + 2 + 3 eklenerek sonuç 6 yazdırılır.',
  },
  {
    id: 12,
    topic: 'Toplama ve Sayaç',
    prompt: 'Başlangıç değeri 10 olan puan değişkeni ekrana kaç olarak yazdırılır?',
    code: `puan = 10
for i in range(3):
    puan = puan + 5
print(puan)`,
    correctAnswer: '25',
    distractors: ['15', '20', '30'],
    explanation:
      'Döngü 3 kez döner ve her turda puana 5 ekler: 10 + 5 + 5 + 5 = 25.',
  },
  {
    id: 13,
    topic: 'while Döngüsü',
    prompt: 'Geriye doğru sayan bu while döngüsünün çıktısı sırasıyla nedir?',
    code: `sayac = 3
while sayac > 0:
    print(sayac)
    sayac = sayac - 1`,
    correctAnswer: '3, 2, 1',
    distractors: ['3, 2, 1, 0', '2, 1, 0', '1, 2, 3'],
    explanation:
      'sayac 3, 2, 1 değerlerini yazdırır. sayac = 0 olduğunda sayac > 0 koşulu yanlış olur ve döngü biter.',
  },
  {
    id: 14,
    topic: 'Adım ve Geri Sayım',
    prompt: 'Bu kod çalıştırıldığında ekrana hangi toplam değeri yazdırılır?',
    code: `toplam = 0
for i in range(2, 7, 2):
    toplam = toplam + i
print(toplam)`,
    correctAnswer: '12',
    distractors: ['6', '18', '20'],
    explanation:
      'range(2, 7, 2) sırasıyla 2, 4 ve 6 değerlerini üretir. Toplamları 2 + 4 + 6 = 12 eder.',
  },
  {
    id: 15,
    topic: 'while Döngüsü',
    prompt: 'Döngü bittiğinde x değişkeninin ekrana yazdırdığı değer kaçtır?',
    code: `x = 2
while x < 10:
    x = x + 3
print(x)`,
    correctAnswer: '11',
    distractors: ['8', '10', '9'],
    explanation:
      'x sırasıyla 2 → 5 → 8 → 11 olur. 11 < 10 yanlış olduğu için döngü durur ve ekrana 11 yazdırılır.',
  },
  {
    id: 16,
    topic: 'while Döngüsü',
    prompt: 'Bu kod çalıştırıldığında ekrana yazdırılan adet değeri kaçtır?',
    code: `adet = 0
sayi = 1
while sayi < 8:
    adet = adet + 1
    sayi = sayi + 2
print(adet)`,
    correctAnswer: '4',
    distractors: ['3', '5', '8'],
    explanation:
      'sayi sırasıyla 1, 3, 5 ve 7 değerlerindeyken döngü çalışır. Toplam 4 adım sürdüğü için adet 4 olur.',
  },
  {
    id: 17,
    topic: 'Toplama ve Sayaç',
    prompt: 'Döngü bittiğinde bakiye değişkeninin çıktısı ne olur?',
    code: `bakiye = 20
for i in range(4):
    bakiye = bakiye - 3
print(bakiye)`,
    correctAnswer: '8',
    distractors: ['12', '5', '11'],
    explanation:
      'Döngü 4 kez çalışır ve her turda 20’den 3 çıkarılır: 20 - 12 = 8.',
  },
  {
    id: 18,
    topic: 'range() Kullanımı',
    prompt: 'Tek adımlı bu range() döngüsünün çıktısı nedir?',
    code: `for i in range(3, 4):
    print(i)`,
    correctAnswer: '3',
    distractors: ['3, 4', '0, 1, 2, 3', '4'],
    explanation:
      'range(3, 4) 3’ten başlar ve 4 hariç olduğu için yalnızca 3 değerini üretip biter.',
  },
  {
    id: 19,
    topic: 'while Döngüsü',
    prompt: 'while döngüsü sona erdiğinde ekrana yazdırılan puan değeri nedir?',
    code: `puan = 10
while puan > 4:
    puan = puan - 2
print(puan)`,
    correctAnswer: '4',
    distractors: ['6', '2', '0'],
    explanation:
      'puan sırasıyla 10 → 8 → 6 → 4 olur. 4 > 4 yanlış olduğu için döngü biter ve puan 4 yazdırılır.',
  },
  {
    id: 20,
    topic: 'while Döngüsü',
    prompt: 'Kodun sonunda ekrana yazdırılan sonuc değeri kaçtır?',
    code: `k = 1
sonuc = 1
while k <= 3:
    sonuc = sonuc * 2
    k = k + 1
print(sonuc)`,
    correctAnswer: '8',
    distractors: ['6', '4', '16'],
    explanation:
      'Döngü k = 1, 2 ve 3 için 3 kez çalışır. sonuc sırasıyla 2, 4 ve 8 değerini alır.',
  },
];

const OPTION_LABELS: OptionLabel[] = ['A', 'B', 'C', 'D'];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function prepareQuizQuestions(shuffleQuestionOrder = false): QuizQuestion[] {
  const orderedQuestions = shuffleQuestionOrder
    ? shuffleArray(RAW_QUESTIONS)
    : [...RAW_QUESTIONS];

  return orderedQuestions.map((question) => {
    const rawChoices = [
      { text: question.correctAnswer, isCorrect: true },
      ...question.distractors.map((text) => ({ text, isCorrect: false })),
    ];
    const shuffled = shuffleArray(rawChoices);

    return {
      ...question,
      options: shuffled.map((choice, index) => ({
        id: `q${question.id}-opt-${index}`,
        label: OPTION_LABELS[index],
        text: choice.text,
        isCorrect: choice.isCorrect,
      })),
    };
  });
}
