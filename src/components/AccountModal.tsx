import React from 'react';

interface AccountModalProps {
  onClose: () => void;
  rentalsCount: number;
  wishlistCount: number;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  onClose,
  rentalsCount,
  wishlistCount,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#1c1b1b] border border-[#544434]/50 rounded-2xl p-6 max-w-md w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#dac2ae] hover:text-white"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-[#ff9f1c]/20 border-2 border-[#ff9f1c] flex items-center justify-center text-[#ffc68b]">
            <span className="material-symbols-outlined text-3xl">account_circle</span>
          </div>
          <div>
            <h3 className="font-['Montserrat'] font-bold text-lg text-[#e5e2e1]">Cinephile VIP</h3>
            <p className="font-['DM Sans'] text-xs text-[#dac2ae]">siorwengshan@cinemix.com</p>
            <span className="inline-block mt-1 text-[10px] bg-[#ff9f1c] text-black font-bold px-2 py-0.5 rounded-full">
              PRO MEMBER
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-[#201f1f] p-3 rounded-xl border border-[#2a2a2a] text-center">
            <span className="block font-['Montserrat'] font-bold text-xl text-[#ffc68b]">
              {rentalsCount}
            </span>
            <span className="font-['DM Sans'] text-xs text-[#dac2ae]">My Movies</span>
          </div>
          <div className="bg-[#201f1f] p-3 rounded-xl border border-[#2a2a2a] text-center">
            <span className="block font-['Montserrat'] font-bold text-xl text-[#ffc68b]">
              {wishlistCount}
            </span>
            <span className="font-['DM Sans'] text-xs text-[#dac2ae]">Saved Titles</span>
          </div>
        </div>

        <div className="space-y-2 border-t border-[#353534] pt-4 font-['DM Sans'] text-sm">
          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#201f1f] cursor-pointer text-[#e5e2e1]">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffc68b]">hd</span> Audio & Video Quality
            </span>
            <span className="text-xs text-[#dac2ae]">4K HDR Dolby</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#201f1f] cursor-pointer text-[#e5e2e1]">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffc68b]">download_for_offline</span> Downloads
            </span>
            <span className="text-xs text-[#dac2ae]">High Quality</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#201f1f] cursor-pointer text-[#e5e2e1]">
            <span className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#ffc68b]">settings</span> Account Settings
            </span>
            <span className="material-symbols-outlined text-sm text-[#dac2ae]">chevron_right</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] font-['DM Sans'] font-semibold text-xs py-3 rounded-xl transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};
