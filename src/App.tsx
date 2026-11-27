import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  RotateCcw,
  ShoppingBasket,
  Star,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  GAME_LEVELS,
  GameLevel,
  LevelScoreRecord,
  ShoppingOrderItem,
  WARUNG_CATALOG,
  clearScoreRecords,
  generateShoppingList,
  loadScoreRecords,
  saveScoreRecord,
} from './data/gameData';
import { KampungStage } from './components/KampungStage';
import { MaterialGuide } from './components/MaterialGuide';
import { NumberLineVisualizer } from './components/NumberLineVisualizer';
import { WarungCounter } from './components/WarungCounter';
import { soundFX } from './utils/sound';

type NavTab = 'HOME' | 'LAB' | 'MATERI' | 'SKOR';
type GamePhase = 'MENU' | 'BRIEFING' | 'ROAD' | 'WARUNG' | 'VICTORY' | 'GAME_OVER';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('HOME');
  const [phase, setPhase] = useState<GamePhase>('MENU');
  const [selectedLevel, setSelectedLevel] = useState<GameLevel>(GAME_LEVELS[0]);
  const [shoppingList, setShoppingList] = useState<ShoppingOrderItem[]>([]);
  const [muted, setMuted] = useState<boolean>(false);
  const [scores, setScores] = useState<Record<number, LevelScoreRecord>>(() => loadScoreRecords());

  // Run telemetry between phases
  const [roadStats, setRoadStats] = useState({
    score: 0,
    heartsLeft: 3,
    correctCount: 0,
    totalAnswered: 0,
    peeksUsed: 0,
  });
  const [victorySummary, setVictorySummary] = useState({
    finalScore: 0,
    stars: 3,
    checkoutFirstTry: true,
    basketPerfect: true,
  });
  const [gameOverReason, setGameOverReason] = useState('');
  const [gameOverScore, setGameOverScore] = useState(0);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundFX.muted = next;
    if (!next) soundFX.playStep(true);
  };

  const startLevelBriefing = (level: GameLevel) => {
    soundFX.playStep(true);
    setActiveTab('HOME');
    setSelectedLevel(level);
    setShoppingList(generateShoppingList(level.itemCount));
    setPhase('BRIEFING');
  };

  const startRoadAdventure = () => {
    soundFX.playCoin();
    setPhase('ROAD');
  };

  const handleArrivedAtWarung = (stats: {
    score: number;
    heartsLeft: number;
    correctCount: number;
    totalAnswered: number;
    peeksUsed: number;
  }) => {
    setRoadStats(stats);
    setPhase('WARUNG');
  };

  const handleCompleteLevel = (
    warungScore: number,
    checkoutFirstTry: boolean,
    basketPerfect: boolean
  ) => {
    const heartBonus = roadStats.heartsLeft * 50;
    const finalScore = warungScore + heartBonus;
    let stars = 1;
    if (roadStats.heartsLeft >= 2 && (checkoutFirstTry || basketPerfect)) stars = 2;
    if (roadStats.heartsLeft === 3 && checkoutFirstTry && basketPerfect && roadStats.peeksUsed === 0) {
      stars = 3;
    } else if (roadStats.heartsLeft >= 2 && checkoutFirstTry && basketPerfect) {
      stars = 3;
    }

    const updated = saveScoreRecord(selectedLevel.id, finalScore, stars);
    setScores(updated);
    setVictorySummary({
      finalScore,
      stars,
      checkoutFirstTry,
      basketPerfect,
    });
    setPhase('VICTORY');
  };

  const handleGameOver = (reason: string, currentScore: number) => {
    setGameOverReason(reason);
    setGameOverScore(currentScore);
    setPhase('GAME_OVER');
  };

  const handleNavClick = (tab: NavTab) => {
    soundFX.playStep(true);
    setActiveTab(tab);
    if (tab === 'HOME' && phase !== 'MENU') {
      setPhase('MENU');
    }
  };

  const totalStarsEarned = Object.values(scores).reduce((sum, r) => sum + r.stars, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F2] text-[#1A241C]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="bg-white border-b border-[#DCE2D7] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('HOME')}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#1A241C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Emak ke Warung
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <button
              type="button"
              onClick={() => handleNavClick('HOME')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'HOME'
                  ? 'border-[#15803D] text-[#15803D] font-semibold'
                  : 'border-transparent text-[#4A584D] hover:text-[#1A241C]'
              }`}
            >
              Petualangan
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('LAB')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'LAB'
                  ? 'border-[#15803D] text-[#15803D] font-semibold'
                  : 'border-transparent text-[#4A584D] hover:text-[#1A241C]'
              }`}
            >
              Lab Bilangan
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('MATERI')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'MATERI'
                  ? 'border-[#15803D] text-[#15803D] font-semibold'
                  : 'border-transparent text-[#4A584D] hover:text-[#1A241C]'
              }`}
            >
              Materi
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('SKOR')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'SKOR'
                  ? 'border-[#15803D] text-[#15803D] font-semibold'
                  : 'border-transparent text-[#4A584D] hover:text-[#1A241C]'
              }`}
            >
              Papan Skor
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => startLevelBriefing(selectedLevel)}
              className="px-4 py-2 bg-[#15803D] text-white text-xs sm:text-sm font-semibold rounded-xl hover:bg-[#166534] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mulai Misi
            </button>
          </div>
        </div>

        {/* Mobile compact nav row (only below md) */}
        <div className="md:hidden border-t border-[#EAEDE6] px-4 py-2 flex items-center justify-around gap-2 text-xs font-medium bg-[#FAFBF8]">
          {(['HOME', 'LAB', 'MATERI', 'SKOR'] as NavTab[]).map((tab) => {
            const labels: Record<NavTab, string> = {
              HOME: 'Petualangan',
              LAB: 'Lab Bilangan',
              MATERI: 'Materi',
              SKOR: 'Skor',
            };
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleNavClick(tab)}
                className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 ${
                  activeTab === tab
                    ? 'bg-[#15803D] text-white font-semibold'
                    : 'text-[#4A584D]'
                }`}
              >
                {labels[tab]}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'LAB' && (
          <div className="space-y-6">
            <NumberLineVisualizer interactive min={-12} max={12} />
          </div>
        )}

        {activeTab === 'MATERI' && (
          <MaterialGuide onStartPlay={() => startLevelBriefing(GAME_LEVELS[0])} />
        )}

        {activeTab === 'SKOR' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE2D7] pb-5">
              <div>
                <p className="text-xs font-semibold text-[#15803D]">Catatan Prestasi</p>
                <h1 className="text-3xl font-bold text-[#1A241C] mt-1">Papan Skor Kampung</h1>
                <p className="text-sm text-[#4A584D] mt-1">
                  Total bintang terkumpul: <span className="font-mono font-bold text-[#B45309]">{totalStarsEarned}/15</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setScores(clearScoreRecords())}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#B91C1C] border border-[#FECACA] bg-[#FEF2F2] rounded-xl hover:bg-[#FEE2E2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus Catatan Skor
              </button>
            </div>

            <div className="bg-white border border-[#DCE2D7] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#EAEDE6] bg-[#FAFBF8] text-xs font-semibold text-[#4A584D]">
                      <th className="py-3.5 px-5">Level</th>
                      <th className="py-3.5 px-5">Materi Bilangan Bulat</th>
                      <th className="py-3.5 px-5">Bintang</th>
                      <th className="py-3.5 px-5 text-right">Skor Terbaik</th>
                      <th className="py-3.5 px-5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAEDE6] text-sm">
                    {GAME_LEVELS.map((lvl) => {
                      const rec = scores[lvl.id];
                      return (
                        <tr key={lvl.id} className="hover:bg-[#FAFBF8]">
                          <td className="py-4 px-5 font-semibold text-[#1A241C] whitespace-nowrap">
                            {lvl.name}
                          </td>
                          <td className="py-4 px-5 text-[#4A584D]">{lvl.topicTitle}</td>
                          <td className="py-4 px-5">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-4 h-4 ${
                                    rec && s <= rec.stars
                                      ? 'fill-[#F59E0B] text-[#F59E0B]'
                                      : 'text-[#DCE2D7]'
                                  }`}
                                />
                              ))}
                            </div>
                          </td>
                          <td className="py-4 px-5 text-right font-mono font-bold tabular-nums text-[#15803D]">
                            {rec ? rec.bestScore : '—'}
                          </td>
                          <td className="py-4 px-5 text-right">
                            <button
                              type="button"
                              onClick={() => startLevelBriefing(lvl)}
                              className="px-3.5 py-1.5 text-xs font-semibold bg-[#F6F7F2] hover:bg-[#15803D] hover:text-white text-[#1A241C] border border-[#DCE2D7] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                            >
                              Mainkan
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'HOME' && phase === 'MENU' && (
          <div className="space-y-10">
            {/* Hero 2-Column Split */}
            <section className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 bg-white border border-[#DCE2D7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 text-xs font-medium text-[#4A584D]">
                    <span>Permainan Edukasi Matematika · Kelas 6 SD &amp; SMP</span>
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#DCE2D7] rounded-lg hover:bg-[#F6F7F2] text-[#1A241C] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#15803D]" />}
                      {muted ? 'Suara Mati' : 'Suara Nyala'}
                    </button>
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1A241C] leading-[1.15] tracking-tight text-balance">
                    Disuruh Emak ke Warung: Petualangan Bilangan Bulat
                  </h1>

                  <p className="text-base text-[#4A584D] leading-relaxed">
                    Hafalkan daftar belanjaan Emak, berjalanlah di atas garis bilangan jalan kampung dari titik negatif hingga ke Warung Bu RT, lompati rintangan anjing, dan selesaikan hitungan bilangan bulat!
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => startLevelBriefing(GAME_LEVELS[0])}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#15803D] text-white font-semibold text-sm rounded-xl hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Mulai dari Level 1
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavClick('LAB')}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#F6F7F2] text-[#1A241C] border border-[#DCE2D7] font-semibold text-sm rounded-xl hover:bg-[#EAEDE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Coba Lab Garis Bilangan
                    </button>
                  </div>

                  {/* Clean unboxed summary strip */}
                  <div className="pt-4 border-t border-[#EAEDE6] grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="font-mono text-lg font-bold tabular-nums text-[#1A241C]">5 Level</p>
                      <p className="text-xs text-[#5B6B5E]">Gampang hingga Emak Mode</p>
                    </div>
                    <div>
                      <p className="font-mono text-lg font-bold tabular-nums text-[#15803D]">-8 s.d. +10</p>
                      <p className="text-xs text-[#5B6B5E]">Garis Bilangan Kampung</p>
                    </div>
                    <div>
                      <p className="font-mono text-lg font-bold tabular-nums text-[#B45309]">
                        {totalStarsEarned}/15 ★
                      </p>
                      <p className="text-xs text-[#5B6B5E]">Bintang Terkumpul</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#DCE2D7] min-h-[300px]">
                <img
                  src="/src/assets/images/kampung_backdrop_1795765985855.jpg"
                  alt="Ilustrasi Jalan Kampung Indonesia"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A241C]/85 via-[#1A241C]/20 to-transparent flex items-end p-6">
                  <div className="flex items-center gap-4 text-white">
                    <img
                      src="/src/assets/images/emak_portrait_1795765983906.jpg"
                      alt="Emak"
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover border-2 border-white/80 shrink-0"
                    />
                    <div>
                      <p className="text-xs font-medium text-[#D1FAE5]">Pesan Pagi Hari</p>
                      <p className="text-sm sm:text-base font-semibold leading-snug mt-0.5">
                        &ldquo;Jangan lupa catatannya, Nak! Kalau ketemu anjing di jalan, lompat ya!&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Level Selection Grid */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-[#1A241C]">Pilih Tingkat Tantangan</h2>
                  <p className="text-sm text-[#4A584D] mt-0.5">
                    Setiap level melatih topik bilangan bulat yang berbeda dengan jumlah pesanan Emak yang bertambah.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {GAME_LEVELS.map((lvl) => {
                  const rec = scores[lvl.id];
                  return (
                    <div
                      key={lvl.id}
                      className="bg-white border border-[#DCE2D7] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#15803D] transition-colors"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#4A584D]">
                          <span className="font-semibold text-[#15803D]">
                            {lvl.name} · {lvl.itemCount} Pesanan
                          </span>
                          <div className="flex items-center gap-0.5" aria-label="Bintang level">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  rec && s <= rec.stars
                                    ? 'fill-[#F59E0B] text-[#F59E0B]'
                                    : 'text-[#DCE2D7]'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <h3 className="text-lg font-bold text-[#1A241C]">{lvl.topicTitle}</h3>
                        <p className="text-sm text-[#4A584D] leading-relaxed">{lvl.topicSummary}</p>
                      </div>

                      <div className="pt-3 border-t border-[#EAEDE6] flex items-center justify-between gap-3">
                        <span className="text-xs text-[#5B6B5E] tabular-nums">
                          {rec ? `Skor Terbaik: ${rec.bestScore}` : lvl.difficultyLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => startLevelBriefing(lvl)}
                          className="px-4 py-2 bg-[#15803D] text-white text-xs font-semibold rounded-xl hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Berangkat
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Phase 1: Emak Briefing & Memorize Shopping List */}
        {activeTab === 'HOME' && phase === 'BRIEFING' && (
          <div className="max-w-3xl mx-auto bg-white border border-[#DCE2D7] rounded-2xl overflow-hidden">
            <div className="grid sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5 bg-[#FAFBF8] border-b sm:border-b-0 sm:border-r border-[#EAEDE6] p-6 flex flex-col items-center justify-center text-center gap-3">
                <img
                  src="/src/assets/images/emak_portrait_1795765983906.jpg"
                  alt="Emak memberi pesan belanja"
                  referrerPolicy="no-referrer"
                  className="w-40 h-40 rounded-2xl object-cover border border-[#DCE2D7]"
                />
                <div>
                  <p className="text-sm font-bold text-[#1A241C]">Emak</p>
                  <p className="text-xs text-[#5B6B5E]">{selectedLevel.name}</p>
                </div>
              </div>

              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#15803D]">
                      Pesan Emak Sebelum Berangkat
                    </p>
                    <h2 className="text-2xl font-bold text-[#1A241C] mt-1">
                      Ingat Daftar Belanjaan Ini!
                    </h2>
                  </div>

                  <p className="text-sm text-[#374339] leading-relaxed bg-[#FAFBF8] p-3.5 rounded-xl border border-[#EAEDE6]">
                    &ldquo;{selectedLevel.emakQuote}&rdquo;
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#4A584D]">
                      <ShoppingBasket className="w-4 h-4 text-[#15803D]" />
                      Daftar Pesanan ({shoppingList.length} Barang):
                    </div>
                    <ul className="divide-y divide-[#EAEDE6] border border-[#DCE2D7] rounded-xl bg-white">
                      {shoppingList.map((order) => {
                        const item = WARUNG_CATALOG.find((i) => i.id === order.itemId);
                        if (!item) return null;
                        return (
                          <li
                            key={order.itemId}
                            className="px-4 py-2.5 flex items-center justify-between text-sm"
                          >
                            <span className="font-semibold text-[#1A241C]">{item.name}</span>
                            <span className="font-mono font-bold text-[#15803D] tabular-nums">
                              {order.qty} {item.unit}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setPhase('MENU')}
                    className="px-4 py-2.5 text-sm font-semibold text-[#4A584D] hover:text-[#1A241C] border border-[#DCE2D7] rounded-xl cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Kembali
                  </button>
                  <button
                    type="button"
                    onClick={startRoadAdventure}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#15803D] text-white text-sm font-semibold rounded-xl hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Saya Sudah Ingat, Berangkat!
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Phase 2: 2D Kampung Road Number Line Stage */}
        {activeTab === 'HOME' && phase === 'ROAD' && (
          <KampungStage
            level={selectedLevel}
            shoppingList={shoppingList}
            onArrivedAtWarung={handleArrivedAtWarung}
            onGameOver={handleGameOver}
            onExitToMenu={() => setPhase('MENU')}
          />
        )}

        {/* Phase 3: Warung Bu RT Checkout */}
        {activeTab === 'HOME' && phase === 'WARUNG' && (
          <WarungCounter
            level={selectedLevel}
            shoppingList={shoppingList}
            initialScore={roadStats.score}
            heartsLeft={roadStats.heartsLeft}
            onCompleteLevel={handleCompleteLevel}
          />
        )}

        {/* Phase 4: Victory Summary */}
        {activeTab === 'HOME' && phase === 'VICTORY' && (
          <div className="max-w-2xl mx-auto bg-white border border-[#DCE2D7] rounded-2xl p-6 sm:p-8 text-center space-y-6">
            <div className="flex justify-center">
              <img
                src="/src/assets/images/emak_portrait_1795765983906.jpg"
                alt="Emak senang"
                referrerPolicy="no-referrer"
                className="w-28 h-28 rounded-full object-cover border-2 border-[#15803D]"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#15803D]">{selectedLevel.name} Selesai</p>
              <h2 className="text-3xl font-extrabold text-[#1A241C]">
                Wah, Pintar Sekali Anak Emak!
              </h2>
              <p className="text-sm text-[#4A584D]">
                Semua belanjaan lengkap dan tantangan bilangan bulat berhasil ditaklukkan.
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 py-2">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-10 h-10 ${
                    s <= victorySummary.stars
                      ? 'fill-[#F59E0B] text-[#F59E0B]'
                      : 'text-[#DCE2D7]'
                  }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 p-4 bg-[#FAFBF8] border border-[#EAEDE6] rounded-xl text-sm">
              <div>
                <p className="text-xs text-[#5B6B5E]">Skor Akhir</p>
                <p className="font-mono text-2xl font-bold tabular-nums text-[#15803D] mt-0.5">
                  {victorySummary.finalScore}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5B6B5E]">Nyawa Tersisa</p>
                <p className="font-mono text-2xl font-bold tabular-nums text-[#1A241C] mt-0.5">
                  {roadStats.heartsLeft}/3
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5B6B5E]">Pesanan Warung</p>
                <p className="font-semibold text-base text-[#15803D] mt-1 inline-flex items-center gap-1 justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                  Tepat
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPhase('MENU')}
                className="px-5 py-2.5 border border-[#DCE2D7] text-[#1A241C] text-sm font-semibold rounded-xl hover:bg-[#F6F7F2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Pilih Level Lain
              </button>
              <button
                type="button"
                onClick={() => startLevelBriefing(selectedLevel)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#DCE2D7] text-[#1A241C] text-sm font-semibold rounded-xl hover:bg-[#F6F7F2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                Main Lagi
              </button>
              {selectedLevel.id < GAME_LEVELS.length && (
                <button
                  type="button"
                  onClick={() => startLevelBriefing(GAME_LEVELS[selectedLevel.id])}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#15803D] text-white text-sm font-semibold rounded-xl hover:bg-[#166534] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Lanjut Level {selectedLevel.id + 1}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Game Over State */}
        {activeTab === 'HOME' && phase === 'GAME_OVER' && (
          <div className="max-w-lg mx-auto bg-white border border-[#DCE2D7] rounded-2xl p-6 sm:p-8 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center">
              <Heart className="w-7 h-7 text-[#DC2626]" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#1A241C]">Aduh, Pulang Istirahat Dulu!</h2>
              <p className="text-sm text-[#4A584D] leading-relaxed">{gameOverReason}</p>
              <p className="font-mono text-sm font-bold text-[#1A241C] tabular-nums">
                Skor sementara: {gameOverScore}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPhase('MENU')}
                className="px-5 py-2.5 border border-[#DCE2D7] text-[#1A241C] text-sm font-semibold rounded-xl hover:bg-[#F6F7F2] cursor-pointer whitespace-nowrap shrink-0"
              >
                Kembali ke Menu
              </button>
              <button
                type="button"
                onClick={() => startLevelBriefing(selectedLevel)}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#15803D] text-white text-sm font-semibold rounded-xl hover:bg-[#166534] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                Coba Lagi
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DCE2D7] bg-white py-5 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5B6B5E]">
          <span>Disuruh Emak ke Warung · Edisi Belajar Bilangan Bulat</span>
          <span>Gunakan tombol panah kiri/kanan &amp; Spasi untuk melompat di jalan kampung</span>
        </div>
      </footer>
    </div>
  );
}
