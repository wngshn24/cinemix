import React from 'react';
import { Movie } from '../types';

interface HeroSectionProps {
  movie: Movie;
  onWatchTrailer: (movie: Movie) => void;
  onAddToCart: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
  isInCart: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  movie,
  onWatchTrailer,
  onAddToCart,
  onSelectMovie,
  isInCart,
}) => {
  return (
    <section className="relative w-full min-h-[75vh] md:min-h-[85vh] flex items-end justify-start overflow-hidden pt-16">
      {/* Background Image with Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={movie.backdropUrl || movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover object-center scale-105 filter brightness-90 animate-subtleZoom"
        />
        {/* Darkening Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/70 to-transparent max-w-4xl" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 px-4 md:px-12 pb-10 md:pb-16 max-w-3xl space-y-4">
        {/* Badges */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="bg-[#ff9f1c] text-[#683c00] font-['DM Sans'] font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
            Featured Title
          </span>
          <span className="bg-[#201f1f]/80 backdrop-blur-md text-[#ffc68b] border border-[#ff9f1c]/30 font-['DM Sans'] text-xs font-semibold px-3 py-1 rounded-full">
            4K Ultra HD
          </span>
          <span className="text-[#dac2ae] text-xs font-['DM Sans'] flex items-center gap-1 bg-black/40 px-2.5 py-1 rounded-full border border-white/10">
            <span className="material-symbols-outlined text-sm text-[#ffc68b]" style={{ fontVariationSettings: "'FILL' 1" }}>
              star
            </span>
            {movie.rating} Rating
          </span>
        </div>

        {/* Title */}
        <h1
          onClick={() => onSelectMovie(movie)}
          className="font-['Montserrat'] font-black text-3xl sm:text-5xl lg:text-6xl text-[#e5e2e1] leading-tight tracking-tight cursor-pointer hover:text-[#ffc68b] transition-colors"
        >
          {movie.title}
        </h1>

        {/* Meta Info */}
        <div className="flex items-center gap-3 text-xs md:text-sm font-['DM Sans'] text-[#dac2ae]">
          <span>{movie.releaseDate}</span>
          <span>•</span>
          <span>{movie.duration}</span>
          <span>•</span>
          <span className="border border-[#dac2ae]/40 px-1.5 py-0.5 rounded text-[10px] font-bold">
            {movie.maturityRating}
          </span>
          <span>•</span>
          <span className="text-[#ffc68b] font-semibold">{movie.genre.join(', ')}</span>
        </div>

        {/* Synopsis */}
        <p className="font-['DM Sans'] text-sm md:text-base text-[#dac2ae] line-clamp-3 leading-relaxed max-w-2xl">
          {movie.description}
        </p>

        {/* CTA Buttons */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => onWatchTrailer(movie)}
            className="bg-[#ff9f1c] text-[#683c00] font-['DM Sans'] font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#ffb86b] transition-all bloom-effect flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              play_arrow
            </span>
            Watch Trailer
          </button>

          <button
            onClick={() => onAddToCart(movie)}
            className="bg-[#201f1f]/80 backdrop-blur-md text-[#e5e2e1] hover:bg-[#353534] border border-[#544434] font-['DM Sans'] font-semibold text-sm px-5 py-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">
              {isInCart ? 'check' : 'shopping_bag'}
            </span>
            {isInCart ? 'In Cart' : `Rent $${movie.price.toFixed(2)}`}
          </button>

          <button
            onClick={() => onSelectMovie(movie)}
            className="text-[#dac2ae] hover:text-white font-['DM Sans'] text-sm font-medium flex items-center gap-1 px-3 py-3 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">info</span>
            Details
          </button>
        </div>
      </div>
    </section>
  );
};
