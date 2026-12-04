import React, { useEffect } from 'react';
import { ArrowLeft, User, ShieldCheck } from 'lucide-react';
import { INFO_PAGES } from '../data/editorial';
import { ReservationConfirmation } from './CartDrawer';

interface InfoPageViewProps {
  pageId: string;
  onBack: () => void;
  onBrowseCatalog: () => void;
}

export const InfoPageView: React.FC<InfoPageViewProps> = ({
  pageId,
  onBack,
  onBrowseCatalog,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pageId]);

  const page = INFO_PAGES[pageId] ?? INFO_PAGES['our-story'];

  return (
    <section className="py-10 sm:py-16 bg-[#F7F1E9] min-h-[65vh]">
      <div className="max-w-[920px] mx-auto px-4 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#777067] hover:text-[#111111] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Back to Flagship</span>
        </button>

        <div className="bg-[#F5EEE5] border border-[#E5DBCF] p-7 sm:p-12">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68] mb-2">
            {page.kicker}
          </p>
          <h1 className="font-serif text-[32px] sm:text-[42px] text-[#111111] font-normal leading-tight">
            {page.title}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#777067]">{page.lead}</p>

          <div className="mt-8 pt-8 border-t border-[#E5DBCF] space-y-7">
            {page.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="font-serif text-[22px] text-[#111111] font-normal">
                  {sec.heading}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.75] text-[#777067]">{sec.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#E5DBCF] flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onBrowseCatalog}
              className="min-h-[44px] px-7 bg-[#111111] hover:bg-[#2A2A2A] text-white text-[11px] tracking-[0.2em] uppercase transition-colors"
            >
              EXPLORE THE COLLECTION
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface AccountDrawerProps {
  open: boolean;
  wishlistCount: number;
  cartCount: number;
  reservations: ReservationConfirmation[];
  onClose: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

export const AccountDrawer: React.FC<AccountDrawerProps> = ({
  open,
  wishlistCount,
  cartCount,
  reservations,
  onClose,
  onOpenWishlist,
  onOpenCart,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Client Atelier Account"
    >
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />

      <aside className="relative z-10 w-full max-w-md bg-[#F7F1E9] text-[#111111] h-full flex flex-col border-l border-[#E5DBCF] shadow-2xl">
        <div className="px-6 h-[64px] border-b border-[#E5DBCF] flex items-center justify-between bg-[#F5EEE5]">
          <div className="flex items-center gap-2.5">
            <User className="w-4 h-4 text-[#B69A68]" strokeWidth={1.5} />
            <h2 className="font-serif text-[20px] tracking-[0.1em] uppercase font-normal">
              CLIENT ATELIER
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account panel"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#111111] hover:text-[#B69A68]"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="p-5 bg-[#F5EEE5] border border-[#E5DBCF]">
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#B69A68]">
              PRIVATE CLIENT SESSION
            </p>
            <p className="mt-1.5 font-serif text-[22px] text-[#111111]">
              Guest Collector Profile
            </p>
            <p className="mt-1.5 text-[12px] text-[#777067] leading-relaxed">
              Your saved wishlist frames, shopping bag, and boutique reservations are preserved
              automatically in this browser.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenWishlist();
                }}
                className="p-3 bg-[#F7F1E9] border border-[#E5DBCF] hover:border-[#B69A68] text-left"
              >
                <span className="text-[10px] tracking-[0.16em] uppercase text-[#777067] block">
                  Wishlist
                </span>
                <span className="font-serif text-[20px] text-[#111111] tabular-nums">
                  {wishlistCount} Frames
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="p-3 bg-[#F7F1E9] border border-[#E5DBCF] hover:border-[#B69A68] text-left"
              >
                <span className="text-[10px] tracking-[0.16em] uppercase text-[#777067] block">
                  Shopping Bag
                </span>
                <span className="font-serif text-[20px] text-[#111111] tabular-nums">
                  {cartCount} Items
                </span>
              </button>
            </div>
          </div>

          {/* Reservation History */}
          <div>
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[#111111] mb-3 font-medium">
              BOUTIQUE RESERVATIONS
            </h3>
            {reservations.length === 0 ? (
              <div className="p-5 border border-[#E5DBCF] bg-[#F5EEE5] text-[12px] text-[#777067]">
                No boutique frame reservations recorded yet.
              </div>
            ) : (
              <div className="space-y-3">
                {reservations.map((res) => (
                  <div
                    key={res.reference}
                    className="p-4 border border-[#E5DBCF] bg-[#F5EEE5] text-[12px]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-[0.18em] uppercase text-[#B69A68] font-medium">
                        {res.reference}
                      </span>
                      <span className="tabular-nums font-medium">${res.subtotal}</span>
                    </div>
                    <p className="mt-1 text-[#111111]">
                      {res.items.map((i) => `${i.name} ×${i.quantity}`).join(', ')}
                    </p>
                    <p className="mt-1 text-[11px] text-[#777067]">
                      {res.shippingCity} · Demo Reservation
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 border border-[#E5DBCF] bg-[#F0E8DE] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#B69A68] shrink-0 mt-0.5" strokeWidth={1.3} />
            <div className="text-[12px] text-[#777067] leading-relaxed">
              <p className="text-[#111111] font-medium mb-0.5">Lifetime Atelier Care</p>
              All Maison Élora frames include complimentary ultrasonic cleaning, hinge tensioning,
              and protective travel cases.
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
