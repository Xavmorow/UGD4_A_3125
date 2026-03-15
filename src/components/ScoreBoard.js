import React from 'react';
import { FaSyncAlt } from 'react-icons/fa';

export default function ScoreBoard({ moves, matchedCount, totalPairs, timer, onReset, isGameOver }) {
  return (
    <div className="w-full flex flex-col items-center gap-4">
      
      {/* 3 Kotak Indikator (Waktu, Percobaan, Ditemukan) */}
      <div className="flex justify-center gap-3 w-full">
        {/* Waktu diletakkan berdampingan dengan Percobaan sesuai syarat UGD */}
        <div className="flex flex-col items-center bg-white/5 w-28 py-3 rounded-xl border border-white/10 shadow-inner">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-1">⏱ Waktu</span>
          <span className="text-xl font-bold text-white">{timer}</span>
        </div>
        
        <div className="flex flex-col items-center bg-white/5 w-28 py-3 rounded-xl border border-white/10 shadow-inner">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">🔄 Percobaan</span>
          <span className="text-xl font-bold text-white">{moves}</span>
        </div>

        <div className="flex flex-col items-center bg-white/5 w-28 py-3 rounded-xl border border-white/10 shadow-inner">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">✓ Ditemukan</span>
          <span className="text-xl font-bold text-white">{matchedCount}/{totalPairs}</span>
        </div>
      </div>

      {/* Pesan Kemenangan (Muncul jika selesai) */}
      {isGameOver && (
        <div className="w-full bg-white/10 border border-yellow-400/50 text-center py-3 rounded-xl animate-fade-in my-2">
          <p className="text-sm font-medium text-yellow-300">
            🎉 Selamat! Selesai dalam waktu {timer} dengan {moves} percobaan!
          </p>
        </div>
      )}

      {/* Tombol Acak Ulang / Main Lagi */}
      <button 
        onClick={onReset}
        className="mt-2 flex items-center gap-2 px-6 py-2 rounded-full bg-yellow-400 text-indigo-950 font-bold text-sm tracking-wide shadow-lg hover:bg-yellow-300 hover:scale-105 active:scale-95 transition-all duration-300"
      >
        <FaSyncAlt />
        {isGameOver ? 'Main Lagi' : 'Acak Ulang'}
      </button>

    </div>
  );
}