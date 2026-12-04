import React, { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { ProductVisual } from './EyewearStudioRender';

export interface CartItem {
  productId: string;
  colorwayName: string;
  quantity: number;
}

export interface ReservationConfirmation {
  reference: string;
  customerName: string;
  customerEmail: string;
  shippingCity: string;
  subtotal: number;
  createdAt: string;
  items: { productId: string; name: string; colorway: string; quantity: number; unitPrice: number }[];
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, colorwayName: string, delta: number) => void;
  onRemoveItem: (productId: string, colorwayName: string) => void;
  onClearCart: () => void;
  onReservationCreated: (res: ReservationConfirmation) => void;
  onSelectProduct: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onReservationCreated,
  onSelectProduct,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingCity, setShippingCity] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<ReservationConfirmation | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const enrichedItems = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const colorway =
        product.colorways.find((c) => c.name === item.colorwayName) ?? product.colorways[0];
      return { ...item, product, colorway };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const subtotal = enrichedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleSubmitReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim() || !customerEmail.trim() || !shippingCity.trim()) {
      setErrorMsg('Please complete all client dispatch fields.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          shippingCity: shippingCity.trim(),
          items: enrichedItems.map((i) => ({
            productId: i.productId,
            colorway: i.colorwayName,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Could not record reservation.');
        setSubmitting(false);
        return;
      }

      setConfirmation(data.reservation);
      onReservationCreated(data.reservation);
      onClearCart();
      setStep('confirmed');
    } catch {
      setErrorMsg('Unable to reach server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setStep('bag');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={resetAndClose} />

      <aside className="relative z-10 w-full max-w-md bg-[#F7F1E9] text-[#111111] h-full flex flex-col border-l border-[#E5DBCF] shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 h-[64px] border-b border-[#E5DBCF] flex items-center justify-between bg-[#F5EEE5]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#B69A68]" strokeWidth={1.5} />
            <h2 className="font-serif text-[20px] tracking-[0.1em] uppercase font-normal">
              {step === 'bag'
                ? 'SHOPPING BAG'
                : step === 'checkout'
                ? 'BOUTIQUE RESERVATION'
                : 'RESERVATION CONFIRMED'}
            </h2>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close shopping bag"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#111111] hover:text-[#B69A68]"
          >
            <X className="w-5 h-5" strokeWidth={1.4} />
          </button>
        </div>

        {/* Complimentary Shipping Notice */}
        {step === 'bag' && enrichedItems.length > 0 && (
          <div className="px-6 py-2.5 bg-[#F0E8DE] border-b border-[#E5DBCF] text-[10px] tracking-[0.18em] uppercase text-[#777067] text-center">
            Complimentary insured courier shipping unlocked
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' && confirmation ? (
            <div className="space-y-6">
              <div className="p-5 bg-[#F5EEE5] border border-[#D6C2A0] text-center">
                <CheckCircle2 className="w-8 h-8 text-[#B69A68] mx-auto mb-3" strokeWidth={1.3} />
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A68]">
                  REFERENCE {confirmation.reference}
                </p>
                <h3 className="font-serif text-[24px] text-[#111111] mt-1 font-normal">
                  Frame Reservation Recorded
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-[#777067]">
                  Thank you, {confirmation.customerName}. This is a demonstration boutique
                  reservation—no payment card has been charged.
                </p>
              </div>

              <div className="border-t border-[#E5DBCF] pt-4 space-y-2.5 text-[12px]">
                {confirmation.items.map((item) => (
                  <div key={`${item.productId}-${item.colorway}`} className="flex justify-between">
                    <div>
                      <p className="text-[#111111] font-medium">{item.name}</p>
                      <p className="text-[#777067] text-[11px]">
                        {item.colorway} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="tabular-nums text-[#111111]">
                      ${item.unitPrice * item.quantity}
                    </p>
                  </div>
                ))}
                <div className="pt-3 border-t border-[#E5DBCF] flex justify-between font-medium">
                  <span>Reserved Total</span>
                  <span className="tabular-nums">${confirmation.subtotal}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full min-h-[46px] bg-[#111111] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#2A2A2A] transition-colors"
              >
                CONTINUE BROWSING
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form onSubmit={handleSubmitReservation} className="space-y-5">
              <div className="p-4 bg-[#F5EEE5] border border-[#E5DBCF] text-[12px] leading-relaxed text-[#777067]">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#B69A68] mb-1">
                  DEMONSTRATION CHECKOUT NOTICE
                </p>
                Online payment processing is not connected in this preview. Submitting reserves your
                selected frames under a demonstration boutique reference without any charge.
              </div>

              <div>
                <label
                  htmlFor="res-name"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#777067] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Camille Laurent"
                  className="w-full min-h-[44px] px-3.5 bg-[#F5EEE5] border border-[#D6C2A0] text-[13px] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label
                  htmlFor="res-email"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#777067] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="res-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="camille@example.com"
                  className="w-full min-h-[44px] px-3.5 bg-[#F5EEE5] border border-[#D6C2A0] text-[13px] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label
                  htmlFor="res-city"
                  className="block text-[10px] tracking-[0.18em] uppercase text-[#777067] mb-1.5"
                >
                  City &amp; Country
                </label>
                <input
                  id="res-city"
                  type="text"
                  required
                  value={shippingCity}
                  onChange={(e) => setShippingCity(e.target.value)}
                  placeholder="Paris, France"
                  className="w-full min-h-[44px] px-3.5 bg-[#F5EEE5] border border-[#D6C2A0] text-[13px] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="pt-3 border-t border-[#E5DBCF] flex justify-between text-[13px]">
                <span className="text-[#777067]">Reservation Subtotal</span>
                <span className="font-medium tabular-nums">${subtotal}</span>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2 text-[12px] text-[#8C2D19]">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.6} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[46px] bg-[#B69A68] hover:bg-[#C6AA79] text-[#111111] text-[11px] tracking-[0.2em] uppercase font-medium transition-colors disabled:opacity-60"
                >
                  {submitting ? 'RECORDING RESERVATION...' : 'CONFIRM BOUTIQUE RESERVATION'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="w-full min-h-[42px] border border-[#D6C2A0] text-[10px] tracking-[0.18em] uppercase text-[#111111] hover:border-[#111111]"
                >
                  BACK TO SHOPPING BAG
                </button>
              </div>
            </form>
          ) : enrichedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-8 h-8 text-[#B69A68] mb-3" strokeWidth={1.2} />
              <p className="font-serif text-[22px] text-[#111111]">Your shopping bag is empty</p>
              <p className="mt-2 text-[13px] text-[#777067] max-w-xs">
                Explore our Italian acetate sunglasses and titanium optical silhouettes to begin.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 min-h-[44px] px-7 bg-[#111111] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#2A2A2A] transition-colors"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E5DBCF]">
              {enrichedItems.map((item) => (
                <div
                  key={`${item.productId}-${item.colorwayName}`}
                  className="py-5 first:pt-0 flex gap-4"
                >
                  <button
                    type="button"
                    onClick={() => {
                      resetAndClose();
                      onSelectProduct(item.product.id);
                    }}
                    className="w-24 h-20 bg-[#F5EEE5] border border-[#E5DBCF] shrink-0 overflow-hidden"
                  >
                    <ProductVisual
                      name={item.product.name}
                      silhouette={item.product.silhouette}
                      colorway={item.colorway}
                      primaryPhoto={item.product.primaryPhoto}
                      usePhoto={
                        item.colorwayName === item.product.colorways[0].name &&
                        Boolean(item.product.primaryPhoto)
                      }
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            resetAndClose();
                            onSelectProduct(item.product.id);
                          }}
                          className="text-[12px] tracking-[0.14em] uppercase text-[#111111] hover:text-[#B69A68] font-medium text-left"
                        >
                          {item.product.name}
                        </button>
                        <p className="text-[11px] text-[#777067] mt-0.5 truncate">
                          {item.colorwayName}
                        </p>
                      </div>
                      <p className="text-[12px] text-[#111111] tabular-nums shrink-0">
                        ${item.product.price * item.quantity}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#D6C2A0] bg-[#F5EEE5]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.colorwayName, -1)
                          }
                          aria-label={`Decrease quantity for ${item.product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#111111] hover:bg-[#EAE0D2]"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                        <span className="w-8 text-center text-[12px] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.colorwayName, 1)
                          }
                          aria-label={`Increase quantity for ${item.product.name}`}
                          className="w-8 h-8 flex items-center justify-center text-[#111111] hover:bg-[#EAE0D2]"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.colorwayName)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[10px] tracking-[0.14em] uppercase text-[#777067] hover:text-[#8C2D19] inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Subtotal & Checkout CTA */}
        {step === 'bag' && enrichedItems.length > 0 && (
          <div className="p-6 border-t border-[#E5DBCF] bg-[#F5EEE5] space-y-4">
            <div className="flex items-center justify-between text-[13px]">
              <span className="uppercase tracking-[0.16em] text-[11px] text-[#777067]">
                Subtotal
              </span>
              <span className="text-[16px] font-medium tabular-nums text-[#111111]">
                ${subtotal}
              </span>
            </div>
            <p className="text-[11px] text-[#777067]">
              Complimentary worldwide courier shipping &amp; structured presentation case included.
            </p>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full min-h-[46px] bg-[#111111] hover:bg-[#2A2A2A] text-white text-[11px] tracking-[0.2em] uppercase font-medium transition-colors"
              >
                CONTINUE TO CHECKOUT
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-2 text-[10px] tracking-[0.18em] uppercase text-[#777067] hover:text-[#111111]"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
