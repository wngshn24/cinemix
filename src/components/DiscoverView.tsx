import React, { useState, useMemo } from 'react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';

interface DiscoverViewProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  onAddToCart: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
  cartItemIds: Set<string>;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  movies,
  onSelectMovie,
  onAddToCart,
  onWatchTrailer,
  cartItemIds,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Movies' | 'Dramas' | 'Trending'>('Movies');
  const [selectedGenre, setSelectedGenre] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const genres = ['All', 'Sci-Fi', 'Action', 'Thriller', 'Fantasy', 'Cyberpunk', 'Comedy', 'Drama', 'Historical'];

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      // Category filter
      if (activeCategory === 'Movies' && movie.category !== 'Movies') return false;
      if (activeCategory === 'Dramas' && movie.category !== 'Dramas') return false;
      if (activeCategory === 'Trending' && !movie.isTrending && !movie.isPopular) return false;

      // Genre filter
      if (selectedGenre !== 'All' && !movie.genre.includes(selectedGenre)) return false;

      // Search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const titleMatch = movie.title.toLowerCase().includes(query);
        const descMatch = movie.description.toLowerCase().includes(query);
        const directorMatch = movie.director.toLowerCase().includes(query);
        const genreMatch = movie.genre.some((g) => g.toLowerCase().includes(query));
        return titleMatch || descMatch || directorMatch || genreMatch;
      }

      return true;
    });
  }, [movies, activeCategory, selectedGenre, searchQuery]);

  return (
    <main className="px-4 md:px-12 max-w-7xl mx-auto space-y-6 pt-20 pb-28 md:pb-16 animate-fadeIn">
      {/* Search Input Bar */}
      <div className="relative w-full max-w-2xl mx-auto pt-2">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#dac2ae]">
          search
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by title, genre, or director..."
          className="w-full bg-[#1c1b1b] text-[#e5e2e1] placeholder-[#dac2ae]/60 pl-12 pr-10 py-3.5 rounded-2xl border border-[#353534] focus:outline-none focus:border-[#ff9f1c] font-['DM Sans'] text-sm transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#dac2ae] hover:text-white"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        )}
      </div>

      {/* Main Filter Category Pills */}
      <section className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
        <button
          onClick={() => setActiveCategory('Movies')}
          className={`px-6 py-2.5 rounded-full font-['DM Sans'] text-xs md:text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeCategory === 'Movies'
              ? 'bg-[#ff9f1c] text-[#683c00] bloom-hover shadow-md'
              : 'bg-[#2a2a2a] text-[#e5e2e1] hover:bg-[#353534]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">movie</span>
          Movies
        </button>

        <button
          onClick={() => setActiveCategory('Dramas')}
          className={`px-6 py-2.5 rounded-full font-['DM Sans'] text-xs md:text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeCategory === 'Dramas'
              ? 'bg-[#ff9f1c] text-[#683c00] bloom-hover shadow-md'
              : 'bg-[#2a2a2a] text-[#e5e2e1] hover:bg-[#353534]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">theaters</span>
          Dramas
        </button>

        <button
          onClick={() => setActiveCategory('Trending')}
          className={`px-6 py-2.5 rounded-full font-['DM Sans'] text-xs md:text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeCategory === 'Trending'
              ? 'bg-[#ff9f1c] text-[#683c00] bloom-hover shadow-md'
              : 'bg-[#2a2a2a] text-[#e5e2e1] hover:bg-[#353534]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">local_fire_department</span>
          Trending
        </button>

        <button
          onClick={() => setActiveCategory('All')}
          className={`px-6 py-2.5 rounded-full font-['DM Sans'] text-xs md:text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeCategory === 'All'
              ? 'bg-[#ff9f1c] text-[#683c00] bloom-hover shadow-md'
              : 'bg-[#2a2a2a] text-[#e5e2e1] hover:bg-[#353534]'
          }`}
        >
          <span className="material-symbols-outlined text-lg">grid_view</span>
          All Titles
        </button>
      </section>

      {/* Sub-Genre Pills */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-3.5 py-1.5 rounded-full font-['DM Sans'] text-xs transition-all cursor-pointer border ${
              selectedGenre === genre
                ? 'bg-[#ffc68b]/20 border-[#ff9f1c] text-[#ffc68b] font-bold'
                : 'bg-[#1c1b1b] border-[#353534] text-[#dac2ae] hover:border-[#544434]'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filteredMovies.length > 0 ? (
        <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 pt-2">
          {filteredMovies.map((movie) => (
            <div key={movie.id} className="flex justify-center">
              <MovieCard
                movie={movie}
                onSelectMovie={onSelectMovie}
                onAddToCart={onAddToCart}
                onWatchTrailer={onWatchTrailer}
                isInCart={cartItemIds.has(movie.id)}
              />
            </div>
          ))}
        </section>
      ) : (
        <div className="text-center py-16 bg-[#1c1b1b]/50 rounded-2xl border border-[#353534]">
          <span className="material-symbols-outlined text-4xl text-[#dac2ae] mb-2">search_off</span>
          <p className="font-['Montserrat'] font-semibold text-lg text-[#e5e2e1]">No titles match your search</p>
          <p className="font-['DM Sans'] text-sm text-[#dac2ae] mt-1">
            Try adjusting your search query or selecting a different filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedGenre('All');
              setActiveCategory('All');
            }}
            className="mt-4 px-5 py-2 bg-[#2a2a2a] text-[#ffc68b] rounded-xl text-xs font-bold hover:bg-[#353534]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </main>
  );
};
