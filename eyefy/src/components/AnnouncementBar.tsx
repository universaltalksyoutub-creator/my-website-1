import React from 'react';
import { X } from 'lucide-react';

interface AnnouncementBarProps {
  visible: boolean;
  onDismiss: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ visible, onDismiss }) => {
  if (!visible) return null;

  return (
    <div className="bg-[#B69A68] text-[#111111] h-[26px] px-4 flex items-center justify-center relative border-b border-[#9F8352]/40">
      <p className="text-[10px] tracking-[0.2em] uppercase font-medium whitespace-nowrap truncate">
        COMPLIMENTARY SHIPPING ON ALL ORDERS
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss announcement"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#111111]/80 hover:text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#111111]"
      >
        <X className="w-3 h-3" strokeWidth={1.6} />
      </button>
    </div>
  );
};
