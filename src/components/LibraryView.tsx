import React, { useState } from 'react';
import { Movie } from '../types';

interface LibraryViewProps {
  purchasedMovies: Movie[];
  wishlistMovies: Movie[];
  onPlayMovie: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
  onBrowseMovies: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  purchasedMovies,
  wishlistMovies,
  onPlayMovie,
  onSelectMovie,
  onBrowseMovies,
}) => {
  const [activeTab, setActiveTab] = useState<'purchased' | 'watchlist'>('purchased');

  const displayedList = activeTab === 'purchased' ? purchasedMovies : wishlistMovies;

  return (
    <main className="px-4 md:px-12 max-w-7xl mx-auto space-y-6 pt-20 pb-28 md:pb-16 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="font-['Montserrat'] text-2xl md:text-3xl font-bold text-[#e5e2e1]">My Library</h2>

        {/* Tab Switcher */}
        <div className="flex bg-[#1c1b1b] p-1 rounded-xl border border-[#353534] self-start">
          <button
            onClick={() => setActiveTab('purchased')}
            className={`px-5 py-2 rounded-lg font-['DM Sans'] text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'purchased'
                ? 'bg-[#ff9f1c] text-black shadow-md'
                : 'text-[#dac2ae] hover:text-white'
            }`}
          >
            Rentals & Purchases ({purchasedMovies.length})
          </button>
          <button
            onClick={() => setActiveTab('watchlist')}
            className={`px-5 py-2 rounded-lg font-['DM Sans'] text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'watchlist'
                ? 'bg-[#ff9f1c] text-black shadow-md'
                : 'text-[#dac2ae] hover:text-white'
            }`}
          >
            Watchlist ({wishlistMovies.length})
          </button>
        </div>
      </div>

      {displayedList.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-2">
          {displayedList.map((movie) => (
            <div
              key={movie.id}
              className="bg-[#1c1b1b] rounded-2xl overflow-hidden border border-[#2a2a2a] group hover:border-[#ff9f1c]/50 transition-all flex flex-col"
            >
              <div
                onClick={() => onSelectMovie(movie)}
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#201f1f] cursor-pointer"
              >
                <img
                  src={movie.backdropUrl || movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPlayMovie(movie);
                    }}
                    className="w-12 h-12 rounded-full bg-[#ff9f1c] text-black flex items-center justify-center bloom-effect transition-transform group-hover:scale-110 shadow-xl cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      play_arrow
                    </span>
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 bg-[#0e0e0e]/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-[#ffc68b]">
                  {activeTab === 'purchased' ? 'Purchased 4K HDR' : 'In Watchlist'}
                </div>
              </div>

              <div className="p-4 flex flex-col flex-grow justify-between">
                <div>
                  <h3
                    onClick={() => onSelectMovie(movie)}
                    className="font-['Montserrat'] font-semibold text-base text-[#e5e2e1] truncate cursor-pointer hover:text-[#ffc68b]"
                  >
                    {movie.title}
                  </h3>
                  <p className="font-['DM Sans'] text-xs text-[#dac2ae] mt-1">
                    {movie.genre.join(', ')} • {movie.duration}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#2a2a2a] flex items-center justify-between">
                  <button
                    onClick={() => onPlayMovie(movie)}
                    className="text-[#ff9f1c] font-['DM Sans'] text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">play_circle</span>
                    Stream Now
                  </button>

                  <button
                    onClick={() => onSelectMovie(movie)}
                    className="text-[#dac2ae] hover:text-white font-['DM Sans'] text-xs flex items-center gap-0.5 cursor-pointer"
                  >
                    Details <span className="material-symbols-outlined text-sm">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#1c1b1b]/50 rounded-2xl border border-[#353534]">
          <span className="material-symbols-outlined text-5xl text-[#ffc68b] mb-3">
            {activeTab === 'purchased' ? 'video_library' : 'favorite_border'}
          </span>
          <h3 className="font-['Montserrat'] text-xl font-bold text-[#e5e2e1] mb-2">
            {activeTab === 'purchased' ? 'No Purchased Movies Yet' : 'Your Watchlist is Empty'}
          </h3>
          <p className="font-['DM Sans'] text-sm text-[#dac2ae] max-w-md mx-auto mb-6">
            {activeTab === 'purchased'
              ? 'Rented and purchased titles will appear here ready to stream anytime in 4K HDR.'
              : 'Save movies and dramas to your watchlist to keep track of what you want to watch next.'}
          </p>
          <button
            onClick={onBrowseMovies}
            className="bg-[#ff9f1c] text-black font-['DM Sans'] font-bold text-sm px-8 py-3 rounded-xl hover:bg-[#ffb86b] transition-all bloom-effect cursor-pointer"
          >
            Browse Movies
          </button>
        </div>
      )}
    </main>
  );
};
