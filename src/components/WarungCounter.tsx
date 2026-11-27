import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eye, Minus, Plus, ShoppingBasket, XCircle, ArrowRight } from 'lucide-react';
import {
  GameLevel,
  ShoppingOrderItem,
  WARUNG_CATALOG,
  generateWarungCheckoutProblem,
} from '../data/gameData';
import { soundFX } from '../utils/sound';

interface WarungCounterProps {
  level: GameLevel;
  shoppingList: ShoppingOrderItem[];
  initialScore: number;
  heartsLeft: number;
  onCompleteLevel: (finalScore: number, checkoutCorrect: boolean, basketPerfect: boolean) => void;
}

export const WarungCounter: React.FC<WarungCounterProps> = ({
  level,
  shoppingList,
  initialScore,
  heartsLeft,
  onCompleteLevel,
}) => {
  const [step, setStep] = useState<'basket' | 'checkout'>('basket');
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [score, setScore] = useState<number>(initialScore);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [basketError, setBasketError] = useState<string | null>(null);
  const [basketPerfect, setBasketPerfect] = useState<boolean>(true);

  const [selectedCheckout, setSelectedCheckout] = useState<number | null>(null);
  const [checkoutFeedback, setCheckoutFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [checkoutFirstTry, setCheckoutFirstTry] = useState<boolean>(true);

  const totalOrderPrice = useMemo(() => {
    return shoppingList.reduce((acc, ord) => {
      const item = WARUNG_CATALOG.find((i) => i.id === ord.itemId);
      return acc + (item ? item.price * ord.qty : 0);
    }, 0);
  }, [shoppingList]);

  const checkoutProblem = useMemo(
    () => generateWarungCheckoutProblem(level.id, totalOrderPrice),
    [level.id, totalOrderPrice]
  );

  const updateItemQty = (itemId: string, delta: number) => {
    soundFX.playStep(delta > 0);
    setBasketError(null);
    setBasket((prev) => {
      const nextQty = Math.max(0, (prev[itemId] || 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleRevealHint = () => {
    if (!showHint) {
      setScore((s) => Math.max(0, s - 25));
      setShowHint(true);
      soundFX.playStep(true);
    }
  };

  const handleVerifyBasket = () => {
    const expectedMap: Record<string, number> = {};
    shoppingList.forEach((o) => {
      expectedMap[o.itemId] = o.qty;
    });

    const keysBasket = Object.keys(basket).filter((k) => basket[k] > 0);
    const keysExpected = Object.keys(expectedMap);

    const exactMatch =
      keysBasket.length === keysExpected.length &&
      keysExpected.every((k) => basket[k] === expectedMap[k]);

    if (exactMatch) {
      soundFX.playCorrect();
      setScore((s) => s + 120);
      setStep('checkout');
    } else {
      soundFX.playWrong();
      setBasketPerfect(false);
      setBasketError(
        'Barang di keranjang belum sesuai pesanan Emak. Cek kembali jenis barang dan jumlahnya (bisa intip catatan jika lupa).'
      );
    }
  };

  const handleCheckoutOption = (opt: number) => {
    if (checkoutFeedback === 'correct') return;
    setSelectedCheckout(opt);
    if (opt === checkoutProblem.answer) {
      soundFX.playVictory();
      setCheckoutFeedback('correct');
      setScore((s) => s + (checkoutFirstTry ? 150 : 80));
    } else {
      soundFX.playWrong();
      setCheckoutFirstTry(false);
      setCheckoutFeedback('wrong');
    }
  };

  return (
    <div className="space-y-6">
      {/* Warung Header Split */}
      <div className="bg-white border border-[#DCE2D7] rounded-2xl overflow-hidden grid lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative min-h-[200px]">
          <img
            src="/src/assets/images/warung_bu_rt_1795765985034.jpg"
            alt="Warung Bu RT"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A241C]/80 via-[#1A241C]/20 to-transparent flex items-end p-5">
            <div className="text-white">
              <p className="text-xs font-medium text-[#D1FAE5]">Sampai di Titik +10</p>
              <h2 className="text-2xl font-bold">Warung Bu RT</h2>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#15803D]">
              {step === 'basket' ? 'Tahap 1 di Warung · Ingat Pesanan' : 'Tahap 2 di Warung · Hitung Transaksi'}
            </p>
            <h3 className="text-2xl font-bold text-[#1A241C]">
              {step === 'basket'
                ? 'Ambil Belanjaan Pesanan Emak'
                : 'Selesaikan Hitungan Bilangan Bulat Bu RT'}
            </h3>
            <p className="text-sm text-[#4A584D] leading-relaxed">
              {step === 'basket'
                ? 'Pilih barang beserta jumlah yang tepat dari rak Warung Bu RT sesuai pesan Emak sebelum berangkat tadi.'
                : 'Hitung hasil transaksi berikut menggunakan konsep bilangan bulat positif dan negatif.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EAEDE6]">
            <div className="text-sm text-[#4A584D] tabular-nums">
              Skor sementara: <span className="font-mono font-bold text-[#15803D]">{score}</span> · Nyawa tersisa:{' '}
              <span className="font-mono font-bold text-[#1A241C]">{heartsLeft}/3</span>
            </div>

            {step === 'basket' && (
              <button
                type="button"
                onClick={handleRevealHint}
                disabled={showHint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#DCE2D7] rounded-xl text-[#1A241C] hover:bg-[#F6F7F2] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Eye className="w-3.5 h-3.5 text-[#D97706]" />
                {showHint ? 'Catatan Dibuka' : 'Intip Catatan Emak (-25)'}
              </button>
            )}
          </div>
        </div>
      </div>

      {showHint && step === 'basket' && (
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#92400E]">
            <ShoppingBasket className="w-4 h-4" />
            Catatan Pesanan Emak:
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#78350F]">
            {shoppingList.map((ord, idx) => {
              const item = WARUNG_CATALOG.find((i) => i.id === ord.itemId);
              if (!item) return null;
              return (
                <span key={ord.itemId} className="font-semibold">
                  {idx > 0 && <span className="mr-4 text-[#D97706]">·</span>}
                  {ord.qty} {item.unit} {item.name}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {step === 'basket' ? (
        <div className="space-y-5">
          {/* Shelf Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {WARUNG_CATALOG.map((item) => {
              const qty = basket[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-colors ${
                    qty > 0 ? 'border-[#15803D] bg-[#F0FDF4]/40' : 'border-[#DCE2D7]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0"
                      style={{ backgroundColor: item.color, color: item.accent }}
                    >
                      {item.shortCode}
                    </div>
                    <span className="text-xs font-medium text-[#5B6B5E]">{item.category}</span>
                  </div>

                  <div>
                    <h4 className="font-bold text-[#1A241C] text-base">{item.name}</h4>
                    <p className="text-xs text-[#4A584D] font-mono tabular-nums mt-0.5">
                      Rp {item.price.toLocaleString('id-ID')} / {item.unit}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#EAEDE6]">
                    <button
                      type="button"
                      onClick={() => updateItemQty(item.id, -1)}
                      disabled={qty === 0}
                      aria-label={`Kurangi ${item.name}`}
                      className="w-9 h-9 rounded-lg border border-[#DCE2D7] flex items-center justify-center text-[#1A241C] hover:bg-[#F6F7F2] disabled:opacity-35 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono font-bold text-base tabular-nums text-[#1A241C]">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateItemQty(item.id, 1)}
                      aria-label={`Tambah ${item.name}`}
                      className="w-9 h-9 rounded-lg bg-[#15803D] text-white flex items-center justify-center hover:bg-[#166534] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {basketError && (
            <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm flex items-center gap-2.5">
              <XCircle className="w-5 h-5 shrink-0" />
              <span>{basketError}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleVerifyBasket}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#15803D] text-white font-semibold rounded-xl hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Serahkan Keranjang ke Bu RT
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#DCE2D7] rounded-2xl p-6 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#15803D]">Tantangan Kasir Warung</p>
            <h4 className="text-xl font-bold text-[#1A241C] mt-1">{checkoutProblem.prompt}</h4>
            <p className="text-sm text-[#4A584D] mt-1.5 font-mono">{checkoutProblem.contextDetail}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {checkoutProblem.options.map((opt) => {
              const isSelected = selectedCheckout === opt;
              const isAnswer = opt === checkoutProblem.answer;
              let style =
                'bg-[#FAFBF8] text-[#1A241C] border-[#DCE2D7] hover:border-[#15803D] hover:bg-[#F0FDF4]';
              if (checkoutFeedback === 'correct' && isAnswer) {
                style = 'bg-[#15803D] text-white border-[#15803D]';
              } else if (checkoutFeedback === 'wrong' && isSelected) {
                style = 'bg-[#DC2626] text-white border-[#DC2626]';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={checkoutFeedback === 'correct'}
                  onClick={() => handleCheckoutOption(opt)}
                  className={`py-4 px-4 rounded-xl border font-mono text-xl font-bold tabular-nums transition-colors cursor-pointer ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {checkoutFeedback !== 'idle' && (
            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                checkoutFeedback === 'correct'
                  ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
                  : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
              }`}
            >
              <div className="flex items-start gap-2.5 text-sm">
                {checkoutFeedback === 'correct' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#15803D]" />
                ) : (
                  <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]" />
                )}
                <div>
                  <p className="font-bold">
                    {checkoutFeedback === 'correct'
                      ? 'Mantap! Transaksi beres.'
                      : 'Belum tepat, coba periksa tanda positif atau negatifnya lagi!'}
                  </p>
                  {checkoutFeedback === 'correct' && <p className="mt-0.5">{checkoutProblem.explanation}</p>}
                </div>
              </div>

              {checkoutFeedback === 'correct' && (
                <button
                  type="button"
                  onClick={() => onCompleteLevel(score, checkoutFirstTry, basketPerfect)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15803D] text-white text-sm font-semibold rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Pulang ke Rumah Emak
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
