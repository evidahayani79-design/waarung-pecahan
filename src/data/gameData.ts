export interface WarungItem {
  id: string;
  name: string;
  unit: string;
  price: number;
  category: 'Bumbu' | 'Sembako' | 'Jajan' | 'Minuman';
  color: string;
  accent: string;
  shortCode: string;
}

export interface ShoppingOrderItem {
  itemId: string;
  qty: number;
}

export interface IntegerQuestion {
  id: string;
  topic: string;
  prompt: string;
  expression?: string;
  options: number[];
  answer: number;
  explanation: string;
  numberLineHint?: {
    start: number;
    delta: number;
    end: number;
  };
}

export interface WarungCheckoutProblem {
  prompt: string;
  contextDetail: string;
  options: number[];
  answer: number;
  unitLabel: string;
  explanation: string;
}

export interface GameLevel {
  id: number;
  name: string;
  difficultyLabel: string;
  topicTitle: string;
  topicSummary: string;
  emakQuote: string;
  itemCount: number;
  hasDogObstacle: boolean;
  hasFriendObstacle: boolean;
  checkpoints: number[]; // Positions on the number line road (-8 to +10)
  warungPos: number;
  startPos: number;
}

export const WARUNG_CATALOG: WarungItem[] = [
  { id: 'garam', name: 'Garam Dapur', unit: 'bks', price: 2000, category: 'Bumbu', color: '#E0F2FE', accent: '#0369A1', shortCode: 'GRM' },
  { id: 'kecap', name: 'Kecap Manis', unit: 'btl', price: 7000, category: 'Bumbu', color: '#FEF3C7', accent: '#92400E', shortCode: 'KCP' },
  { id: 'telur', name: 'Telur Ayam', unit: 'btr', price: 2500, category: 'Sembako', color: '#FFEDD5', accent: '#C2410C', shortCode: 'TLR' },
  { id: 'gula', name: 'Gula Pasir', unit: 'kg', price: 14000, category: 'Sembako', color: '#F1F5F9', accent: '#334155', shortCode: 'GUL' },
  { id: 'beras', name: 'Beras Pulen', unit: 'ltr', price: 12000, category: 'Sembako', color: '#ECFDF5', accent: '#047857', shortCode: 'BRS' },
  { id: 'minyak', name: 'Minyak Goreng', unit: 'pch', price: 16000, category: 'Sembako', color: '#FEF9C3', accent: '#A16207', shortCode: 'MYK' },
  { id: 'sabun', name: 'Sabun Mandi', unit: 'btg', price: 4000, category: 'Sembako', color: '#FCE7F3', accent: '#BE185D', shortCode: 'SBN' },
  { id: 'teh', name: 'Teh Celup', unit: 'ktk', price: 6000, category: 'Minuman', color: '#DCFCE7', accent: '#15803D', shortCode: 'TEH' },
  { id: 'tempe', name: 'Tempe Papan', unit: 'ppn', price: 5000, category: 'Sembako', color: '#FEF3C7', accent: '#B45309', shortCode: 'TMP' },
  { id: 'kerupuk', name: 'Kerupuk Kaleng', unit: 'bks', price: 3000, category: 'Jajan', color: '#FFE4E6', accent: '#BE123C', shortCode: 'KRP' },
  { id: 'cabai', name: 'Cabai Rawit', unit: 'ons', price: 8000, category: 'Bumbu', color: '#FEE2E2', accent: '#B91C1C', shortCode: 'CBI' },
  { id: 'terigu', name: 'Tepung Terigu', unit: 'bks', price: 9000, category: 'Sembako', color: '#F3F4F6', accent: '#374151', shortCode: 'TRG' },
];

export const GAME_LEVELS: GameLevel[] = [
  {
    id: 1,
    name: 'Level 1 · Gampang',
    difficultyLabel: 'Dasar',
    topicTitle: 'Garis Bilangan & Perbandingan',
    topicSummary: 'Mengenal posisi bilangan positif (+), nol (0), dan bilangan negatif (-) di jalan kampung.',
    emakQuote: 'Nak, tolong ke Warung Bu RT ya! Ingat baik-baik daftar belanjaannya dan perhatikan patok angka di jalan.',
    itemCount: 2,
    hasDogObstacle: false,
    hasFriendObstacle: false,
    checkpoints: [2, 5, 8],
    warungPos: 10,
    startPos: 0,
  },
  {
    id: 2,
    name: 'Level 2 · Lumayan',
    difficultyLabel: 'Menengah Awal',
    topicTitle: 'Penjumlahan & Pengurangan Bilangan Bulat',
    topicSummary: 'Menghitung langkah maju (+) dan mundur (-) termasuk melewati titik nol.',
    emakQuote: 'Hari ini Emak butuh bahan buat bikin sayur asem. Hati-hati di jalan, ada anjing Pak Somad berkeliaran!',
    itemCount: 3,
    hasDogObstacle: true,
    hasFriendObstacle: false,
    checkpoints: [-2, 3, 7],
    warungPos: 10,
    startPos: 0,
  },
  {
    id: 3,
    name: 'Level 3 · Menantang',
    difficultyLabel: 'Menengah',
    topicTitle: 'Operasi Tanda Ganda & Selisih',
    topicSummary: 'Mengurangi bilangan negatif a - (-b) = a + b serta menghitung selisih jarak.',
    emakQuote: 'Jangan mampir main kelereng dulu ya, Nak! Udin biasanya nongkrong di pinggir gang nungguin kamu.',
    itemCount: 3,
    hasDogObstacle: true,
    hasFriendObstacle: true,
    checkpoints: [-3, 2, 6],
    warungPos: 10,
    startPos: 0,
  },
  {
    id: 4,
    name: 'Level 4 · Jagoan',
    difficultyLabel: 'Mahir',
    topicTitle: 'Perkalian & Pembagian Bilangan Bulat',
    topicSummary: 'Menguasai aturan tanda positif dan negatif saat mengalikan dan membagi bilangan bulat.',
    emakQuote: 'Pesanan Emak agak banyak nih buat arisan RT. Fokus hitung tanda positif dan negatifnya ya!',
    itemCount: 4,
    hasDogObstacle: true,
    hasFriendObstacle: true,
    checkpoints: [-4, 1, 5, 8],
    warungPos: 10,
    startPos: 0,
  },
  {
    id: 5,
    name: 'Level 5 · Emak Mode',
    difficultyLabel: 'Tantangan Puncak',
    topicTitle: 'Operasi Campuran & Soal Cerita',
    topicSummary: 'Menyelesaikan operasi campuran bilangan bulat, suhu, ketinggian, dan transaksi warung.',
    emakQuote: 'Ini ujian sejati anak berbakti! Hafalkan 5 pesanan Emak, hindari semua rintangan, dan selesaikan hitungan!',
    itemCount: 5,
    hasDogObstacle: true,
    hasFriendObstacle: true,
    checkpoints: [-5, 0, 4, 8],
    warungPos: 10,
    startPos: 0,
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function buildOptions(answer: number, spread: number[] = [-4, -2, -1, 1, 2, 3, 4, 6, -6]): number[] {
  const set = new Set<number>([answer]);
  const shuffled = [...spread].sort(() => Math.random() - 0.5);
  for (const offset of shuffled) {
    if (set.size >= 4) break;
    const candidate = answer + offset;
    if (candidate !== answer) set.add(candidate);
  }
  // Ensure sign-flip distractor is often included for integer learning!
  if (answer !== 0 && !set.has(-answer) && set.size < 4) {
    set.add(-answer);
  }
  while (set.size < 4) {
    set.add(answer + randInt(-9, 9));
  }
  return Array.from(set).sort((a, b) => a - b);
}

export function formatSigned(n: number): string {
  return n > 0 ? `+${n}` : `${n}`;
}

export function generateShoppingList(count: number): ShoppingOrderItem[] {
  const pool = [...WARUNG_CATALOG].sort(() => Math.random() - 0.5).slice(0, count);
  return pool.map((item) => ({
    itemId: item.id,
    qty: randInt(1, count >= 4 ? 3 : 2),
  }));
}

export function generateQuestionForLevel(levelId: number, idx: number): IntegerQuestion {
  const qId = `L${levelId}-Q${idx}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

  if (levelId === 1) {
    const mode = idx % 3;
    if (mode === 0) {
      const start = randInt(-4, 4);
      const delta = randInt(2, 6);
      const ans = start + delta;
      return {
        id: qId,
        topic: 'Garis Bilangan (Maju)',
        prompt: `Kamu berdiri di patok ${start}. Jika melangkah maju ${delta} satuan ke kanan, kamu tiba di angka berapa?`,
        expression: `${start} + ${delta} = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Dari ${start}, melangkah maju ${delta} langkah ke arah kanan berarti ditambah ${delta}, sehingga sampai di ${ans}.`,
        numberLineHint: { start, delta, end: ans },
      };
    } else if (mode === 1) {
      const start = randInt(-2, 5);
      const delta = -randInt(3, 6);
      const ans = start + delta;
      return {
        id: qId,
        topic: 'Garis Bilangan (Mundur)',
        prompt: `Kamu berada di titik ${start}, lalu mundur ${Math.abs(delta)} langkah ke kiri. Di titik mana posisimu sekarang?`,
        expression: `${start} - ${Math.abs(delta)} = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Mulai dari ${start}, mundur ${Math.abs(delta)} langkah ke kiri pada garis bilangan membawa kamu ke ${ans}.`,
        numberLineHint: { start, delta, end: ans },
      };
    } else {
      const target = -randInt(2, 7);
      const delta = randInt(2, 5);
      const ans = target + delta;
      return {
        id: qId,
        topic: 'Mengenal Bilangan Negatif',
        prompt: `Pos ronda ada di titik ${target}. Jika berjalan ${delta} langkah ke kanan menuju rumah Emak (0), di titik mana kamu berada?`,
        expression: `${target} + ${delta} = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Bergerak ke kanan berarti bertambah (+). Dari ${target} maju ${delta} langkah menjadi ${ans}.`,
        numberLineHint: { start: target, delta, end: ans },
      };
    }
  }

  if (levelId === 2) {
    const mode = idx % 3;
    if (mode === 0) {
      const a = -randInt(3, 9);
      const b = randInt(4, 12);
      const ans = a + b;
      return {
        id: qId,
        topic: 'Penjumlahan Bilangan Negatif & Positif',
        prompt: `Hitung hasil penjumlahan bilangan bulat berikut:`,
        expression: `${a} + ${b} = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Mulai dari ${a} di garis bilangan, lalu maju ${b} langkah ke kanan menuju ${ans}.`,
        numberLineHint: { start: a, delta: b, end: ans },
      };
    } else if (mode === 1) {
      const a = randInt(1, 6);
      const b = randInt(4, 10);
      const ans = a - b;
      return {
        id: qId,
        topic: 'Pengurangan Melewati Nol',
        prompt: `Hitung hasil pengurangan bilangan bulat berikut:`,
        expression: `${a} - ${b} = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Dari titik ${a}, mundur ${b} langkah melewati 0 akan berakhir di ${ans}.`,
        numberLineHint: { start: a, delta: -b, end: ans },
      };
    } else {
      const a = -randInt(2, 6);
      const b = randInt(2, 5);
      const ans = a - b;
      return {
        id: qId,
        topic: 'Pengurangan Bilangan Negatif',
        prompt: `Jika dari posisi ${a} kamu mundur lagi ${b} langkah, hasilnya adalah:`,
        expression: `${a} - ${b} = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Dari ${a} mundur ${b} langkah semakin ke kiri, yaitu ${ans}.`,
        numberLineHint: { start: a, delta: -b, end: ans },
      };
    }
  }

  if (levelId === 3) {
    const mode = idx % 3;
    if (mode === 0) {
      const a = -randInt(2, 7);
      const b = randInt(3, 9);
      const ans = a - -b;
      return {
        id: qId,
        topic: 'Pengurangan Bilangan Negatif Ganda',
        prompt: `Ingat aturan tanda! Hitung nilai dari:`,
        expression: `(${a}) - (-${b}) = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Mengurangi bilangan negatif sama dengan menjumlahkan: (${a}) - (-${b}) = ${a} + ${b} = ${ans}.`,
        numberLineHint: { start: a, delta: b, end: ans },
      };
    } else if (mode === 1) {
      const a = randInt(2, 7);
      const b = randInt(4, 9);
      const ans = a + -b;
      return {
        id: qId,
        topic: 'Menjumlahkan Bilangan Negatif',
        prompt: `Selesaikan operasi bilangan bulat berikut:`,
        expression: `${a} + (-${b}) = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Menambah bilangan negatif sama dengan bergerak mundur: ${a} - ${b} = ${ans}.`,
        numberLineHint: { start: a, delta: -b, end: ans },
      };
    } else {
      const posA = -randInt(3, 6);
      const posB = randInt(3, 7);
      const ans = posB - posA;
      return {
        id: qId,
        topic: 'Selisih Jarak Garis Bilangan',
        prompt: `Jarak antara Pos Ronda di titik ${posA} dan Warung Bu RT di titik ${posB} adalah berapa langkah?`,
        expression: `${posB} - (${posA}) = ?`,
        options: buildOptions(ans),
        answer: ans,
        explanation: `Selisih jarak = titik kanan dikurangi titik kiri = ${posB} - (${posA}) = ${posB} + ${Math.abs(posA)} = ${ans}.`,
        numberLineHint: { start: posA, delta: ans, end: posB },
      };
    }
  }

  if (levelId === 4) {
    const mode = idx % 3;
    if (mode === 0) {
      const a = -randInt(2, 6);
      const b = randInt(2, 5);
      const ans = a * b;
      return {
        id: qId,
        topic: 'Perkalian Beda Tanda',
        prompt: `Tentukan hasil perkalian bilangan bulat berikut:`,
        expression: `(${a}) × ${b} = ?`,
        options: buildOptions(ans, [-4, -2, 2, 4, -ans * 2]),
        answer: ans,
        explanation: `Bilangan negatif dikali bilangan positif menghasilkan bilangan negatif: (${a}) × ${b} = ${ans}.`,
      };
    } else if (mode === 1) {
      const a = -randInt(2, 5);
      const b = -randInt(2, 5);
      const ans = a * b;
      return {
        id: qId,
        topic: 'Perkalian Negatif × Negatif',
        prompt: `Hitung hasil perkalian dua bilangan negatif ini:`,
        expression: `(${a}) × (${b}) = ?`,
        options: buildOptions(ans, [-ans * 2, -2, 2, 4]),
        answer: ans,
        explanation: `Negatif dikali negatif menghasilkan bilangan positif: (${a}) × (${b}) = +${ans}.`,
      };
    } else {
      const divisor = -randInt(2, 6);
      const quotient = randInt(2, 6) * (Math.random() > 0.5 ? 1 : -1);
      const dividend = divisor * quotient;
      return {
        id: qId,
        topic: 'Pembagian Bilangan Bulat',
        prompt: `Hitung hasil pembagian bilangan bulat berikut:`,
        expression: `(${dividend}) ÷ (${divisor}) = ?`,
        options: buildOptions(quotient),
        answer: quotient,
        explanation:
          quotient > 0
            ? `Negatif dibagi negatif menghasilkan positif: (${dividend}) ÷ (${divisor}) = ${quotient}.`
            : `Positif dibagi negatif menghasilkan negatif: ${dividend} ÷ (${divisor}) = ${quotient}.`,
      };
    }
  }

  // Level 5: Emak Mode (Operasi Campuran & Soal Cerita)
  const mode = idx % 4;
  if (mode === 0) {
    const startTemp = -randInt(3, 8);
    const rise = randInt(5, 11);
    const ans = startTemp + rise;
    return {
      id: qId,
      topic: 'Soal Cerita Suhu Freezer',
      prompt: `Suhu kulkas es krim di warung awalnya ${startTemp}°C. Karena pintu terbuka, suhu naik ${rise}°C. Berapa suhu kulkas sekarang?`,
      expression: `${startTemp} + ${rise} = ?`,
      options: buildOptions(ans),
      answer: ans,
      explanation: `Suhu naik berarti ditambah: ${startTemp}°C + ${rise}°C = ${ans}°C.`,
      numberLineHint: { start: startTemp, delta: rise, end: ans },
    };
  } else if (mode === 1) {
    const a = randInt(3, 8);
    const b = -randInt(2, 4);
    const c = randInt(4, 10);
    const ans = a * b + c;
    return {
      id: qId,
      topic: 'Operasi Hitung Campuran',
      prompt: `Ingat urutan operasi (kerjakan perkalian lebih dulu!):`,
      expression: `${a} × (${b}) + ${c} = ?`,
      options: buildOptions(ans),
      answer: ans,
      explanation: `Kerjakan perkalian dulu: ${a} × (${b}) = ${a * b}. Lalu ${a * b} + ${c} = ${ans}.`,
    };
  } else if (mode === 2) {
    const q = randInt(2, 5);
    const d = -randInt(2, 4);
    const prod = q * d;
    const sub = randInt(3, 7);
    const ans = prod - -sub;
    return {
      id: qId,
      topic: 'Operasi Campuran Negatif',
      prompt: `Selesaikan perhitungan bilangan bulat berikut:`,
      expression: `(${prod}) ÷ (${d}) - (-${sub}) = ?`,
      options: buildOptions(ans),
      answer: ans,
      explanation: `Pembagian dulu: (${prod}) ÷ (${d}) = ${q}. Kemudian ${q} - (-${sub}) = ${q} + ${sub} = ${ans}.`,
    };
  } else {
    const depth = -randInt(4, 8);
    const climb = randInt(3, 6);
    const slip = randInt(1, 2);
    const ans = depth + climb - slip;
    return {
      id: qId,
      topic: 'Soal Cerita Posisi & Ketinggian',
      prompt: `Ember sumur berada di kedalaman ${depth} meter. Ditarik naik ${climb} meter lalu merosot turun ${slip} meter. Di posisi berapa ember itu sekarang?`,
      expression: `${depth} + ${climb} - ${slip} = ?`,
      options: buildOptions(ans),
      answer: ans,
      explanation: `Mulai di ${depth}, naik +${climb} menjadi ${depth + climb}, lalu turun -${slip} sehingga di posisi ${ans} meter.`,
      numberLineHint: { start: depth, delta: climb - slip, end: ans },
    };
  }
}

export function generateFriendChallenge(levelId: number): IntegerQuestion {
  return generateQuestionForLevel(Math.max(1, levelId), randInt(0, 5));
}

export function generateWarungCheckoutProblem(levelId: number, totalHarga: number): WarungCheckoutProblem {
  const ribuan = Math.round(totalHarga / 1000);
  if (levelId <= 2) {
    const uangPas = Math.ceil((ribuan + randInt(2, 8)) / 5) * 5;
    const kembalian = uangPas - ribuan;
    return {
      prompt: `Total belanjaanmu Rp ${totalHarga.toLocaleString('id-ID')}. Kamu membayar dengan uang Rp ${(uangPas * 1000).toLocaleString('id-ID')}. Berapa ribu rupiah kembalianmu?`,
      contextDetail: `Hitung dengan bilangan bulat (dalam ribuan rupiah): ${uangPas} - ${ribuan}`,
      options: buildOptions(kembalian, [-3, -2, -1, 1, 2, 3, 5]),
      answer: kembalian,
      unitLabel: 'ribu rupiah',
      explanation: `Uang ${uangPas} ribu dikurangi belanja ${ribuan} ribu = +${kembalian} ribu (kembalian Rp ${(kembalian * 1000).toLocaleString('id-ID')}).`,
    };
  } else if (levelId === 3 || levelId === 4) {
    const uangKurang = Math.max(5, ribuan - randInt(2, 6));
    const selisih = uangKurang - ribuan; // negative (kasbon/kurang)
    return {
      prompt: `Total belanjaanmu Rp ${totalHarga.toLocaleString('id-ID')}, tetapi uang di sakumu hanya Rp ${(uangKurang * 1000).toLocaleString('id-ID')}. Nyatakan kondisi uangmu dalam bilangan bulat (ribuan)!`,
      contextDetail: `Saldo uang - Total belanja = ${uangKurang} - ${ribuan} (tanda negatif berarti kurang/kasbon)`,
      options: buildOptions(selisih, [-3, -2, -1, 1, 2, 4]),
      answer: selisih,
      unitLabel: 'ribu (kasbon)',
      explanation: `${uangKurang} - ${ribuan} = ${selisih}. Artinya uangmu kurang Rp ${(Math.abs(selisih) * 1000).toLocaleString('id-ID')} (${selisih} ribu).`,
    };
  } else {
    const suhuAwal = -randInt(5, 10);
    const naik = randInt(3, 7);
    const suhuAkhir = suhuAwal + naik;
    return {
      prompt: `Bonus tantangan Bu RT! Di warung ada es batu bersuhu ${suhuAwal}°C. Setelah ditaruh di meja, suhunya naik ${naik}°C. Berapa suhu es sekarang?`,
      contextDetail: `Operasi suhu bilangan bulat: ${suhuAwal} + ${naik}`,
      options: buildOptions(suhuAkhir),
      answer: suhuAkhir,
      unitLabel: '°C',
      explanation: `Suhu awal ${suhuAwal}°C naik ${naik}°C menjadi ${suhuAwal} + ${naik} = ${suhuAkhir}°C.`,
    };
  }
}

export interface LevelScoreRecord {
  bestScore: number;
  stars: number; // 1..3
  completedAt: string;
}

const STORAGE_KEY = 'emak_ke_warung_bilangan_bulat_scores_v1';

export function loadScoreRecords(): Record<number, LevelScoreRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<number, LevelScoreRecord>;
  } catch {
    return {};
  }
}

export function saveScoreRecord(levelId: number, score: number, stars: number): Record<number, LevelScoreRecord> {
  const existing = loadScoreRecords();
  const prev = existing[levelId];
  const updated: Record<number, LevelScoreRecord> = {
    ...existing,
    [levelId]: {
      bestScore: prev ? Math.max(prev.bestScore, score) : score,
      stars: prev ? Math.max(prev.stars, stars) : stars,
      completedAt: new Date().toLocaleDateString('id-ID'),
    },
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearScoreRecords(): Record<number, LevelScoreRecord> {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return {};
}
