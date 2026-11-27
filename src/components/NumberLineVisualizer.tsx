import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { formatSigned } from '../data/gameData';
import { soundFX } from '../utils/sound';

interface NumberLineVisualizerProps {
  min?: number;
  max?: number;
  start?: number;
  delta?: number;
  interactive?: boolean;
  compact?: boolean;
  caption?: string;
}

export const NumberLineVisualizer: React.FC<NumberLineVisualizerProps> = ({
  min = -10,
  max = 10,
  start: initialStart = -2,
  delta: initialDelta = 5,
  interactive = false,
  compact = false,
  caption,
}) => {
  const [start, setStart] = useState(initialStart);
  const [delta, setDelta] = useState(initialDelta);
  const [operation, setOperation] = useState<'+' | '-'>('+');
  const [secondNum, setSecondNum] = useState(5);

  const activeStart = interactive ? start : initialStart;
  const activeDelta = interactive ? (operation === '+' ? secondNum : -secondNum) : initialDelta;
  const activeEnd = activeStart + activeDelta;

  const ticks = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const span = max - min;

  const getPct = (val: number) => {
    const clamped = Math.max(min, Math.min(max, val));
    return ((clamped - min) / span) * 100;
  };

  const startPct = getPct(activeStart);
  const endPct = getPct(activeEnd);
  const midPct = (startPct + endPct) / 2;
  const arcHeight = Math.min(48, Math.max(22, Math.abs(activeDelta) * 5.5));
  const isForward = activeDelta >= 0;

  const handleReset = () => {
    setStart(-2);
    setOperation('+');
    setSecondNum(5);
    soundFX.playStep(true);
  };

  return (
    <div className={compact ? 'space-y-3' : 'bg-white border border-[#DCE2D7] rounded-2xl p-6 space-y-6'}>
      {interactive && (
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-[#EAEDE6]">
          <div>
            <h2 className="text-xl font-bold text-[#1A241C]">Lab Garis Bilangan Interaktif</h2>
            <p className="text-sm text-[#4A584D] mt-1">
              Geser titik awal atau ubah operasi untuk melihat arah langkah bilangan bulat di jalan kampung.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-[#F6F7F2] border border-[#DCE2D7] rounded-xl px-3 py-2">
              <span className="text-xs font-medium text-[#4A584D]">Titik Awal</span>
              <input
                type="range"
                min={-8}
                max={8}
                value={start}
                onChange={(e) => {
                  setStart(Number(e.target.value));
                  soundFX.playStep(true);
                }}
                aria-label="Titik awal garis bilangan"
                className="w-24 accent-[#15803D] cursor-pointer"
              />
              <span className="font-mono font-bold text-sm tabular-nums w-8 text-right text-[#1A241C]">
                {start}
              </span>
            </div>

            <div className="flex items-center p-1 bg-[#F6F7F2] border border-[#DCE2D7] rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setOperation('+');
                  soundFX.playStep(true);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  operation === '+'
                    ? 'bg-[#15803D] text-white'
                    : 'text-[#4A584D] hover:text-[#1A241C]'
                }`}
              >
                + Tambah (Maju)
              </button>
              <button
                type="button"
                onClick={() => {
                  setOperation('-');
                  soundFX.playStep(false);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  operation === '-'
                    ? 'bg-[#DC2626] text-white'
                    : 'text-[#4A584D] hover:text-[#1A241C]'
                }`}
              >
                - Kurang (Mundur)
              </button>
            </div>

            <div className="flex items-center gap-2 bg-[#F6F7F2] border border-[#DCE2D7] rounded-xl px-3 py-2">
              <span className="text-xs font-medium text-[#4A584D]">Besar Langkah</span>
              <input
                type="range"
                min={-7}
                max={7}
                value={secondNum}
                onChange={(e) => {
                  setSecondNum(Number(e.target.value));
                  soundFX.playStep(Number(e.target.value) >= 0);
                }}
                aria-label="Besar langkah"
                className="w-24 accent-[#D97706] cursor-pointer"
              />
              <span className="font-mono font-bold text-sm tabular-nums w-8 text-right text-[#1A241C]">
                {secondNum}
              </span>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#4A584D] hover:text-[#1A241C] border border-[#DCE2D7] rounded-xl hover:bg-[#F6F7F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      )}

      {/* Equation Summary Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-[#1A241C]">
            {activeStart}{' '}
            {interactive ? (
              <>
                {operation} {secondNum < 0 ? `(${secondNum})` : secondNum}
              </>
            ) : (
              <>
                {activeDelta >= 0 ? `+ ${activeDelta}` : `- ${Math.abs(activeDelta)}`}
              </>
            )}{' '}
            ={' '}
            <span className={activeEnd >= 0 ? 'text-[#15803D]' : 'text-[#DC2626]'}>
              {activeEnd}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-[#4A584D]">
          {isForward ? (
            <span className="inline-flex items-center gap-1 text-[#15803D] font-semibold">
              <ArrowRight className="w-3.5 h-3.5" />
              Bergerak ke kanan ({formatSigned(activeDelta)})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[#DC2626] font-semibold">
              <ArrowLeft className="w-3.5 h-3.5" />
              Bergerak ke kiri ({activeDelta})
            </span>
          )}
        </div>
      </div>

      {/* SVG + Ticks Number Line */}
      <div className="relative pt-14 pb-6 px-4 bg-[#FAFBF8] border border-[#EAEDE6] rounded-xl overflow-x-auto">
        <div className="min-w-[560px] relative">
          {/* Arc SVG */}
          <svg
            viewBox="0 0 1000 70"
            preserveAspectRatio="none"
            className="w-full h-16 overflow-visible pointer-events-none"
          >
            <defs>
              <marker
                id={`arrow-${isForward ? 'pos' : 'neg'}`}
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="4"
                orient="auto"
              >
                <path
                  d="M0,0 L8,4 L0,8 Z"
                  fill={isForward ? '#15803D' : '#DC2626'}
                />
              </marker>
            </defs>

            {activeDelta !== 0 && activeEnd >= min && activeEnd <= max && (
              <>
                <path
                  d={`M ${startPct * 10} 62 Q ${midPct * 10} ${62 - arcHeight * 1.4} ${endPct * 10} 62`}
                  fill="none"
                  stroke={isForward ? '#15803D' : '#DC2626'}
                  strokeWidth="3.5"
                  strokeDasharray="7 5"
                  markerEnd={`url(#arrow-${isForward ? 'pos' : 'neg'})`}
                />
                <text
                  x={midPct * 10}
                  y={Math.max(14, 54 - arcHeight * 0.9)}
                  textAnchor="middle"
                  className="font-mono font-bold text-[20px]"
                  fill={isForward ? '#15803D' : '#DC2626'}
                >
                  {formatSigned(activeDelta)}
                </text>
              </>
            )}
          </svg>

          {/* Horizontal Axis Line */}
          <div className="relative h-1.5 bg-[#CBD5C9] rounded-full">
            {/* Highlight Segment */}
            {activeEnd >= min && activeEnd <= max && (
              <div
                className={`absolute top-0 h-1.5 rounded-full transition-all duration-200 ${
                  isForward ? 'bg-[#15803D]' : 'bg-[#DC2626]'
                }`}
                style={{
                  left: `${Math.min(startPct, endPct)}%`,
                  width: `${Math.abs(endPct - startPct)}%`,
                }}
              />
            )}
          </div>

          {/* Tick Marks */}
          <div className="relative flex justify-between items-start mt-1">
            {ticks.map((val) => {
              const isStart = val === activeStart;
              const isEnd = val === activeEnd;
              const isZero = val === 0;

              return (
                <button
                  key={val}
                  type="button"
                  disabled={!interactive}
                  onClick={() => {
                    if (interactive) {
                      setStart(val);
                      soundFX.playStep(val >= 0);
                    }
                  }}
                  className={`flex flex-col items-center group ${
                    interactive ? 'cursor-pointer' : 'cursor-default'
                  }`}
                  style={{ width: `${100 / ticks.length}%` }}
                >
                  <div
                    className={`w-0.5 transition-all ${
                      isZero
                        ? 'h-4 bg-[#1A241C]'
                        : isStart || isEnd
                        ? 'h-3.5 bg-[#1A241C]'
                        : 'h-2.5 bg-[#94A396]'
                    }`}
                  />
                  <span
                    className={`mt-1.5 font-mono text-xs tabular-nums transition-all px-1.5 py-0.5 rounded-md ${
                      isEnd
                        ? isForward
                          ? 'bg-[#15803D] text-white font-bold'
                          : 'bg-[#DC2626] text-white font-bold'
                        : isStart
                        ? 'bg-[#D97706] text-white font-bold'
                        : isZero
                        ? 'font-bold text-[#1A241C] underline underline-offset-4'
                        : val < 0
                        ? 'text-[#B91C1C] font-medium'
                        : 'text-[#374339] font-medium'
                    }`}
                  >
                    {val}
                  </span>
                  {isZero && !isStart && !isEnd && (
                    <span className="text-[10px] text-[#5B6B5E] mt-0.5 font-medium whitespace-nowrap">
                      Rumah
                    </span>
                  )}
                  {isStart && (
                    <span className="text-[10px] text-[#B45309] mt-0.5 font-semibold whitespace-nowrap">
                      Mulai
                    </span>
                  )}
                  {isEnd && !isStart && (
                    <span
                      className={`text-[10px] mt-0.5 font-semibold whitespace-nowrap ${
                        isForward ? 'text-[#15803D]' : 'text-[#DC2626]'
                      }`}
                    >
                      Hasil
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {caption && (
        <p className="text-sm text-[#4A584D] leading-relaxed">{caption}</p>
      )}

      {interactive && (
        <div className="grid sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#F6F7F2] border border-[#EAEDE6]">
            <p className="text-xs font-semibold text-[#15803D]">Aturan Penjumlahan (+)</p>
            <p className="text-sm text-[#374339] mt-1">
              Menambah bilangan positif bergerak ke <strong>kanan</strong>. Menambah bilangan negatif bergerak ke <strong>kiri</strong>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F6F7F2] border border-[#EAEDE6]">
            <p className="text-xs font-semibold text-[#DC2626]">Aturan Pengurangan (-)</p>
            <p className="text-sm text-[#374339] mt-1">
              Mengurangi bilangan positif bergerak ke <strong>kiri</strong>. Mengurangi negatif <span className="font-mono">a - (-b)</span> berubah jadi <span className="font-mono">a + b</span> (ke kanan).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F6F7F2] border border-[#EAEDE6]">
            <p className="text-xs font-semibold text-[#B45309]">Tips Jalan Kampung</p>
            <p className="text-sm text-[#374339] mt-1">
              Titik <span className="font-mono font-bold">0</span> adalah Rumah Emak. Klik angka mana saja pada garis di atas untuk memindahkan titik awal!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
