import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Youtube, Instagram, Mail, Phone, Maximize2, X } from 'lucide-react';
import { NavTarget } from './Header';

interface FooterProps {
  onNavigate: (target: NavTarget) => void;
  onScrollToCommunity: () => void;
  onOpenMerchantVerify?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenMerchantVerify }) => {
  const [openSection, setOpenSection] = useState<string | null>('explore');
  const [isVideoMaximized, setIsVideoMaximized] = useState(false);
  const inlineVideoRef = useRef<HTMLVideoElement | null>(null);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const toggleSection = (key: string) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  useEffect(() => {
    if (!isVideoMaximized) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsVideoMaximized(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isVideoMaximized]);

  const handleMaximizeVideo = () => {
    if (inlineVideoRef.current && !inlineVideoRef.current.paused) {
      inlineVideoRef.current.pause();
    }
    setIsVideoMaximized(true);
  };

  const handleNativeFullscreen = () => {
    const target = modalVideoRef.current;
    if (target && typeof target.requestFullscreen === 'function') {
      target.requestFullscreen().catch(() => {
        // Theater modal remains open as fallback inside constrained iframes
      });
    }
  };

  const columns: {
    key: string;
    title: string;
    links: { label: string; target: NavTarget }[];
  }[] = [
    {
      key: 'explore',
      title: 'EXPLORE',
      links: [],
    },
    {
      key: 'care',
      title: 'CUSTOMER CARE',
      links: [],
    },
    {
      key: 'about',
      title: 'ABOUT',
      links: [],
    },
  ];

  return (
    <footer className="bg-[#111111] text-white">
      {/* Service Benefits Row */}
      <div className="border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Mail className="w-4 h-4 text-[#B69A68] shrink-0" strokeWidth={1.3} />
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-white">
                Business Gmail
              </p>
              <a
                href="mailto:eyefyseebeyondblur@gmail.com"
                className="block text-[11px] text-white/75 hover:text-[#D6C2A0] underline-offset-4 hover:underline transition-colors mt-0.5"
              >
                eyefyseebeyondblur@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Instagram className="w-4 h-4 text-[#B69A68] shrink-0" strokeWidth={1.3} />
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-white">
                Instagram
              </p>
              <p className="text-[11px] text-white/70 mt-0.5">
                @eyefy.official
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Youtube className="w-4 h-4 text-[#B69A68] shrink-0" strokeWidth={1.3} />
            <div>
              <p className="text-[11px] tracking-[0.18em] uppercase text-white">
                YouTube
              </p>
              <p className="text-[11px] text-white/70 mt-0.5">
                EYEFY Channel
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-7 lg:py-9">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="md:col-span-3 space-y-2.5">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'home' })}
              className="font-serif text-[22px] tracking-[0.26em] uppercase text-white hover:text-[#D6C2A0] transition-colors"
            >
              EYEFY
            </button>
            <p className="text-[12px] leading-relaxed text-white/65 max-w-xs">
              See Beyond the Blur. An online vision platform that lets you test your eyes online from
              home with guided visual clarity checks and personalized optical insights.
            </p>
          </div>

          {/* Columns 2, 3, 4 — Desktop Columns / Mobile Accordions */}
          <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-8 divide-y divide-white/10 md:divide-y-0 border-t border-white/10 md:border-t-0">
            {columns.map((col) => {
              const isOpen = openSection === col.key;
              return (
                <div key={col.key} className="py-2.5 md:py-0">
                  {/* Mobile Accordion Button */}
                  <button
                    type="button"
                    onClick={() => toggleSection(col.key)}
                    aria-expanded={isOpen}
                    className="md:hidden w-full min-h-[40px] flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#D6C2A0]"
                  >
                    <span>{col.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>

                  {/* Desktop Heading */}
                  <h3 className="hidden md:block font-sans text-[11px] tracking-[0.2em] uppercase text-[#D6C2A0] mb-3 font-medium">
                    {col.title}
                  </h3>

                  {col.key === 'explore' && (
                    <div
                      className={`pb-4 md:pb-0 ${
                        isOpen ? 'block pt-2' : 'hidden md:block'
                      }`}
                    >
                      <div className="w-full max-w-[300px] border border-white/15 bg-[#0F1D3D] overflow-hidden shadow-md">
                        <div className="relative aspect-[4/3]">
                          <video
                            ref={inlineVideoRef}
                            src="/assets/eyefy_blind_spot_guide.mp4"
                            controls
                            playsInline
                            preload="metadata"
                            aria-label="EYEFY 10-second blind spot eye test guide"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={handleMaximizeVideo}
                            aria-label="Maximize video"
                            title="Maximize video"
                            className="absolute top-2 right-2 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#111111]/85 hover:bg-[#111111] text-white border border-white/25 text-[10px] tracking-[0.14em] uppercase transition-colors backdrop-blur-sm"
                          >
                            <Maximize2 className="w-3 h-3 text-[#D6C2A0]" strokeWidth={1.7} />
                            <span>Maximize</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {col.key === 'care' && (
                    <div
                      className={`pb-4 md:pb-0 space-y-3.5 ${
                        isOpen ? 'block pt-2' : 'hidden md:block'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <Mail className="w-4 h-4 text-[#B69A68] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div className="min-w-0">
                          <p className="text-[10px] tracking-[0.16em] uppercase text-white/50">
                            Gmail Support
                          </p>
                          <a
                            href="mailto:eyefyseebeyondblur@gmail.com"
                            className="block text-[12px] text-white/85 hover:text-[#D6C2A0] transition-colors break-all mt-0.5"
                          >
                            eyefyseebeyondblur@gmail.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Phone className="w-4 h-4 text-[#B69A68] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <div>
                          <p className="text-[10px] tracking-[0.16em] uppercase text-white/50">
                            Phone Number
                          </p>
                          <a
                            href="tel:807733XXXX"
                            className="block text-[12px] text-white/85 hover:text-[#D6C2A0] transition-colors tabular-nums tracking-wide mt-0.5"
                          >
                            807733XXXX
                          </a>
                        </div>
                      </div>

                      <p className="text-[11px] leading-relaxed text-white/55 pt-1">
                        Reach out for vision test assistance, frame guidance, or general inquiries.
                      </p>
                    </div>
                  )}

                  {col.key === 'about' && (
                    <div
                      className={`pb-3 md:pb-0 ${
                        isOpen ? 'block pt-2' : 'hidden md:block'
                      }`}
                    >
                      <p className="text-[12px] leading-relaxed text-white/75">
                        <span className="text-[#D6C2A0] font-medium">Our Story:</span> EYEFY was
                        founded to make preliminary eye clarity checks effortless from home—uniting
                        optical precision with calm digital guidance before your clinic visit.
                      </p>
                    </div>
                  )}

                  {col.links.length > 0 && (
                    <ul
                      className={`space-y-2.5 pb-3 md:pb-0 ${
                        isOpen ? 'block pt-2' : 'hidden md:block'
                      }`}
                    >
                      {col.links.map((lnk) => (
                        <li key={lnk.label}>
                          <button
                            type="button"
                            onClick={() => onNavigate(lnk.target)}
                            className="text-[12px] text-white/75 hover:text-white transition-colors py-1 md:py-0 text-left"
                          >
                            {lnk.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0B0B0B]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase text-white/55">
          <p>© {new Date().getFullYear()} EYEFY. ALL RIGHTS RESERVED.</p>
          {onOpenMerchantVerify && (
            <button
              type="button"
              onClick={onOpenMerchantVerify}
              className="text-white/55 hover:text-[#D6C2A0] transition-colors tracking-[0.16em] uppercase"
            >
              Merchant Verification
            </button>
          )}
        </div>
      </div>

      {/* Maximized Video Theater Modal */}
      {isVideoMaximized && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="EYEFY Blind Spot Video Guide"
          onClick={() => setIsVideoMaximized(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#0F1D3D] border border-white/20 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#111111] border-b border-white/10">
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#D6C2A0]">
                EYEFY · Blind Spot Vision Guide
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleNativeFullscreen}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/20 text-[10px] tracking-[0.14em] uppercase text-white/85 hover:text-white hover:border-white/40 transition-colors"
                >
                  <Maximize2 className="w-3 h-3 text-[#D6C2A0]" strokeWidth={1.6} />
                  <span>Full Screen</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsVideoMaximized(false)}
                  aria-label="Close maximized video"
                  className="p-1.5 text-white/75 hover:text-white border border-white/15 hover:border-white/35 transition-colors"
                >
                  <X className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>
            <div className="aspect-[4/3] w-full bg-[#0F1D3D]">
              <video
                ref={modalVideoRef}
                src="/assets/eyefy_blind_spot_guide.mp4"
                controls
                autoPlay
                playsInline
                aria-label="EYEFY 10-second blind spot eye test guide"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
