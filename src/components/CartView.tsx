import React from 'react';
import { CartItem } from '../types';

interface CartViewProps {
  cartItems: CartItem[];
  onRemoveFromCart: (movieId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: () => void;
  onBrowseMovies: () => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cartItems,
  onRemoveFromCart,
  onPlaceOrder,
  onBrowseMovies,
}) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.movie.price, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 text-center animate-fadeIn">
        <div className="w-20 h-20 rounded-full bg-[#201f1f] flex items-center justify-center mb-4 border border-[#544434]/40">
          <span className="material-symbols-outlined text-4xl text-[#ffc68b]">shopping_cart</span>
        </div>
        <h2 className="font-['Montserrat'] text-2xl font-bold text-[#e5e2e1] mb-2">Your Cart is Empty</h2>
        <p className="font-['DM Sans'] text-[#dac2ae] text-sm max-w-md mb-6">
          Explore our collection of cinematic blockbusters, sci-fi epics, and award-winning dramas to rent or buy.
        </p>
        <button
          onClick={onBrowseMovies}
          className="bg-[#ff9f1c] text-black font-['DM Sans'] font-bold text-sm px-8 py-3 rounded-xl hover:bg-[#ffb86b] transition-all bloom-effect cursor-pointer"
        >
          Explore Movies
        </button>
      </div>
    );
  }

  return (
    <main className="px-4 md:px-12 py-8 max-w-4xl mx-auto w-full min-h-[75vh] pb-32 pt-20 animate-fadeIn">
      <h2 className="font-['Montserrat'] text-2xl md:text-3xl font-bold mb-6 text-[#e5e2e1]">Your Cart</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Cart Items List */}
        <div className="md:col-span-2 flex flex-col gap-4">
          {cartItems.map(({ movie }) => (
            <div
              key={movie.id}
              className="flex items-center gap-4 bg-[#1c1b1b]/80 backdrop-blur-xl p-3 md:p-4 rounded-xl border border-[#2a2a2a] relative overflow-hidden group hover:border-[#544434] transition-colors"
            >
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-20 h-28 md:w-24 md:h-36 object-cover rounded-lg shrink-0"
              />

              <div className="flex-grow flex flex-col justify-between self-stretch py-1">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-['Montserrat'] font-semibold text-base md:text-lg text-[#e5e2e1]">
                      {movie.title}
                    </h3>
                    <p className="font-['DM Sans'] text-xs md:text-sm text-[#dac2ae]">
                      {movie.genre.join(', ')} • {movie.maturityRating}
                    </p>
                  </div>
                  <p className="font-['Montserrat'] font-bold text-base md:text-lg text-[#ffc68b]">
                    ${movie.price.toFixed(2)}
                  </p>
                </div>

                <div className="mt-auto pt-2 flex justify-end">
                  <button
                    onClick={() => onRemoveFromCart(movie.id)}
                    className="text-[#dac2ae] hover:text-[#ffb4ab] transition-colors flex items-center gap-1 font-['DM Sans'] text-xs uppercase tracking-wider cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Box */}
        <div className="md:col-span-1">
          <div className="bg-[#2a2a2a]/50 backdrop-blur-md p-5 rounded-xl border border-[#353534] sticky top-24">
            <h3 className="font-['Montserrat'] text-lg font-bold mb-4 text-[#e5e2e1]">Order Summary</h3>

            <div className="flex justify-between font-['DM Sans'] text-sm text-[#dac2ae] mb-2">
              <span>Subtotal ({cartItems.length} items)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between font-['DM Sans'] text-sm text-[#dac2ae] mb-4 pb-4 border-b border-[#353534]">
              <span>Taxes (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between font-['Montserrat'] text-xl font-bold text-[#e5e2e1] mb-6">
              <span>Total</span>
              <span className="text-[#ffc68b]">${total.toFixed(2)}</span>
            </div>

            <button
              onClick={onPlaceOrder}
              className="w-full bg-[#ff9f1c] text-[#683c00] font-['DM Sans'] font-bold text-sm py-3.5 rounded-xl hover:bg-[#ffb86b] transition-all bloom-effect flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              Place Order
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
