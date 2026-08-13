import React from 'react';
import { ActiveTab } from '../types';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartCount: number;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  cartCount,
}) => {
  if (!isOpen) return null;

  const handleNav = (tab: ActiveTab) => {
    setActiveTab(tab);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex animate-fadeIn md:hidden">
      <div className="w-4/5 max-w-xs bg-[#131313] h-full border-r border-[#2a2a2a] p-6 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center mb-8">
            <span className="font-['Montserrat'] font-bold text-2xl text-[#ffc68b] tracking-tighter">
              Cinemix
            </span>
            <button onClick={onClose} className="text-[#dac2ae] hover:text-white">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <nav className="space-y-4 font-['DM Sans'] text-base">
            <button
              onClick={() => handleNav('home')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${
                activeTab === 'home'
                  ? 'bg-[#ff9f1c]/10 text-[#ff9f1c] font-bold'
                  : 'text-[#e5e2e1] hover:bg-[#1c1b1b]'
              }`}
            >
              <span className="material-symbols-outlined">home</span>
              Home
            </button>

            <button
              onClick={() => handleNav('search')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${
                activeTab === 'search'
                  ? 'bg-[#ff9f1c]/10 text-[#ff9f1c] font-bold'
                  : 'text-[#e5e2e1] hover:bg-[#1c1b1b]'
              }`}
            >
              <span className="material-symbols-outlined">search</span>
              Search & Discover
            </button>

            <button
              onClick={() => handleNav('library')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${
                activeTab === 'library'
                  ? 'bg-[#ff9f1c]/10 text-[#ff9f1c] font-bold'
                  : 'text-[#e5e2e1] hover:bg-[#1c1b1b]'
              }`}
            >
              <span className="material-symbols-outlined">video_library</span>
              My Library
            </button>

            <button
              onClick={() => handleNav('cart')}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${
                activeTab === 'cart'
                  ? 'bg-[#ff9f1c]/10 text-[#ff9f1c] font-bold'
                  : 'text-[#e5e2e1] hover:bg-[#1c1b1b]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined">shopping_cart</span>
                Cart
              </div>
              {cartCount > 0 && (
                <span className="bg-[#ff9f1c] text-black font-bold text-xs px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="pt-6 border-t border-[#2a2a2a] text-xs text-[#dac2ae]">
          <p>© 2026 Cinemix Inc.</p>
          <p className="mt-1 text-[10px]">Ultra HD 4K Cinematic Experience</p>
        </div>
      </div>

      <div className="flex-1" onClick={onClose} />
    </div>
  );
};
