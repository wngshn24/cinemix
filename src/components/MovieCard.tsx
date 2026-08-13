import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onSelectMovie: (movie: Movie) => void;
  onAddToCart: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
  isInCart: boolean;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  onSelectMovie,
  onAddToCart,
  onWatchTrailer,
  isInCart,
}) => {
  return (
    <div className="group relative flex flex-col bg-[#1c1b1b] rounded-2xl overflow-hidden border border-[#2a2a2a] hover:border-[#ff9f1c]/50 transition-all duration-300 w-full hover:shadow-2xl hover:-translate-y-1">
      {/* Poster Image Container */}
      <div
        onClick={() => onSelectMovie(movie)}
        className="relative aspect-[2/3] w-full overflow-hidden bg-[#201f1f] cursor-pointer"
      >
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Rating Badge */}
        <div className="absolute top-2.5 right-2.5 bg-[#0e0e0e]/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 flex items-center gap-1 text-[11px] font-bold text-[#ffc68b]">
          <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
            star
          </span>
          {movie.rating}
        </div>

        {/* Hover Overlay Buttons */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onWatchTrailer(movie);
            }}
            className="w-12 h-12 rounded-full bg-[#ff9f1c] text-black flex items-center justify-center bloom-effect transition-transform hover:scale-110 shadow-lg cursor-pointer"
            title="Watch Trailer"
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              play_arrow
            </span>
          </button>

          <span className="font-['DM Sans'] text-xs font-semibold text-[#e5e2e1] text-center">
            View Details
          </span>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-3.5 flex flex-col flex-grow justify-between bg-[#1c1b1b]">
        <div>
          <h3
            onClick={() => onSelectMovie(movie)}
            className="font-['Montserrat'] font-semibold text-sm md:text-base text-[#e5e2e1] truncate cursor-pointer hover:text-[#ffc68b] transition-colors"
          >
            {movie.title}
          </h3>

          <p className="font-['DM Sans'] text-xs text-[#dac2ae] mt-1 truncate">
            {movie.genre.join(', ')} • {movie.duration}
          </p>
        </div>

        {/* Bottom Actions */}
        <div className="mt-3 pt-2.5 border-t border-[#2a2a2a] flex items-center justify-between">
          <span className="font-['Montserrat'] font-bold text-sm text-[#ffc68b]">
            ${movie.price.toFixed(2)}
          </span>

          <button
            onClick={() => onAddToCart(movie)}
            className={`px-3 py-1.5 rounded-lg text-xs font-['DM Sans'] font-semibold flex items-center gap-1 transition-all cursor-pointer ${
              isInCart
                ? 'bg-[#ff9f1c]/20 text-[#ffc68b] border border-[#ff9f1c]/40'
                : 'bg-[#2a2a2a] text-[#e5e2e1] hover:bg-[#ff9f1c] hover:text-black'
            }`}
          >
            <span className="material-symbols-outlined text-sm">
              {isInCart ? 'check' : 'shopping_bag'}
            </span>
            {isInCart ? 'Cart' : 'Rent'}
          </button>
        </div>
      </div>
    </div>
  );
};
