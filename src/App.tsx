import { useState } from 'react';
import { ActiveTab, CartItem, Movie } from './types';
import { MOVIES_DATA } from './data/movies';

import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HeroSection } from './components/HeroSection';
import { MovieShelf } from './components/MovieShelf';
import { MovieDetails } from './components/MovieDetails';
import { DiscoverView } from './components/DiscoverView';
import { CartView } from './components/CartView';
import { LibraryView } from './components/LibraryView';
import { TrailerModal } from './components/TrailerModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AccountModal } from './components/AccountModal';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [activeTrailerMovie, setActiveTrailerMovie] = useState<Movie | null>(null);

  // Cart, Library & Wishlist State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [purchasedMovies, setPurchasedMovies] = useState<Movie[]>(() => [
    MOVIES_DATA[0], // Seed Neon Genesis as purchased
  ]);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(
    new Set(['the-midnight-horizon', 'beyond-the-nebula'])
  );

  // Modal States
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartItemIds = new Set(cartItems.map((item) => item.movie.id));

  // Cart Operations
  const handleAddToCart = (movie: Movie) => {
    if (cartItemIds.has(movie.id)) {
      // If already in cart, switch to cart view
      setActiveTab('cart');
      setSelectedMovie(null);
      return;
    }
    setCartItems((prev) => [...prev, { movie, addedAt: Date.now() }]);
  };

  const handleRemoveFromCart = (movieId: string) => {
    setCartItems((prev) => prev.filter((item) => item.movie.id !== movieId));
  };

  const handleCheckoutSuccess = (newMovies: Movie[]) => {
    setPurchasedMovies((prev) => {
      const existingIds = new Set(prev.map((m) => m.id));
      const filtered = newMovies.filter((m) => !existingIds.has(m.id));
      return [...prev, ...filtered];
    });
    setCartItems([]);
    setIsCheckoutOpen(false);
    setActiveTab('library');
    setSelectedMovie(null);
  };

  // Wishlist Toggle
  const handleToggleWishlist = (movie: Movie) => {
    setWishlistIds((prev) => {
      const next = new Set(prev);
      if (next.has(movie.id)) {
        next.delete(movie.id);
      } else {
        next.add(movie.id);
      }
      return next;
    });
  };

  // Filtering Movies for Shelves
  const heroMovie = MOVIES_DATA.find((m) => m.isHero) || MOVIES_DATA[0];
  const popularMovies = MOVIES_DATA.filter((m) => m.isPopular);
  const trendingMovies = MOVIES_DATA.filter((m) => m.isTrending);
  const sciFiMovies = MOVIES_DATA.filter((m) => m.genre.includes('Sci-Fi'));
  const dramaMovies = MOVIES_DATA.filter((m) => m.category === 'Dramas');

  const wishlistMovies = MOVIES_DATA.filter((m) => wishlistIds.has(m.id));

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-['DM_Sans'] relative selection:bg-[#ff9f1c] selection:text-[#683c00]">
      {/* Top Fixed Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedMovie(null);
        }}
        cartCount={cartItems.length}
        onOpenAccountModal={() => setIsAccountOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Main View Switcher */}
      {selectedMovie ? (
        <MovieDetails
          movie={selectedMovie}
          allMovies={MOVIES_DATA}
          onBack={() => setSelectedMovie(null)}
          onAddToCart={handleAddToCart}
          onWatchTrailer={(movie) => setActiveTrailerMovie(movie)}
          onSelectMovie={(movie) => setSelectedMovie(movie)}
          isInCart={cartItemIds.has(selectedMovie.id)}
          onToggleWishlist={handleToggleWishlist}
          isWishlisted={wishlistIds.has(selectedMovie.id)}
        />
      ) : (
        <>
          {activeTab === 'home' && (
            <main className="pb-28 md:pb-16 animate-fadeIn">
              <HeroSection
                movie={heroMovie}
                onWatchTrailer={(movie) => setActiveTrailerMovie(movie)}
                onAddToCart={handleAddToCart}
                onSelectMovie={(movie) => setSelectedMovie(movie)}
                isInCart={cartItemIds.has(heroMovie.id)}
              />

              <MovieShelf
                title="Popular Blockbusters"
                iconName="trending_up"
                movies={popularMovies}
                onSelectMovie={(movie) => setSelectedMovie(movie)}
                onAddToCart={handleAddToCart}
                onWatchTrailer={(movie) => setActiveTrailerMovie(movie)}
                cartItemIds={cartItemIds}
              />

              <MovieShelf
                title="Top Trending Now"
                iconName="local_fire_department"
                movies={trendingMovies}
                onSelectMovie={(movie) => setSelectedMovie(movie)}
                onAddToCart={handleAddToCart}
                onWatchTrailer={(movie) => setActiveTrailerMovie(movie)}
                cartItemIds={cartItemIds}
              />

              <MovieShelf
                title="Sci-Fi & Cyberpunk Epics"
                iconName="rocket_launch"
                movies={sciFiMovies}
                onSelectMovie={(movie) => setSelectedMovie(movie)}
                onAddToCart={handleAddToCart}
                onWatchTrailer={(movie) => setActiveTrailerMovie(movie)}
                cartItemIds={cartItemIds}
              />

              <MovieShelf
                title="Acclaimed Dramas"
                iconName="theaters"
                movies={dramaMovies}
                onSelectMovie={(movie) => setSelectedMovie(movie)}
                onAddToCart={handleAddToCart}
                onWatchTrailer={(movie) => setActiveTrailerMovie(movie)}
                cartItemIds={cartItemIds}
              />
            </main>
          )}

          {activeTab === 'search' && (
            <DiscoverView
              movies={MOVIES_DATA}
              onSelectMovie={(movie) => setSelectedMovie(movie)}
              onAddToCart={handleAddToCart}
              onWatchTrailer={(movie) => setActiveTrailerMovie(movie)}
              cartItemIds={cartItemIds}
            />
          )}

          {activeTab === 'library' && (
            <LibraryView
              purchasedMovies={purchasedMovies}
              wishlistMovies={wishlistMovies}
              onPlayMovie={(movie) => setActiveTrailerMovie(movie)}
              onSelectMovie={(movie) => setSelectedMovie(movie)}
              onBrowseMovies={() => setActiveTab('search')}
            />
          )}

          {activeTab === 'cart' && (
            <CartView
              cartItems={cartItems}
              onRemoveFromCart={handleRemoveFromCart}
              onClearCart={() => setCartItems([])}
              onPlaceOrder={() => setIsCheckoutOpen(true)}
              onBrowseMovies={() => setActiveTab('search')}
            />
          )}
        </>
      )}

      {/* Bottom Fixed Navigation Bar (Mobile) */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedMovie(null);
        }}
        cartCount={cartItems.length}
      />

      {/* Trailer Player Overlay Modal */}
      {activeTrailerMovie && (
        <TrailerModal
          movie={activeTrailerMovie}
          onClose={() => setActiveTrailerMovie(null)}
          onAddToCart={handleAddToCart}
          isInCart={cartItemIds.has(activeTrailerMovie.id)}
        />
      )}

      {/* Checkout Payment Modal */}
      {isCheckoutOpen && (
        <CheckoutModal
          cartItems={cartItems}
          onClose={() => setIsCheckoutOpen(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      {/* Account / VIP User Profile Modal */}
      {isAccountOpen && (
        <AccountModal
          onClose={() => setIsAccountOpen(false)}
          rentalsCount={purchasedMovies.length}
          wishlistCount={wishlistIds.size}
        />
      )}

      {/* Mobile Side Menu */}
      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedMovie(null);
        }}
        cartCount={cartItems.length}
      />
    </div>
  );
}
