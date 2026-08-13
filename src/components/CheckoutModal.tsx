import React, { useState } from 'react';
import { CartItem, Movie } from '../types';

interface CheckoutModalProps {
  cartItems: CartItem[];
  onClose: () => void;
  onSuccess: (purchasedMovies: Movie[]) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  cartItems,
  onClose,
  onSuccess,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'google'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.movie.price, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
    }, 1500);
  };

  const handleFinish = () => {
    onSuccess(cartItems.map((i) => i.movie));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#1c1b1b] border border-[#544434]/50 rounded-2xl p-6 max-w-lg w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#dac2ae] hover:text-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {!isCompleted ? (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-[#ff9f1c] text-2xl">lock</span>
              <h3 className="font-['Montserrat'] font-bold text-xl text-[#e5e2e1]">Checkout</h3>
            </div>

            <div className="space-y-4 mb-6">
              {/* Order Items Preview */}
              <div className="bg-[#201f1f] p-3 rounded-xl max-h-36 overflow-y-auto space-y-2 border border-[#2a2a2a]">
                {cartItems.map(({ movie }) => (
                  <div key={movie.id} className="flex justify-between items-center text-xs">
                    <span className="font-['DM Sans'] font-medium text-[#e5e2e1] truncate max-w-[200px]">
                      {movie.title}
                    </span>
                    <span className="font-['DM Sans'] font-semibold text-[#ffc68b]">
                      ${movie.price.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block font-['DM Sans'] text-xs font-semibold text-[#dac2ae] mb-2 uppercase">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 font-['DM Sans'] text-xs transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#ff9f1c]/10 border-[#ff9f1c] text-[#ff9f1c] font-bold'
                        : 'bg-[#201f1f] border-[#353534] text-[#dac2ae]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">credit_card</span>
                    Credit Card
                  </button>

                  <button
                    onClick={() => setPaymentMethod('apple')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 font-['DM Sans'] text-xs transition-all cursor-pointer ${
                      paymentMethod === 'apple'
                        ? 'bg-[#ff9f1c]/10 border-[#ff9f1c] text-[#ff9f1c] font-bold'
                        : 'bg-[#201f1f] border-[#353534] text-[#dac2ae]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">phone_iphone</span>
                    Apple Pay
                  </button>

                  <button
                    onClick={() => setPaymentMethod('google')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 font-['DM Sans'] text-xs transition-all cursor-pointer ${
                      paymentMethod === 'google'
                        ? 'bg-[#ff9f1c]/10 border-[#ff9f1c] text-[#ff9f1c] font-bold'
                        : 'bg-[#201f1f] border-[#353534] text-[#dac2ae]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">account_balance_wallet</span>
                    Google Pay
                  </button>
                </div>
              </div>

              {/* Total Calculation */}
              <div className="bg-[#201f1f] p-4 rounded-xl space-y-1.5 font-['DM Sans'] text-xs border border-[#2a2a2a]">
                <div className="flex justify-between text-[#dac2ae]">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#dac2ae]">
                  <span>Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-['Montserrat'] font-bold text-sm text-[#e5e2e1] pt-2 border-t border-[#353534]">
                  <span>Total Due</span>
                  <span className="text-[#ff9f1c]">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handlePay}
              disabled={isProcessing}
              className="w-full bg-[#ff9f1c] text-[#683c00] font-['DM Sans'] font-bold text-sm py-3.5 rounded-xl hover:bg-[#ffb86b] transition-all bloom-effect flex items-center justify-center gap-2 cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <span className="material-symbols-outlined animate-spin">sync</span>
                  Processing Payment...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">verified</span>
                  Pay ${total.toFixed(2)}
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#ff9f1c]/20 text-[#ff9f1c] flex items-center justify-center mx-auto bloom-effect">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>

            <h3 className="font-['Montserrat'] font-bold text-2xl text-[#e5e2e1]">
              Order Confirmed!
            </h3>

            <p className="font-['DM Sans'] text-sm text-[#dac2ae]">
              Thank you for your purchase. Your movies have been added to your Cinemix Library in 4K HDR.
            </p>

            <button
              onClick={handleFinish}
              className="bg-[#ff9f1c] text-black font-['DM Sans'] font-bold text-sm px-8 py-3 rounded-xl hover:bg-[#ffb86b] transition-all bloom-effect cursor-pointer w-full mt-4"
            >
              Go to My Library
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
