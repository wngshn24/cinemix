import React from 'react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartCount: number;
  onOpenAccountModal: () => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenAccountModal,
  onOpenMobileMenu,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#0e0e0e]/80 backdrop-blur-xl border-b border-[#353534]/40 px-4 md:px-12 py-3 flex items-center justify-between transition-all">
      {/* Brand Logo & Mobile Menu Toggle */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden text-[#dac2ae] hover:text-white p-1"
          aria-label="Open Navigation Menu"
        >
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>

        <div
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-[#ff9f1c] text-black flex items-center justify-center font-bold font-['Montserrat'] text-xl shadow-lg bloom-effect group-hover:scale-105 transition-transform">
            C
          </div>
          <span className="font-['Montserrat'] font-extrabold text-xl md:text-2xl text-[#e5e2e1] tracking-tight group-hover:text-[#ffc68b] transition-colors">
            CINEMIX
          </span>
        </div>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center gap-8 font-['DM Sans'] text-sm font-semibold">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 border-b-2 ${
            activeTab === 'home'
              ? 'text-[#ff9f1c] border-[#ff9f1c]'
              : 'text-[#dac2ae] hover:text-white border-transparent'
          }`}
        >
          <span className="material-symbols-outlined text-lg">home</span>
          Home
        </button>

        <button
          onClick={() => setActiveTab('search')}
          className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 border-b-2 ${
            activeTab === 'search'
              ? 'text-[#ff9f1c] border-[#ff9f1c]'
              : 'text-[#dac2ae] hover:text-white border-transparent'
          }`}
        >
          <span className="material-symbols-outlined text-lg">explore</span>
          Discover
        </button>

        <button
          onClick={() => setActiveTab('library')}
          className={`flex items-center gap-1.5 transition-colors cursor-pointer py-1 border-b-2 ${
            activeTab === 'library'
              ? 'text-[#ff9f1c] border-[#ff9f1c]'
              : 'text-[#dac2ae] hover:text-white border-transparent'
          }`}
        >
          <span className="material-symbols-outlined text-lg">video_library</span>
          My Library
        </button>
      </nav>

      {/* Right Controls: Cart & Profile */}
      <div className="flex items-center gap-3 md:gap-5">
        <button
          onClick={() => setActiveTab('cart')}
          className="relative p-2 text-[#dac2ae] hover:text-white transition-colors cursor-pointer rounded-full hover:bg-[#201f1f]"
          aria-label="Shopping Cart"
        >
          <span className="material-symbols-outlined text-2xl">shopping_cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#ff9f1c] text-[#683c00] font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0e0e0e]">
              {cartCount}
            </span>
          )}
        </button>

        <button
          onClick={onOpenAccountModal}
          className="flex items-center gap-2 p-1.5 rounded-full bg-[#1c1b1b] border border-[#353534] hover:border-[#ff9f1c] transition-all cursor-pointer"
        >
          <div className="w-7 h-7 rounded-full bg-[#ff9f1c]/20 text-[#ffc68b] flex items-center justify-center font-bold text-xs">
            VIP
          </div>
          <span className="hidden md:inline font-['DM Sans'] text-xs font-medium text-[#e5e2e1] pr-2">
            Account
          </span>
        </button>
      </div>
    </header>
  );
};
