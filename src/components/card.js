import React from 'react';

export default function Card({ card, isFlipped, isMatched, onFlip }) {
    const handleClick = () => {
        if (!isFlipped && !isMatched) {
            onFlip(card.id);
        }
    };
    
    const isOpen = isFlipped || isMatched;
    const IconComponent = card.icon;

    return (
        <div 
            onClick={handleClick} 
            // Tambahkan z-10 saat matched agar efek membesarnya tidak tertutup kartu lain
            className={`relative w-16 h-16 sm:w-20 sm:h-20 cursor-pointer group transition-all duration-500 ${isMatched ? 'z-10' : 'z-0'}`}
            style={{ perspective: '1000px' }}
        >
            <div 
                className={`w-full h-full transition-all duration-500 rounded-xl shadow-md ${
                    isOpen ? '[transform:rotateY(180deg)]' : 'group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-indigo-500/50'
                }`}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Sisi Depan (Belum Terbuka) */}
                <div 
                    className="absolute w-full h-full flex items-center justify-center rounded-xl bg-indigo-500 border border-indigo-400/50 text-white text-2xl font-bold"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <span className="opacity-70">?</span>
                </div>

                {/* Sisi Belakang (Terbuka / Menampilkan Ikon) */}
                <div 
                    // Logika penambahan efek saat isMatched = true
                    className={`absolute w-full h-full flex items-center justify-center rounded-xl text-3xl transition-all duration-500 ${
                        isMatched 
                            ? 'bg-green-100 border-2 border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.8)] scale-110' 
                            : 'bg-white shadow-inner'
                    }`}
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                    {/* Jika cocok, ikonnya akan melompat (animate-bounce) */}
                    <IconComponent 
                        className={isMatched ? 'animate-bounce mt-2' : ''} 
                        style={{ color: card.color }} 
                    />
                </div>
            </div>
        </div>
    );
}