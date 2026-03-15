'use client';
import React, { useState, useEffect } from "react";
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaBolt, FaGem, FaMoon, FaBell, FaTrophy } from "react-icons/fa";
import { GiCardJoker } from "react-icons/gi";
import GameBoard from "../components/GameBoard";
import ScoreBoard from "../components/ScoreBoard";

const ALL_ICONS = [
  { icon: FaAppleAlt, color: "#FF6347" },
  { icon: FaLemon, color: "#1E90FF" },
  { icon: FaHeart, color: "#FF69B4" }, // Hati pink cerah
  { icon: FaStar, color: "#FFD700" },
  { icon: FaBolt, color: "#9333EA" },
  { icon: FaGem, color: "#06B6D4" },
  { icon: FaMoon, color: "#64748B" },
  { icon: FaBell, color: "#F59E0B" },
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = (difficulty) => {
  const pairCount = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;
  const selectedIcons = ALL_ICONS.slice(0, pairCount);
  
  const paired = selectedIcons.flatMap((item, index) => [
    { id: index * 2, pairId: index, icon: item.icon, color: item.color },
    { id: index * 2 + 1, pairId: index, icon: item.icon, color: item.color },
  ]);
  return shuffleArray(paired);
};

export default function Home() {
  const [difficulty, setDifficulty] = useState('easy');
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const totalPairs = cards.length / 2;
  const isGameOver = totalPairs > 0 && matchedCards.length / 2 === totalPairs;

  useEffect(() => {
    handleReset('easy');
  }, []);

  useEffect(() => {
    let interval;
    if (isTimerRunning && !isGameOver) {
      interval = setInterval(() => setTimer((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, isGameOver]);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find((card) => card.id === firstId);
      const secondCard = cards.find((card) => card.id === secondId);

      setMoves((prev) => prev + 1);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        setMatchedCards((prev) => [...prev, firstId, secondId]);
        setFlippedCards([]); 
      } else {
        const timeout = setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
        return () => clearTimeout(timeout);
      }
    }
  }, [flippedCards, cards]);

  const handleFlip = (id) => {
    if (!isTimerRunning && moves === 0) setIsTimerRunning(true);

    if (flippedCards.length < 2 && !flippedCards.includes(id) && !matchedCards.includes(id)) {
      setFlippedCards((prev) => [...prev, id]);
    }
  };

  const handleReset = (newDifficulty = difficulty) => {
    setDifficulty(newDifficulty);
    setCards(createCards(newDifficulty));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTimer(0);
    setIsTimerRunning(false);
  };

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#1e1b4b] p-4 font-sans text-white relative">
      
      {/* 1. KODE CSS KHUSUS UNTUK ANIMASI IDLE */}
      <style>{`
        @keyframes moveGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes floatIdle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .title-animate-idle {
          background-size: 200% auto;
          animation: moveGradient 3s linear infinite, floatIdle 3s ease-in-out infinite;
        }
        /* Menghentikan efek mengambang saat di-hover agar tidak bentrok */
        .group:hover .title-animate-idle {
          animation: moveGradient 3s linear infinite;
        }
      `}</style>

      {/* 2. BAGIAN HEADER JUDUL */}
      <div className="flex items-center gap-4 mb-8 group cursor-default">
         {/* Ikon Joker: Diam saat idle, miring (-rotate-12) dan membesar saat di-hover */}
         <GiCardJoker className="text-5xl text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.6)] transition-all duration-500 group-hover:-rotate-12 group-hover:scale-125" />
         
         {/* Teks Judul: Mengambang & gradasi jalan saat idle, membesar saat di-hover */}
         <h1 className="title-animate-idle text-4xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)] transition-all duration-500 group-hover:scale-105 group-hover:drop-shadow-[0_0_25px_rgba(250,204,21,0.8)] py-2">
            Memory Card
         </h1>
      </div>

      {/* SISA KODE KE BAWAH TETAP SAMA */}
      <div className="flex gap-2 mb-6 bg-white/5 p-1 rounded-full border border-white/10">
        {['easy', 'medium', 'hard'].map((level) => (
          <button
            key={level}
            onClick={() => handleReset(level)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              difficulty === level 
                ? 'bg-yellow-400 text-indigo-950 shadow-[0_0_15px_rgba(250,204,21,0.5)]' 
                : 'text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)} ({level === 'easy' ? 4 : level === 'medium' ? 6 : 8})
          </button>
        ))}
      </div>

      <div className="w-full max-w-lg flex flex-col items-center">
        <ScoreBoard 
          moves={moves} 
          matchedCount={matchedCards.length / 2} 
          totalPairs={totalPairs} 
          timer={formatTime(timer)}
          onReset={() => handleReset(difficulty)}
          isGameOver={isGameOver} 
        />

        <div className="w-full mt-6">
          <GameBoard 
            cards={cards} 
            flippedCards={flippedCards} 
            matchedCards={matchedCards} 
            onFlip={handleFlip} 
          />
        </div>
      </div>

      {isGameOver && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-indigo-900 border-2 border-yellow-400 p-8 rounded-3xl shadow-[0_0_50px_rgba(250,204,21,0.8)] flex flex-col items-center w-11/12 max-w-md transform transition-all scale-100">
            <FaTrophy className="text-8xl text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,1)] animate-bounce mb-6" />
            <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500 mb-4 text-center">
              Achievement Unlocked!
            </h2>
            <p className="text-lg text-yellow-100 mb-8 font-medium text-center bg-black/30 p-4 rounded-xl border border-yellow-400/30">
              Selamat! Selesai dalam waktu {formatTime(timer)} dengan {moves} percobaan!
            </p>
            <button
              onClick={() => handleReset(difficulty)}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-indigo-950 font-bold text-lg tracking-wide shadow-[0_0_15px_rgba(250,204,21,0.6)] hover:scale-105 hover:shadow-[0_0_25px_rgba(250,204,21,0.8)] active:scale-95 transition-all duration-300"
            >
              Main Lagi
            </button>
          </div>
        </div>
      )}

    </div>
  );
}