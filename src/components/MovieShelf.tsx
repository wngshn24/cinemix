import React, { useRef } from 'react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';

interface MovieShelfProps {
  title: string;
  iconName?: string;
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  onAddToCart: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
  cartItemIds: Set<string>;
}

export const MovieShelf: React.FC<MovieShelfProps> = ({
  title,
  iconName,
  movies,
  onSelectMovie,
  onAddToCart,
  onWatchTrailer,
  cartItemIds,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="px-4 md:px-12 my-8">
      {/* Shelf Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {iconName && (
            <span className="material-symbols-outlined text-[#ff9f1c] text-xl md:text-2xl">
              {iconName}
            </span>
          )}
          <h2 className="font-['Montserrat'] text-lg md:text-xl font-bold text-[#e5e2e1]">
            {title}
          </h2>
        </div>

        {/* Scroll Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-8 h-8 rounded-full bg-[#1c1b1b] border border-[#353534] text-[#dac2ae] hover:text-white hover:border-[#ff9f1c] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll left"
          >
            <span className="material-symbols-outlined text-lg">chevron_left</span>
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-8 h-8 rounded-full bg-[#1c1b1b] border border-[#353534] text-[#dac2ae] hover:text-white hover:border-[#ff9f1c] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll right"
          >
            <span className="material-symbols-outlined text-lg">chevron_right</span>
          </button>
        </div>
      </div>

      {/* Horizontally Scrollable Movies Container */}
      <div
        ref={scrollRef}
        className="flex gap-4 md:gap-6 overflow-x-auto pb-4 hide-scrollbar scroll-smooth"
      >
        {movies.map((movie) => (
          <div key={movie.id} className="w-[170px] sm:w-[200px] md:w-[220px] shrink-0">
            <MovieCard
              movie={movie}
              onSelectMovie={onSelectMovie}
              onAddToCart={onAddToCart}
              onWatchTrailer={onWatchTrailer}
              isInCart={cartItemIds.has(movie.id)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
