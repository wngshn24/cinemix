import React, { useState } from 'react';
import { Movie } from '../types';

interface MovieDetailsProps {
  movie: Movie;
  allMovies: Movie[];
  onBack: () => void;
  onAddToCart: (movie: Movie) => void;
  onWatchTrailer: (movie: Movie) => void;
  onSelectMovie: (movie: Movie) => void;
  isInCart: boolean;
  onToggleWishlist: (movie: Movie) => void;
  isWishlisted: boolean;
}

export const MovieDetails: React.FC<MovieDetailsProps> = ({
  movie,
  allMovies,
  onBack,
  onAddToCart,
  onWatchTrailer,
  onSelectMovie,
  isInCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'cast' | 'extras'>('overview');

  const similarMovies = allMovies.filter(
    (m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g))
  );

  return (
    <main className="min-h-screen pt-16 pb-28 md:pb-16 animate-fadeIn">
      {/* Top Hero Backdrop */}
      <div className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={movie.backdropUrl || movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/60 to-transparent" />

        {/* Back Button */}
        <button
          onClick={onBack}
          className="absolute top-6 left-4 md:left-12 z-20 bg-[#0e0e0e]/80 backdrop-blur-md text-[#e5e2e1] hover:text-[#ff9f1c] px-4 py-2 rounded-xl border border-[#353534] flex items-center gap-2 font-['DM Sans'] text-xs font-bold cursor-pointer transition-all"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Back
        </button>

        {/* Floating Play Trailer Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => onWatchTrailer(movie)}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#ff9f1c] text-black flex items-center justify-center bloom-effect transition-transform hover:scale-110 shadow-2xl cursor-pointer"
          >
            <span className="material-symbols-outlined text-3xl md:text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              play_arrow
            </span>
          </button>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="px-4 md:px-12 max-w-7xl mx-auto -mt-24 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Poster & Quick Purchase */}
        <div className="md:col-span-1 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-[#353534] shadow-2xl bg-[#1c1b1b] max-w-xs mx-auto md:max-w-none">
            <img src={movie.posterUrl} alt={movie.title} className="w-full object-cover aspect-[2/3]" />
          </div>

          <div className="bg-[#1c1b1b] p-5 rounded-2xl border border-[#2a2a2a] space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-['DM Sans'] text-xs text-[#dac2ae]">Rental Price (4K HDR)</span>
              <span className="font-['Montserrat'] font-bold text-2xl text-[#ffc68b]">
                ${movie.price.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => onAddToCart(movie)}
              className="w-full bg-[#ff9f1c] text-[#683c00] font-['DM Sans'] font-bold text-sm py-3.5 rounded-xl hover:bg-[#ffb86b] transition-all bloom-effect flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span className="material-symbols-outlined">
                {isInCart ? 'check' : 'shopping_bag'}
              </span>
              {isInCart ? 'Added to Cart' : 'Rent Now'}
            </button>

            <button
              onClick={() => onToggleWishlist(movie)}
              className={`w-full font-['DM Sans'] font-semibold text-xs py-3 rounded-xl border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isWishlisted
                  ? 'bg-[#ff9f1c]/10 border-[#ff9f1c] text-[#ff9f1c]'
                  : 'bg-[#201f1f] border-[#353534] text-[#e5e2e1] hover:bg-[#353534]'
              }`}
            >
              <span
                className="material-symbols-outlined text-base"
                style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
              >
                favorite
              </span>
              {isWishlisted ? 'Saved to Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>

        {/* Right Column: Title, Details & Tabs */}
        <div className="md:col-span-2 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#2a2a2a] text-[#ffc68b] text-[10px] font-bold px-2.5 py-0.5 rounded border border-[#ff9f1c]/30">
                {movie.maturityRating}
              </span>
              <span className="text-[#dac2ae] text-xs font-['DM Sans'] flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-[#ffc68b]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                {movie.rating} / 5.0
              </span>
            </div>

            <h1 className="font-['Montserrat'] font-extrabold text-3xl md:text-4xl text-[#e5e2e1] leading-tight">
              {movie.title}
            </h1>

            <p className="font-['DM Sans'] text-sm text-[#dac2ae] mt-2">
              {movie.genre.join(', ')} • {movie.duration} • Released {movie.releaseDate}
            </p>
          </div>

          {/* Details Navigation Tabs */}
          <div className="flex border-b border-[#353534] gap-6 font-['DM Sans'] text-sm font-semibold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-3 border-b-2 cursor-pointer transition-colors ${
                activeTab === 'overview'
                  ? 'border-[#ff9f1c] text-[#ff9f1c]'
                  : 'border-transparent text-[#dac2ae] hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('cast')}
              className={`pb-3 border-b-2 cursor-pointer transition-colors ${
                activeTab === 'cast'
                  ? 'border-[#ff9f1c] text-[#ff9f1c]'
                  : 'border-transparent text-[#dac2ae] hover:text-white'
              }`}
            >
              Cast & Crew
            </button>
            <button
              onClick={() => setActiveTab('extras')}
              className={`pb-3 border-b-2 cursor-pointer transition-colors ${
                activeTab === 'extras'
                  ? 'border-[#ff9f1c] text-[#ff9f1c]'
                  : 'border-transparent text-[#dac2ae] hover:text-white'
              }`}
            >
              Bonus Extras ({movie.extras?.length || 0})
            </button>
          </div>

          {/* Tab Contents */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fadeIn">
              <p className="font-['DM Sans'] text-base text-[#dac2ae] leading-relaxed">
                {movie.longSynopsis || movie.description}
              </p>

              <div className="grid grid-cols-2 gap-4 bg-[#1c1b1b] p-4 rounded-xl border border-[#2a2a2a] text-xs font-['DM Sans']">
                <div>
                  <span className="text-[#dac2ae] block mb-1">Director</span>
                  <span className="text-[#e5e2e1] font-semibold">{movie.director}</span>
                </div>
                <div>
                  <span className="text-[#dac2ae] block mb-1">Audio Languages</span>
                  <span className="text-[#e5e2e1] font-semibold">{movie.audio || 'English 5.1'}</span>
                </div>
                <div>
                  <span className="text-[#dac2ae] block mb-1">Subtitles</span>
                  <span className="text-[#e5e2e1] font-semibold">{movie.subtitles || 'EN, ES'}</span>
                </div>
                <div>
                  <span className="text-[#dac2ae] block mb-1">Video Quality</span>
                  <span className="text-[#ffc68b] font-bold">4K Ultra HD • HDR10</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cast' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fadeIn">
              {movie.cast && movie.cast.length > 0 ? (
                movie.cast.map((person) => (
                  <div key={person.id} className="bg-[#1c1b1b] p-3 rounded-xl border border-[#2a2a2a] text-center">
                    <img
                      src={person.avatarUrl}
                      alt={person.name}
                      className="w-16 h-16 rounded-full object-cover mx-auto mb-2 border border-[#544434]"
                    />
                    <h4 className="font-['Montserrat'] font-bold text-xs text-[#e5e2e1] truncate">
                      {person.name}
                    </h4>
                    <p className="font-['DM Sans'] text-[10px] text-[#dac2ae] truncate">{person.role}</p>
                  </div>
                ))
              ) : (
                <p className="text-[#dac2ae] text-sm">Cast information coming soon.</p>
              )}
            </div>
          )}

          {activeTab === 'extras' && (
            <div className="space-y-3 animate-fadeIn">
              {movie.extras && movie.extras.length > 0 ? (
                movie.extras.map((extra) => (
                  <div
                    key={extra.id}
                    className="flex items-center justify-between bg-[#1c1b1b] p-4 rounded-xl border border-[#2a2a2a]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[#ff9f1c]">
                        {extra.type === 'commentary' ? 'mic' : 'photo_library'}
                      </span>
                      <div>
                        <h4 className="font-['Montserrat'] font-semibold text-sm text-[#e5e2e1]">
                          {extra.title}
                        </h4>
                        <span className="font-['DM Sans'] text-xs text-[#dac2ae]">
                          {extra.durationOrCount}
                        </span>
                      </div>
                    </div>
                    <span className="bg-[#2a2a2a] text-[#ffc68b] text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                      Included
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-[#dac2ae] text-sm">No extra material available for this title.</p>
              )}
            </div>
          )}

          {/* Similar Movies Section */}
          {similarMovies.length > 0 && (
            <div className="pt-8 border-t border-[#353534]">
              <h3 className="font-['Montserrat'] font-bold text-lg text-[#e5e2e1] mb-4">
                You Might Also Like
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {similarMovies.slice(0, 3).map((simMovie) => (
                  <div
                    key={simMovie.id}
                    onClick={() => onSelectMovie(simMovie)}
                    className="bg-[#1c1b1b] p-2.5 rounded-xl border border-[#2a2a2a] cursor-pointer hover:border-[#ff9f1c] transition-all group"
                  >
                    <img
                      src={simMovie.posterUrl}
                      alt={simMovie.title}
                      className="w-full aspect-[2/3] object-cover rounded-lg mb-2 group-hover:scale-102 transition-transform"
                    />
                    <h4 className="font-['Montserrat'] font-semibold text-xs text-[#e5e2e1] truncate">
                      {simMovie.title}
                    </h4>
                    <p className="font-['DM Sans'] text-[10px] text-[#dac2ae]">
                      ${simMovie.price.toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
