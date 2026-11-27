import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Eye,
  Heart,
  ShoppingBasket,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import {
  GameLevel,
  IntegerQuestion,
  ShoppingOrderItem,
  WARUNG_CATALOG,
  formatSigned,
  generateFriendChallenge,
  generateQuestionForLevel,
} from '../data/gameData';
import { soundFX } from '../utils/sound';
import { NumberLineVisualizer } from './NumberLineVisualizer';

interface KampungStageProps {
  level: GameLevel;
  shoppingList: ShoppingOrderItem[];
  onArrivedAtWarung: (stats: {
    score: number;
    heartsLeft: number;
    correctCount: number;
    totalAnswered: number;
    peeksUsed: number;
  }) => void;
  onGameOver: (reason: string, score: number) => void;
  onExitToMenu: () => void;
}

const MIN_POS = -8;
const MAX_POS = 10;

export const KampungStage: React.FC<KampungStageProps> = ({
  level,
  shoppingList,
  onArrivedAtWarung,
  onGameOver,
  onExitToMenu,
}) => {
  const [playerPos, setPlayerPos] = useState<number>(level.startPos);
  const [facingRight, setFacingRight] = useState<boolean>(true);
  const [isJumping, setIsJumping] = useState<boolean>(false);
  const [hearts, setHearts] = useState<number>(3);
  const [score, setScore] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [totalAnswered, setTotalAnswered] = useState<number>(0);
  const [peeksUsed, setPeeksUsed] = useState<number>(0);
  const [showListPeek, setShowListPeek] = useState<boolean>(false);

  // Checkpoints & active question
  const [clearedCheckpoints, setClearedCheckpoints] = useState<number[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<IntegerQuestion | null>(null);
  const [questionSource, setQuestionSource] = useState<'checkpoint' | 'friend'>('checkpoint');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedbackState, setFeedbackState] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Obstacles
  const [dogPos, setDogPos] = useState<number>(4);
  const dogDirRef = useRef<1 | -1>(1);
  const [friendPos] = useState<number>(level.id >= 4 ? 6 : 4);
  const [friendCleared, setFriendCleared] = useState<boolean>(!level.hasFriendObstacle);
  const [statusBanner, setStatusBanner] = useState<string>(
    `Berjalanlah menuju patok ${formatSigned(level.checkpoints[0])} terlebih dahulu!`
  );
  const [hurtFlash, setHurtFlash] = useState<boolean>(false);

  const nextCheckpointIndex = clearedCheckpoints.length;
  const allCheckpointsCleared = nextCheckpointIndex >= level.checkpoints.length;
  const currentTargetPos = allCheckpointsCleared
    ? level.warungPos
    : level.checkpoints[nextCheckpointIndex];

  // Dog patrol loop
  useEffect(() => {
    if (!level.hasDogObstacle) return;
    const interval = window.setInterval(() => {
      if (activeQuestion) return; // Pause obstacles during math question
      setDogPos((prev) => {
        if (prev >= 7) dogDirRef.current = -1;
        else if (prev <= 1) dogDirRef.current = 1;
        return prev + dogDirRef.current;
      });
    }, 850);
    return () => window.clearInterval(interval);
  }, [level.hasDogObstacle, activeQuestion]);

  // Check collision with Dog
  useEffect(() => {
    if (!level.hasDogObstacle || activeQuestion || isJumping) return;
    if (playerPos === dogPos && playerPos !== level.startPos) {
      soundFX.playDogBark();
      setHurtFlash(true);
      window.setTimeout(() => setHurtFlash(false), 450);
      const pushedPos = Math.max(MIN_POS, playerPos - 2);
      setPlayerPos(pushedPos);
      setStatusBanner(
        `Guk guk! Anjing Pak Somad menggonggong, kamu terpental mundur -2 langkah ke titik ${pushedPos}! Lompat dengan Spasi/↑.`
      );
    }
  }, [dogPos, playerPos, level.hasDogObstacle, level.startPos, activeQuestion, isJumping]);

  // Check arrival at Checkpoint, Friend, or Warung
  useEffect(() => {
    if (activeQuestion) return;

    // Friend encounter
    if (level.hasFriendObstacle && !friendCleared && playerPos === friendPos && !isJumping) {
      soundFX.playFriendEncounter();
      setQuestionSource('friend');
      setActiveQuestion(generateFriendChallenge(level.id));
      setSelectedAnswer(null);
      setFeedbackState('idle');
      setStatusBanner('Ketemu Udin di pinggir jalan! Jawab tantangan kilatnya agar bisa lewat.');
      return;
    }

    // Checkpoint encounter
    if (!allCheckpointsCleared && playerPos === currentTargetPos) {
      const q = generateQuestionForLevel(level.id, nextCheckpointIndex);
      setQuestionSource('checkpoint');
      setActiveQuestion(q);
      setSelectedAnswer(null);
      setFeedbackState('idle');
      setStatusBanner(`Pos Tantangan di titik ${formatSigned(currentTargetPos)}! Selesaikan soal bilangan bulat.`);
      return;
    }

    // Arrived at Warung!
    if (allCheckpointsCleared && playerPos === level.warungPos) {
      soundFX.playCoin();
      onArrivedAtWarung({
        score,
        heartsLeft: hearts,
        correctCount,
        totalAnswered,
        peeksUsed,
      });
    }
  }, [
    playerPos,
    allCheckpointsCleared,
    currentTargetPos,
    activeQuestion,
    level.hasFriendObstacle,
    level.id,
    level.warungPos,
    friendCleared,
    friendPos,
    isJumping,
    nextCheckpointIndex,
    onArrivedAtWarung,
    score,
    hearts,
    correctCount,
    totalAnswered,
    peeksUsed,
  ]);

  const moveStep = useCallback(
    (delta: -1 | 1) => {
      if (activeQuestion) return;
      setFacingRight(delta > 0);
      setPlayerPos((prev) => {
        const next = Math.max(MIN_POS, Math.min(MAX_POS, prev + delta));
        if (next !== prev) {
          soundFX.playStep(delta > 0);
        }
        return next;
      });
    },
    [activeQuestion]
  );

  const triggerJump = useCallback(() => {
    if (activeQuestion || isJumping) return;
    soundFX.playJump();
    setIsJumping(true);
    window.setTimeout(() => {
      setIsJumping(false);
    }, 520);
  }, [activeQuestion, isJumping]);

  // Keyboard bindings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeQuestion) return;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveStep(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveStep(-1);
      } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        triggerJump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeQuestion, moveStep, triggerJump]);

  const handleAnswerSelect = (opt: number) => {
    if (!activeQuestion || feedbackState === 'correct') return;
    setSelectedAnswer(opt);
    setTotalAnswered((c) => c + 1);

    if (opt === activeQuestion.answer) {
      soundFX.playCorrect();
      setFeedbackState('correct');
      setCorrectCount((c) => c + 1);
      setScore((s) => s + (questionSource === 'friend' ? 60 : 100));
    } else {
      soundFX.playWrong();
      setFeedbackState('wrong');
      const nextHearts = hearts - 1;
      setHearts(nextHearts);
      if (nextHearts <= 0) {
        window.setTimeout(() => {
          onGameOver('Nyawamu habis karena salah menjawab di jalan kampung.', score);
        }, 900);
      }
    }
  };

  const handleContinueAfterCorrect = () => {
    if (!activeQuestion) return;
    if (questionSource === 'friend') {
      setFriendCleared(true);
      setStatusBanner(
        `Berhasil! Udin minggir. Lanjut ke ${
          allCheckpointsCleared ? 'Warung Bu RT (+10)' : `patok ${formatSigned(currentTargetPos)}`
        }!`
      );
    } else {
      const updatedCleared = [...clearedCheckpoints, currentTargetPos];
      setClearedCheckpoints(updatedCleared);
      const nextIdx = updatedCleared.length;
      if (nextIdx >= level.checkpoints.length) {
        setStatusBanner('Semua pos selesai! Sekarang berjalanlah ke Warung Bu RT di titik +10!');
      } else {
        setStatusBanner(
          `Bagus! Sekarang berjalanlah menuju patok ${formatSigned(level.checkpoints[nextIdx])}.`
        );
      }
    }
    setActiveQuestion(null);
    setSelectedAnswer(null);
    setFeedbackState('idle');
  };

  const handleTogglePeek = () => {
    if (!showListPeek) {
      setPeeksUsed((p) => p + 1);
      setScore((s) => Math.max(0, s - 15));
      soundFX.playStep(true);
    }
    setShowListPeek((prev) => !prev);
  };

  const ticks = Array.from({ length: MAX_POS - MIN_POS + 1 }, (_, i) => MIN_POS + i);
  const toPercent = (pos: number) => ((pos - MIN_POS) / (MAX_POS - MIN_POS)) * 100;

  return (
    <div className="space-y-5">
      {/* Compact Game HUD */}
      <div className="bg-white border border-[#DCE2D7] rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onExitToMenu}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A584D] hover:text-[#1A241C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Keluar Misi
          </button>
          <span className="text-[#DCE2D7]" aria-hidden="true">|</span>
          <div className="text-sm font-semibold text-[#1A241C]">
            {level.name} <span className="text-[#5B6B5E] font-normal">· {level.topicTitle}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {/* Hearts */}
          <div className="flex items-center gap-1.5" aria-label={`Nyawa tersisa ${hearts} dari 3`}>
            {[1, 2, 3].map((h) => (
              <Heart
                key={h}
                className={`w-4 h-4 transition-colors ${
                  h <= hearts ? 'fill-[#DC2626] text-[#DC2626]' : 'text-[#CBD5C9]'
                }`}
              />
            ))}
            <span className="text-xs font-medium text-[#4A584D] ml-1 tabular-nums">{hearts}/3</span>
          </div>

          {/* Score */}
          <div className="text-sm font-semibold text-[#1A241C] tabular-nums">
            Skor: <span className="font-mono text-[#15803D]">{score}</span>
          </div>

          {/* Progress */}
          <div className="text-xs font-medium text-[#4A584D] tabular-nums">
            Pos: {clearedCheckpoints.length}/{level.checkpoints.length}
          </div>

          {/* Peek Shopping List */}
          <button
            type="button"
            onClick={handleTogglePeek}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[#DCE2D7] rounded-lg hover:bg-[#F6F7F2] text-[#1A241C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Eye className="w-3.5 h-3.5 text-[#D97706]" />
            {showListPeek ? 'Tutup Catatan' : 'Intip Pesanan (-15)'}
          </button>
        </div>
      </div>

      {/* Optional Peek Drawer */}
      {showListPeek && (
        <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#92400E]">
            <ShoppingBasket className="w-4 h-4" />
            Daftar Belanjaan Emak:
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#78350F]">
            {shoppingList.map((order, idx) => {
              const item = WARUNG_CATALOG.find((i) => i.id === order.itemId);
              if (!item) return null;
              return (
                <span key={order.itemId} className="font-medium">
                  {idx > 0 && <span className="mr-4 text-[#D97706]">·</span>}
                  {order.qty} {item.unit} {item.name}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Main 2D Kampung Road Stage */}
      <div
        className={`relative rounded-2xl border overflow-hidden transition-colors ${
          hurtFlash ? 'border-[#DC2626] ring-2 ring-[#DC2626]/30' : 'border-[#DCE2D7]'
        }`}
      >
        {/* Visual Backdrop + Road */}
        <div className="relative h-72 sm:h-80 w-full bg-[#DCEAD5] overflow-hidden select-none">
          <img
            src="/src/assets/images/kampung_backdrop_1795765985855.jpg"
            alt="Suasana Jalan Kampung"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A241C]/70 via-transparent to-[#1A241C]/30 pointer-events-none" />

          {/* Top-Left Target Callout on Stage */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-4 pointer-events-none">
            <div className="bg-white/95 backdrop-blur-sm border border-[#DCE2D7] rounded-xl px-3.5 py-2 shadow-sm">
              <p className="text-[11px] font-semibold text-[#4A584D]">Posisi Saat Ini</p>
              <p
                className={`font-mono text-lg font-bold tabular-nums ${
                  playerPos < 0 ? 'text-[#DC2626]' : playerPos > 0 ? 'text-[#15803D]' : 'text-[#1A241C]'
                }`}
              >
                Titik {formatSigned(playerPos)}
              </p>
            </div>

            <div className="bg-white/95 backdrop-blur-sm border border-[#DCE2D7] rounded-xl px-3.5 py-2 shadow-sm text-right">
              <p className="text-[11px] font-semibold text-[#4A584D]">
                {allCheckpointsCleared ? 'Tujuan Akhir' : `Target Pos ${nextCheckpointIndex + 1}`}
              </p>
              <p className="font-mono text-lg font-bold tabular-nums text-[#B45309]">
                {allCheckpointsCleared ? 'Warung (+10)' : `Titik ${formatSigned(currentTargetPos)}`}
              </p>
            </div>
          </div>

          {/* Road Landmarks: Rumah (0), Checkpoints, Warung (+10) */}
          <div className="absolute bottom-14 left-6 right-6 h-28 pointer-events-none">
            {/* Rumah Emak Marker at 0 */}
            <div
              className="absolute bottom-0 -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${toPercent(0)}%` }}
            >
              <div className="px-2 py-0.5 bg-white/95 border border-[#DCE2D7] rounded-md text-[10px] font-bold text-[#1A241C] whitespace-nowrap mb-1">
                Rumah (0)
              </div>
              <div className="w-3 h-3 rounded-full bg-[#1A241C] border-2 border-white" />
            </div>

            {/* Checkpoint Flags */}
            {level.checkpoints.map((cp, idx) => {
              const isCleared = clearedCheckpoints.includes(cp);
              const isCurrent = !allCheckpointsCleared && idx === nextCheckpointIndex;
              return (
                <div
                  key={cp}
                  className="absolute bottom-0 -translate-x-1/2 flex flex-col items-center transition-opacity"
                  style={{ left: `${toPercent(cp)}%` }}
                >
                  <div
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap mb-1 border ${
                      isCleared
                        ? 'bg-[#15803D] text-white border-[#15803D]'
                        : isCurrent
                        ? 'bg-[#D97706] text-white border-[#B45309] animate-bob'
                        : 'bg-white/90 text-[#4A584D] border-[#DCE2D7]'
                    }`}
                  >
                    {isCleared ? `Pos ${idx + 1} ✓` : `Pos ${idx + 1} (${formatSigned(cp)})`}
                  </div>
                  <div
                    className={`w-1 h-7 rounded-full ${
                      isCleared ? 'bg-[#15803D]' : isCurrent ? 'bg-[#D97706]' : 'bg-[#94A396]'
                    }`}
                  />
                </div>
              );
            })}

            {/* Warung Bu RT Marker at +10 */}
            <div
              className="absolute bottom-0 -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${toPercent(level.warungPos)}%` }}
            >
              <div
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap mb-1 border ${
                  allCheckpointsCleared
                    ? 'bg-[#15803D] text-white border-[#14532D] animate-bob'
                    : 'bg-white/95 text-[#1A241C] border-[#DCE2D7]'
                }`}
              >
                Warung (+10)
              </div>
              <div className="w-3.5 h-3.5 rounded-full bg-[#15803D] border-2 border-white" />
            </div>

            {/* Dog Obstacle */}
            {level.hasDogObstacle && (
              <div
                className="absolute bottom-1 -translate-x-1/2 transition-all duration-300 ease-out flex flex-col items-center"
                style={{ left: `${toPercent(dogPos)}%` }}
              >
                <span className="px-1.5 py-0.5 bg-[#DC2626] text-white text-[9px] font-bold rounded mb-0.5 whitespace-nowrap">
                  Anjing (-2)
                </span>
                <svg width="38" height="28" viewBox="0 0 38 28" aria-label="Anjing kampung">
                  <rect x="7" y="10" width="22" height="12" rx="5" fill="#92400E" />
                  <circle cx="29" cy="11" r="6" fill="#B45309" />
                  <ellipse cx="26" cy="9" rx="2" ry="4" fill="#451A03" />
                  <circle cx="31" cy="10" r="1.2" fill="#FFFFFF" />
                  <rect x="9" y="21" width="3" height="6" rx="1" fill="#78350F" />
                  <rect x="24" y="21" width="3" height="6" rx="1" fill="#78350F" />
                  <path d="M7 12 Q2 7 5 5" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </div>
            )}

            {/* Friend Obstacle */}
            {level.hasFriendObstacle && !friendCleared && (
              <div
                className="absolute bottom-1 -translate-x-1/2 flex flex-col items-center"
                style={{ left: `${toPercent(friendPos)}%` }}
              >
                <span className="px-1.5 py-0.5 bg-[#2563EB] text-white text-[9px] font-bold rounded mb-0.5 whitespace-nowrap">
                  Udin (Soal)
                </span>
                <svg width="30" height="36" viewBox="0 0 30 36" aria-label="Udin teman kampung">
                  <circle cx="15" cy="9" r="7" fill="#FDBA74" />
                  <path d="M8 8 Q15 1 22 8" fill="#1E293B" />
                  <rect x="8" y="16" width="14" height="12" rx="4" fill="#2563EB" />
                  <rect x="10" y="28" width="4" height="7" rx="1" fill="#1E293B" />
                  <rect x="16" y="28" width="4" height="7" rx="1" fill="#1E293B" />
                </svg>
              </div>
            )}

            {/* Player Character Sprite */}
            <div
              className="absolute bottom-0 -translate-x-1/2 transition-all duration-150 ease-out"
              style={{
                left: `${toPercent(playerPos)}%`,
                transform: `translate(-50%, ${isJumping ? '-48px' : '0px'})`,
              }}
            >
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-md overflow-hidden bg-[#FAFBF8]"
                style={{ transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)' }}
              >
                <img
                  src="/src/assets/images/anak_runner_1795765984869.jpg"
                  alt="Karakter Anak"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Interactive Number Line Track at Bottom of Road */}
          <div className="absolute bottom-0 inset-x-0 bg-[#1A241C]/90 px-6 py-2.5 border-t border-white/15">
            <div className="flex justify-between items-center">
              {ticks.map((val) => {
                const isPlayer = val === playerPos;
                const isTarget = val === currentTargetPos;
                return (
                  <div
                    key={val}
                    className="flex flex-col items-center"
                    style={{ width: `${100 / ticks.length}%` }}
                  >
                    <span
                      className={`font-mono text-[11px] sm:text-xs tabular-nums px-1.5 py-0.5 rounded transition-colors ${
                        isPlayer
                          ? 'bg-[#15803D] text-white font-bold'
                          : isTarget
                          ? 'bg-[#D97706] text-white font-bold'
                          : val < 0
                          ? 'text-[#FCA5A5]'
                          : val === 0
                          ? 'text-white font-bold underline underline-offset-2'
                          : 'text-[#D1FAE5]'
                      }`}
                    >
                      {val}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Road Control Bar + Status Banner */}
        <div className="bg-white px-5 py-4 border-t border-[#EAEDE6] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5 text-sm text-[#374339]">
            {hurtFlash ? (
              <AlertTriangle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
            )}
            <span>{statusBanner}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={!!activeQuestion || playerPos <= MIN_POS}
              onClick={() => moveStep(-1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] hover:bg-[#FEE2E2] disabled:opacity-40 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Mundur (-1)
            </button>

            <button
              type="button"
              disabled={!!activeQuestion}
              onClick={triggerJump}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] hover:bg-[#FEF3C7] disabled:opacity-40 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowUp className="w-4 h-4" />
              Lompat
            </button>

            <button
              type="button"
              disabled={!!activeQuestion || playerPos >= MAX_POS}
              onClick={() => moveStep(1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#15803D] text-white hover:bg-[#166534] disabled:opacity-40 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Maju (+1)
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Checkpoint / Friend Integer Math Challenge Panel */}
      {activeQuestion && (
        <div className="bg-white border-2 border-[#15803D] rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAEDE6] pb-4">
            <div>
              <p className="text-xs font-semibold text-[#15803D]">
                {questionSource === 'friend'
                  ? 'Tantangan Kilat Udin'
                  : `Pos Tantangan ${nextCheckpointIndex + 1} dari ${level.checkpoints.length}`}
                {' · '}
                {activeQuestion.topic}
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-[#1A241C] mt-1">
                {activeQuestion.prompt}
              </h3>
            </div>
          </div>

          {activeQuestion.expression && (
            <div className="p-4 bg-[#F6F7F2] border border-[#DCE2D7] rounded-xl text-center">
              <span className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#1A241C]">
                {activeQuestion.expression}
              </span>
            </div>
          )}

          {/* Answer Options */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {activeQuestion.options.map((opt) => {
              const isSelected = selectedAnswer === opt;
              const isAnswer = opt === activeQuestion.answer;
              let btnStyle =
                'bg-[#FAFBF8] text-[#1A241C] border-[#DCE2D7] hover:border-[#15803D] hover:bg-[#F0FDF4]';

              if (feedbackState === 'correct' && isAnswer) {
                btnStyle = 'bg-[#15803D] text-white border-[#15803D]';
              } else if (feedbackState === 'wrong' && isSelected) {
                btnStyle = 'bg-[#DC2626] text-white border-[#DC2626]';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={feedbackState === 'correct'}
                  onClick={() => handleAnswerSelect(opt)}
                  className={`py-3.5 px-4 rounded-xl border font-mono text-xl font-bold tabular-nums transition-colors cursor-pointer ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Feedback & Visual Number Line Explanation */}
          {feedbackState !== 'idle' && (
            <div className="space-y-4 pt-2">
              <div
                className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  feedbackState === 'correct'
                    ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#14532D]'
                    : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {feedbackState === 'correct' ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#15803D]" />
                  ) : (
                    <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]" />
                  )}
                  <div className="text-sm space-y-1">
                    <p className="font-bold">
                      {feedbackState === 'correct'
                        ? 'Benar! Jawabanmu tepat.'
                        : 'Kurang tepat, nyawa berkurang 1. Coba hitung lagi dengan teliti!'}
                    </p>
                    {feedbackState === 'correct' && <p>{activeQuestion.explanation}</p>}
                  </div>
                </div>

                {feedbackState === 'correct' && (
                  <button
                    type="button"
                    onClick={handleContinueAfterCorrect}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15803D] text-white text-sm font-semibold rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Lanjut Jalan
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>

              {feedbackState === 'correct' && activeQuestion.numberLineHint && (
                <NumberLineVisualizer
                  compact
                  min={-10}
                  max={10}
                  start={activeQuestion.numberLineHint.start}
                  delta={activeQuestion.numberLineHint.delta}
                />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
