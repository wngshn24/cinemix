import React from 'react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0e0e0e]/95 backdrop-blur-xl border-t border-[#353534]/50 px-6 py-2.5 flex items-center justify-around">
      <button
        onClick={() => setActiveTab('home')}
        className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
          activeTab === 'home' ? 'text-[#ff9f1c]' : 'text-[#dac2ae] hover:text-white'
        }`}
      >
        <span className="material-symbols-outlined text-2xl">home</span>
        <span className="font-['DM Sans'] text-[10px] font-medium">Home</span>
      </button>

      <button
        onClick={() => setActiveTab('search')}
        className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
          activeTab === 'search' ? 'text-[#ff9f1c]' : 'text-[#dac2ae] hover:text-white'
        }`}
      >
        <span className="material-symbols-outlined text-2xl">explore</span>
        <span className="font-['DM Sans'] text-[10px] font-medium">Discover</span>
      </button>

      <button
        onClick={() => setActiveTab('library')}
        className={`flex flex-col items-center gap-1 transition-colors cursor-pointer ${
          activeTab === 'library' ? 'text-[#ff9f1c]' : 'text-[#dac2ae] hover:text-white'
        }`}
      >
        <span className="material-symbols-outlined text-2xl">video_library</span>
        <span className="font-['DM Sans'] text-[10px] font-medium">Library</span>
      </button>

      <button
        onClick={() => setActiveTab('cart')}
        className={`flex flex-col items-center gap-1 relative transition-colors cursor-pointer ${
          activeTab === 'cart' ? 'text-[#ff9f1c]' : 'text-[#dac2ae] hover:text-white'
        }`}
      >
        <div className="relative">
          <span className="material-symbols-outlined text-2xl">shopping_cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-[#ff9f1c] text-[#683c00] font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span className="font-['DM Sans'] text-[10px] font-medium">Cart</span>
      </button>
    </nav>
  );
};
