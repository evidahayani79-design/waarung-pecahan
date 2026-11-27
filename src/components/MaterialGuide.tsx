import React, { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface MaterialGuideProps {
  onStartPlay: () => void;
}

interface QuickTryItem {
  id: string;
  question: string;
  options: number[];
  answer: number;
  hint: string;
}

const QUICK_CHECKS: QuickTryItem[] = [
  {
    id: 'q1',
    question: 'Di antara -7 dan -3, manakah bilangan yang nilainya lebih besar?',
    options: [-7, -3],
    answer: -3,
    hint: '-3 berada di sebelah kanan -7 pada garis bilangan, jadi -3 > -7.',
  },
  {
    id: 'q2',
    question: 'Berapakah hasil dari (-4) - (-9)?',
    options: [-13, -5, 5, 13],
    answer: 5,
    hint: 'Tanda kurang bertemu negatif berubah jadi tambah: -4 + 9 = 5.',
  },
  {
    id: 'q3',
    question: 'Berapakah hasil dari (-6) × (-3)?',
    options: [-18, -9, 9, 18],
    answer: 18,
    hint: 'Bilangan negatif dikali bilangan negatif menghasilkan bilangan positif (+18).',
  },
];

export const MaterialGuide: React.FC<MaterialGuideProps> = ({ onStartPlay }) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleSelect = (qId: string, val: number, correct: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
    if (val === correct) {
      soundFX.playCorrect();
    } else {
      soundFX.playWrong();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCE2D7] pb-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#15803D]">Ringkasan Materi Kelas</p>
          <h1 className="text-3xl font-bold text-[#1A241C] mt-1 tracking-tight">
            Panduan Lengkap Bilangan Bulat
          </h1>
          <p className="text-base text-[#4A584D] mt-2 leading-relaxed">
            Pelajari aturan dasar sebelum berangkat ke Warung Bu RT agar perjalananmu lancar tanpa terpeleset soal.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartPlay}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15803D] text-white text-sm font-semibold rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Siap Berangkat ke Warung
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 4 Structured Concept Modules */}
      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white border border-[#DCE2D7] rounded-2xl p-6 space-y-3">
          <p className="text-xs font-semibold text-[#4A584D]">01. Mengenal Bilangan Bulat</p>
          <h2 className="text-xl font-bold text-[#1A241C]">Bilangan Negatif, Nol, dan Positif</h2>
          <p className="text-sm text-[#374339] leading-relaxed">
            Bilangan bulat terdiri atas bilangan bulat negatif (sebelah kiri 0), bilangan nol (0), dan bilangan bulat positif (sebelah kanan 0). Semakin ke kanan nilainya semakin besar; semakin ke kiri nilainya semakin kecil.
          </p>
          <div className="p-3.5 bg-[#F6F7F2] rounded-xl font-mono text-sm text-[#1A241C] tabular-nums">
            ... -4 &lt; -3 &lt; -2 &lt; -1 &lt; 0 &lt; +1 &lt; +2 &lt; +3 ...
          </div>
        </section>

        <section className="bg-white border border-[#DCE2D7] rounded-2xl p-6 space-y-3">
          <p className="text-xs font-semibold text-[#4A584D]">02. Penjumlahan & Pengurangan</p>
          <h2 className="text-xl font-bold text-[#1A241C]">Aturan Tanda Bertemu</h2>
          <p className="text-sm text-[#374339] leading-relaxed">
            Saat dua tanda berdekatan, sederhanakan terlebih dahulu sebelum melangkah di garis bilangan:
          </p>
          <ul className="space-y-1.5 text-sm text-[#374339] font-mono tabular-nums bg-[#F6F7F2] p-3.5 rounded-xl">
            <li>a + (-b) = a - b &nbsp;&nbsp;(langkah mundur)</li>
            <li>a - (-b) = a + b &nbsp;&nbsp;(langkah maju)</li>
          </ul>
        </section>

        <section className="bg-white border border-[#DCE2D7] rounded-2xl p-6 space-y-3">
          <p className="text-xs font-semibold text-[#4A584D]">03. Perkalian & Pembagian</p>
          <h2 className="text-xl font-bold text-[#1A241C]">Tanda Sama Jadi Positif</h2>
          <p className="text-sm text-[#374339] leading-relaxed">
            Jika kedua bilangan bertanda sama (keduanya positif atau keduanya negatif), hasilnya positif. Jika berbeda tanda, hasilnya negatif.
          </p>
          <div className="grid grid-cols-2 gap-2 font-mono text-xs sm:text-sm bg-[#F6F7F2] p-3.5 rounded-xl tabular-nums">
            <span className="text-[#15803D] font-semibold">(+) × (+) = (+)</span>
            <span className="text-[#15803D] font-semibold">(-) × (-) = (+)</span>
            <span className="text-[#DC2626] font-semibold">(+) × (-) = (-)</span>
            <span className="text-[#DC2626] font-semibold">(-) × (+) = (-)</span>
          </div>
        </section>

        <section className="bg-white border border-[#DCE2D7] rounded-2xl p-6 space-y-3">
          <p className="text-xs font-semibold text-[#4A584D]">04. Konteks Kehidupan Sehari-hari</p>
          <h2 className="text-xl font-bold text-[#1A241C]">Suhu, Kedalaman, dan Uang Warung</h2>
          <p className="text-sm text-[#374339] leading-relaxed">
            Di dunia nyata, bilangan negatif menyatakan suhu di bawah 0°C, posisi di bawah permukaan tanah/sumur, langkah mundur, atau kekurangan uang (kasbon). Bilangan positif menyatakan kenaikan, langkah maju, dan sisa kembalian.
          </p>
        </section>
      </div>

      {/* Interactive Quick Check */}
      <div className="bg-white border border-[#DCE2D7] rounded-2xl p-6 space-y-5">
        <div>
          <h2 className="text-xl font-bold text-[#1A241C]">Coba Kilat Pemahamanmu</h2>
          <p className="text-sm text-[#4A584D] mt-1">
            Klik salah satu jawaban di bawah untuk memeriksa pemahamanmu secara langsung.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {QUICK_CHECKS.map((item) => {
            const chosen = answers[item.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === item.answer;

            return (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#FAFBF8] border border-[#EAEDE6] flex flex-col justify-between gap-4"
              >
                <p className="text-sm font-semibold text-[#1A241C] leading-snug">
                  {item.question}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.options.map((opt) => {
                    const active = chosen === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelect(item.id, opt, item.answer)}
                        className={`px-3.5 py-2 rounded-lg font-mono text-sm font-bold tabular-nums border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? opt === item.answer
                              ? 'bg-[#15803D] text-white border-[#15803D]'
                              : 'bg-[#DC2626] text-white border-[#DC2626]'
                            : 'bg-white text-[#1A241C] border-[#DCE2D7] hover:border-[#15803D]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`flex items-start gap-2 text-xs leading-relaxed ${
                      isCorrect ? 'text-[#15803D]' : 'text-[#DC2626]'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{item.hint}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
