export type QuestionTopic =
  | 'range() Kullanımı'
  | 'Toplama ve Sayaç'
  | 'Liste ve Metin'
  | 'Koşullu Döngüler'
  | 'Adım ve Geri Sayım';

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
    topic: 'Liste ve Metin',
    prompt: 'Kod çalıştırıldığında ekrana hangi sayı yazdırılır?',
    code: `liste = [2, 4, 6]
toplam = 0
for eleman in liste:
    toplam = toplam + eleman
print(toplam)`,
    correctAnswer: '12',
    distractors: ['6', '10', '24'],
    explanation:
      'Listedeki tüm elemanlar (2 + 4 + 6) toplam değişkenine eklenir ve sonuç 12 yazdırılır.',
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
    topic: 'range() Kullanımı',
    prompt: 'Döngü boyunca ekrana sırasıyla hangi değerler yazdırılır?',
    code: `for i in range(1, 4):
    sonuc = i * 2
    print(sonuc)`,
    correctAnswer: '2, 4, 6',
    distractors: ['1, 2, 3', '2, 4, 6, 8', '0, 2, 4'],
    explanation:
      'i değeri 1, 2 ve 3 olur. Her adımda 2 ile çarpıldığı için 2, 4, 6 değerleri yazdırılır.',
  },
  {
    id: 11,
    topic: 'Toplama ve Sayaç',
    prompt: 'Kodun sonunda ekrana yazdırılan carpim değeri kaçtır?',
    code: `carpim = 1
for i in range(1, 4):
    carpim = carpim * i
print(carpim)`,
    correctAnswer: '6',
    distractors: ['24', '3', '1'],
    explanation:
      'i değerleri 1, 2, 3 olur. Çarpım sırasıyla 1×1=1, 1×2=2, 2×3=6 değerine ulaşır.',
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
    topic: 'Koşullu Döngüler',
    prompt: 'Koşul içeren bu döngü çalıştırıldığında ekrana kaç yazdırılır?',
    code: `sayilar = [4, 9, 2, 7]
adet = 0
for s in sayilar:
    if s > 5:
        adet = adet + 1
print(adet)`,
    correctAnswer: '2',
    distractors: ['4', '16', '3'],
    explanation:
      'Listede 5’ten büyük olan yalnızca 9 ve 7 vardır. Bu nedenle adet 2 kez artar.',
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
    topic: 'Liste ve Metin',
    prompt: 'Döngü tamamlandığında ekrana yazdırılan sayac değeri nedir?',
    code: `isim = "Ali"
sayac = 0
for harf in isim:
    sayac = sayac + 1
print(sayac)`,
    correctAnswer: '3',
    distractors: ['2', '4', 'Ali'],
    explanation:
      '"Ali" kelimesi 3 karakterden oluştuğu için döngü 3 kez çalışır ve sayac 3 olur.',
  },
  {
    id: 16,
    topic: 'Koşullu Döngüler',
    prompt: 'Bu kod çalıştırıldığında ekrana sırasıyla hangi sayılar yazdırılır?',
    code: `for i in range(1, 6):
    if i % 2 == 0:
        print(i)`,
    correctAnswer: '2, 4',
    distractors: ['1, 3, 5', '2, 4, 6', '0, 2, 4'],
    explanation:
      '1 ile 5 arasındaki sayılardan 2’ye tam bölünen (çift) olanlar yalnızca 2 ve 4’tür.',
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
    topic: 'range() Kullanımı',
    prompt: 'Döngü sona erdiğinde son değişkeninin ekrana yazdırdığı değer kaçtır?',
    code: `son = 0
for x in range(10, 14):
    son = x
print(son)`,
    correctAnswer: '13',
    distractors: ['14', '10', '46'],
    explanation:
      'x sırasıyla 10, 11, 12, 13 olur. Döngü bittiğinde son değişkeninde kalan son değer 13’tür.',
  },
  {
    id: 20,
    topic: 'Koşullu Döngüler',
    prompt: 'Listedeki sayıları kontrol eden bu kodun çıktısı nedir?',
    code: `notlar = [12, 45, 30]
en_buyuk = 0
for n in notlar:
    if n > en_buyuk:
        en_buyuk = n
print(en_buyuk)`,
    correctAnswer: '45',
    distractors: ['30', '87', '12'],
    explanation:
      'İlk turda en_buyuk 12 olur, ikinci turda 45 > 12 olduğu için 45 olur; 30 > 45 yanlış olduğu için değişmez.',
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
