import React, { useState, useEffect } from 'react';
import { Movie } from '../types';

interface TrailerModalProps {
  movie: Movie | null;
  onClose: () => void;
  onAddToCart?: (movie: Movie) => void;
  isInCart?: boolean;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({
  movie,
  onClose,
  onAddToCart,
  isInCart = false,
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(15);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 0.5));
      }, 300);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  if (!movie) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-2 md:p-6 animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-[#0e0e0e] border border-[#544434]/50 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh]">
        {/* Top Control Bar */}
        <div className="flex justify-between items-center px-4 py-3 bg-[#131313]/90 border-b border-[#2a2a2a] z-20">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#ff9f1c]">movie</span>
            <span className="font-['Montserrat'] font-bold text-sm md:text-base text-[#e5e2e1] truncate max-w-[250px] md:max-w-md">
              {movie.title} - Official Trailer
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#2a2a2a] text-[#dac2ae] hover:text-white hover:bg-[#353534] flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Video Canvas Container */}
        <div className="relative w-full aspect-video bg-black overflow-hidden flex items-center justify-center group">
          <img
            src={movie.backdropUrl || movie.posterUrl}
            alt={movie.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isPlaying ? 'scale-105 brightness-105' : 'scale-100 brightness-75'
            }`}
          />

          {/* Animated Trailer Simulation Light Sweep */}
          {isPlaying && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff9f1c]/10 to-transparent animate-pulse pointer-events-none" />
          )}

          {/* Play / Pause Big Overlay Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute z-10 w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#ff9f1c]/90 text-black flex items-center justify-center bloom-effect transition-transform hover:scale-110 cursor-pointer shadow-2xl"
          >
            <span className="material-symbols-outlined text-3xl md:text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>

          {/* Video Player Bottom Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-4 z-20 opacity-90 group-hover:opacity-100 transition-opacity">
            {/* Progress Bar */}
            <div className="w-full bg-[#353534] h-1.5 rounded-full overflow-hidden mb-3 cursor-pointer relative">
              <div
                className="bg-[#ff9f1c] h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="text-white hover:text-[#ff9f1c] transition-colors"
                >
                  <span className="material-symbols-outlined text-2xl">
                    {isPlaying ? 'pause' : 'play_arrow'}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-[#dac2ae] hover:text-white"
                  >
                    <span className="material-symbols-outlined text-xl">
                      {isMuted || volume === 0 ? 'volume_off' : 'volume_up'}
                    </span>
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(Number(e.target.value));
                      setIsMuted(false);
                    }}
                    className="w-16 md:w-24 accent-[#ff9f1c] cursor-pointer h-1"
                  />
                </div>

                <span className="font-['DM Sans'] text-xs text-[#dac2ae]">
                  01:{Math.floor((progress / 100) * 120)
                    .toString()
                    .padStart(2, '0')}{' '}
                  / 02:00
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="bg-[#2a2a2a] text-[#ffc68b] px-2 py-0.5 rounded text-[10px] font-bold border border-[#ff9f1c]/40">
                  4K HDR • 5.1 AUDIO
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer with quick purchase */}
        <div className="p-4 bg-[#131313] flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#2a2a2a]">
          <div>
            <h4 className="font-['Montserrat'] font-bold text-sm text-[#e5e2e1]">{movie.title}</h4>
            <p className="font-['DM Sans'] text-xs text-[#dac2ae]">
              {movie.genre.join(', ')} • {movie.maturityRating} • ⭐ {movie.rating}
            </p>
          </div>

          {onAddToCart && (
            <button
              onClick={() => onAddToCart(movie)}
              className="bg-[#ff9f1c] text-black font-['DM Sans'] font-bold text-xs md:text-sm px-6 py-2.5 rounded-xl hover:bg-[#ffb86b] transition-all flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
            >
              <span className="material-symbols-outlined text-base">
                {isInCart ? 'check' : 'shopping_bag'}
              </span>
              {isInCart ? 'Added to Cart' : `Rent for $${movie.price.toFixed(2)}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
