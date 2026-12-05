export type SceneId =
  | 'size'
  | 'temperature'
  | 'timeOfDay'
  | 'speed'
  | 'fullness'
  | 'doorState'
  | 'weight'
  | 'emotion'
  | 'vertical'
  | 'light'
  | 'length'
  | 'cleanliness';

export interface AntonymWord {
  text: string;
  example: string;
  accentHex: string;
  stageBgClass: string;
  textColorClass: string;
  isDarkStage?: boolean;
}

export interface AntonymPair {
  id: SceneId;
  category: string;
  wordA: AntonymWord;
  wordB: AntonymWord;
}

export const ANTONYM_PAIRS: AntonymPair[] = [
  {
    id: 'size',
    category: 'Boyut',
    wordA: {
      text: 'Büyük',
      example: 'Sevimli fil dev gibi ve çok büyük!',
      accentHex: '#FF785A',
      stageBgClass: 'bg-amber-50',
      textColorClass: 'text-orange-600',
    },
    wordB: {
      text: 'Küçük',
      example: 'Minik tırtıl yaprağın üstünde çok küçük.',
      accentHex: '#38BDF8',
      stageBgClass: 'bg-sky-50',
      textColorClass: 'text-sky-600',
    },
  },
  {
    id: 'temperature',
    category: 'Sıcaklık',
    wordA: {
      text: 'Sıcak',
      example: 'Yaz güneşi gökyüzünde sımsıcak parlıyor.',
      accentHex: '#F59E0B',
      stageBgClass: 'bg-amber-50',
      textColorClass: 'text-amber-600',
    },
    wordB: {
      text: 'Soğuk',
      example: 'Kışın kar taneleri ve buzlar çok soğuk olur.',
      accentHex: '#0EA5E9',
      stageBgClass: 'bg-cyan-50',
      textColorClass: 'text-cyan-700',
    },
  },
  {
    id: 'timeOfDay',
    category: 'Zaman',
    wordA: {
      text: 'Gündüz',
      example: 'Gündüz olunca gökyüzü masmavi ve aydınlık olur.',
      accentHex: '#0284C7',
      stageBgClass: 'bg-sky-100',
      textColorClass: 'text-sky-700',
    },
    wordB: {
      text: 'Gece',
      example: 'Gece olunca ay dede ve yıldızlar gökyüzüne çıkar.',
      accentHex: '#6366F1',
      stageBgClass: 'bg-indigo-950',
      textColorClass: 'text-indigo-700',
      isDarkStage: true,
    },
  },
  {
    id: 'speed',
    category: 'Hız',
    wordA: {
      text: 'Hızlı',
      example: 'Uzay roketi yıldızlara doğru çok hızlı uçar.',
      accentHex: '#F43F5E',
      stageBgClass: 'bg-rose-50',
      textColorClass: 'text-rose-600',
    },
    wordB: {
      text: 'Yavaş',
      example: 'Sevimli kaplumbağa yolunda adım adım yavaş yürür.',
      accentHex: '#10B981',
      stageBgClass: 'bg-emerald-50',
      textColorClass: 'text-emerald-700',
    },
  },
  {
    id: 'fullness',
    category: 'Miktar',
    wordA: {
      text: 'Dolu',
      example: 'Bardak taze portakal suyuyla ağzına kadar dolu.',
      accentHex: '#F97316',
      stageBgClass: 'bg-orange-50',
      textColorClass: 'text-orange-600',
    },
    wordB: {
      text: 'Boş',
      example: 'Meyve suyunu içince bardak tamamen boş kaldı.',
      accentHex: '#64748B',
      stageBgClass: 'bg-slate-100',
      textColorClass: 'text-slate-600',
    },
  },
  {
    id: 'doorState',
    category: 'Durum',
    wordA: {
      text: 'Açık',
      example: 'Hazine sandığının kapağı ardına kadar açık!',
      accentHex: '#EAB308',
      stageBgClass: 'bg-yellow-50',
      textColorClass: 'text-amber-700',
    },
    wordB: {
      text: 'Kapalı',
      example: 'Kilitli sandığın kapağı sıkıca kapalı duruyor.',
      accentHex: '#6366F1',
      stageBgClass: 'bg-indigo-50',
      textColorClass: 'text-indigo-700',
    },
  },
  {
    id: 'weight',
    category: 'Ağırlık',
    wordA: {
      text: 'Ağır',
      example: 'Tahterevallide büyük kaya çok ağır olduğu için aşağı iner.',
      accentHex: '#475569',
      stageBgClass: 'bg-slate-100',
      textColorClass: 'text-slate-700',
    },
    wordB: {
      text: 'Hafif',
      example: 'Renkli kuş tüyü pamuk gibi hafif olduğu için havada uçar.',
      accentHex: '#14B8A6',
      stageBgClass: 'bg-teal-50',
      textColorClass: 'text-teal-700',
    },
  },
  {
    id: 'emotion',
    category: 'Duygu',
    wordA: {
      text: 'Mutlu',
      example: 'Oyun oynarken yüzümüz güler ve çok mutlu oluruz.',
      accentHex: '#10B981',
      stageBgClass: 'bg-emerald-50',
      textColorClass: 'text-emerald-700',
    },
    wordB: {
      text: 'Üzgün',
      example: 'Oyuncağımız kaybolunca biraz üzgün hissedebiliriz.',
      accentHex: '#3B82F6',
      stageBgClass: 'bg-blue-50',
      textColorClass: 'text-blue-700',
    },
  },
  {
    id: 'vertical',
    category: 'Yön',
    wordA: {
      text: 'Yukarı',
      example: 'Renkli sıcak hava balonu bulutların yanına, yukarı çıkıyor.',
      accentHex: '#EC4899',
      stageBgClass: 'bg-sky-50',
      textColorClass: 'text-pink-600',
    },
    wordB: {
      text: 'Aşağı',
      example: 'Balon inişe geçip yeşil tepelere, aşağı iniyor.',
      accentHex: '#0EA5E9',
      stageBgClass: 'bg-lime-50',
      textColorClass: 'text-sky-700',
    },
  },
  {
    id: 'light',
    category: 'Işık',
    wordA: {
      text: 'Aydınlık',
      example: 'Ampul yanınca bütün oda pırıl pırıl aydınlık olur.',
      accentHex: '#F59E0B',
      stageBgClass: 'bg-amber-50',
      textColorClass: 'text-amber-600',
    },
    wordB: {
      text: 'Karanlık',
      example: 'Işık sönünce etraf sessiz ve karanlık olur.',
      accentHex: '#818CF8',
      stageBgClass: 'bg-slate-900',
      textColorClass: 'text-slate-800',
      isDarkStage: true,
    },
  },
  {
    id: 'length',
    category: 'Uzunluk',
    wordA: {
      text: 'Uzun',
      example: 'Boyalı kurşun kalem henüz hiç açılmamış, upuzun!',
      accentHex: '#8B5CF6',
      stageBgClass: 'bg-violet-50',
      textColorClass: 'text-violet-700',
    },
    wordB: {
      text: 'Kısa',
      example: 'Çok resim çizince kalemimiz küçülüp kısa kaldı.',
      accentHex: '#F97316',
      stageBgClass: 'bg-orange-50',
      textColorClass: 'text-orange-600',
    },
  },
  {
    id: 'cleanliness',
    category: 'Temizlik',
    wordA: {
      text: 'Temiz',
      example: 'Sabun köpükleriyle yıkanan tişörtümüz tertemiz parlıyor.',
      accentHex: '#0EA5E9',
      stageBgClass: 'bg-sky-50',
      textColorClass: 'text-sky-700',
    },
    wordB: {
      text: 'Kirli',
      example: 'Çamurda oyun oynayınca tişörtümüz biraz kirli oldu.',
      accentHex: '#B45309',
      stageBgClass: 'bg-amber-50',
      textColorClass: 'text-amber-800',
    },
  },
];

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
