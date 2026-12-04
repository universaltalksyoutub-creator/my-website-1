import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import atelierBgImg from '../assets/images/hero_atelier_luxury_bg_1796057813601.jpg';
import glassesChassisImg from '../assets/images/hero_eyefy_macro_chassis.png';
import glassesArmLeftImg from '../assets/images/hero_eyefy_macro_arm_left.png';
import glassesArmRightImg from '../assets/images/hero_eyefy_macro_arm_right.png';

interface HeroSectionProps {
  onContinueTest?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContinueTest }) => {
  const prefersReducedMotion = useReducedMotion();
  const [frameOpen, setFrameOpen] = useState(false);
  const [scrollPhase, setScrollPhase] = useState<'open' | 'folded' | 'popped'>('open');
  const [animCycle, setAnimCycle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const lastScrollY = useRef(0);
  const settleTimer = useRef<number | null>(null);

  // Opening choreography when the website loads
  useEffect(() => {
    const t = window.setTimeout(() => {
      setFrameOpen(true);
      setScrollPhase('open');
    }, 80);
    return () => window.clearTimeout(t);
  }, []);

  // Scroll-reactive unfolding + zoom-in pop-out on scroll up
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (Math.abs(delta) > 3) {
        if (delta < 0) {
          setFrameOpen(true);
          setScrollPhase((prev) => {
            if (prev !== 'popped') {
              setAnimCycle((c) => c + 1);
            }
            return 'popped';
          });
        } else if (currentY > 24) {
          setScrollPhase('folded');
        }
        lastScrollY.current = currentY;
      }

      if (settleTimer.current !== null) {
        window.clearTimeout(settleTimer.current);
      }
      settleTimer.current = window.setTimeout(() => {
        if (window.scrollY <= 12) {
          setFrameOpen(true);
          setScrollPhase('open');
        }
      }, 700);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (settleTimer.current !== null) {
        window.clearTimeout(settleTimer.current);
      }
    };
  }, []);

  const isExpanded = prefersReducedMotion || (frameOpen && scrollPhase !== 'folded');
  const isPopped = !prefersReducedMotion && scrollPhase === 'popped';

  // Smooth zoom-in scale across open, scroll-up pop-out, and hover states
  const frameScale = prefersReducedMotion
    ? 1
    : isPopped
    ? isHovered
      ? 1.18
      : 1.15
    : isExpanded
    ? isHovered
      ? 1.11
      : 1.04
    : 0.9;

  const frameY = prefersReducedMotion
    ? 0
    : isPopped
    ? -16
    : isExpanded
    ? isHovered
      ? -8
      : 0
    : 12;

  return (
    <section
      aria-label="EYEFY Precision Optical Showcase"
      className="relative w-full overflow-hidden bg-[#EFE8DE] border-b border-[#E5DBCF]"
    >
      {/* Enhanced Editorial Parisian Atelier Background with Subtle Stoneware & Leather Case Accents */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
        <img
          src={atelierBgImg}
          alt=""
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-bottom"
        />
        {/* Gentle daylight scrim preserving organic texture while keeping headline contrast crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F7F1E9]/45 via-[#F7F1E9]/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 pb-[52px] sm:pt-14 sm:pb-[64px] lg:pt-16 lg:pb-[70px] min-h-[580px] sm:min-h-[660px] flex flex-col items-center justify-end text-center">
        {/* Synchronized Headline: Clears from soft blur into crisp editorial focus */}
        <motion.div
          key={`headline-${animCycle}`}
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 16, letterSpacing: '0.16em', filter: 'blur(5px)' }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : isPopped
              ? {
                  opacity: 1,
                  y: -8,
                  scale: 1.04,
                  letterSpacing: '0.09em',
                  filter: 'blur(0px)',
                }
              : isExpanded
              ? {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  letterSpacing: '0.08em',
                  filter: 'blur(0px)',
                }
              : {
                  opacity: 0.72,
                  y: 8,
                  scale: 0.97,
                  letterSpacing: '0.05em',
                  filter: 'blur(1.5px)',
                }
          }
          transition={{
            duration: 0.72,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="w-full max-w-[580px] mx-auto flex flex-col items-center"
        >
          <h1 className="font-serif text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.1] font-normal text-[#111111] uppercase">
            SEE BEYOND THE BLUR
          </h1>

          {/* Expanding Champagne Hairline Rule */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0.1, opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { scaleX: 1, opacity: 1 }
                : isExpanded
                ? { scaleX: 1, opacity: 1 }
                : { scaleX: 0.35, opacity: 0.4 }
            }
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 h-[1px] w-44 sm:w-60 bg-gradient-to-r from-transparent via-[#9F8354] to-transparent origin-center"
          />
        </motion.div>

        {/* Photorealistic Front-Only Macro Optical Frame Aligned Above the Travertine Ledge */}
        <div
          className="mt-6 sm:mt-10 w-full max-w-[440px] sm:max-w-[540px] flex flex-col items-center justify-center relative"
          style={{ perspective: '1200px' }}
        >
          {/* Main 3D Zoom & Unfolding Assembly (Front Orientation Only) */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.86, y: 22, rotateX: 9, filter: 'blur(3px)' }
            }
            animate={{
              opacity: isExpanded ? 1 : 0.92,
              scale: frameScale,
              y: frameY,
              rotateX: prefersReducedMotion ? 0 : isPopped ? -4 : isExpanded ? 0 : 7,
              rotateY: prefersReducedMotion ? 0 : isHovered ? -2.5 : 0,
              filter: prefersReducedMotion ? 'blur(0px)' : isExpanded ? 'blur(0px)' : 'blur(0.6px)',
            }}
            transition={{
              type: 'spring',
              stiffness: 185,
              damping: 20,
              mass: 0.9,
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => {
              setFrameOpen(true);
              setScrollPhase((prev) => (prev === 'popped' ? 'open' : 'popped'));
              setAnimCycle((c) => c + 1);
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full aspect-[1376/768] cursor-pointer select-none will-change-transform"
          >
            {/* Left Hinged Temple Arm (Natural Macro Photographic PNG Cutout) */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { rotateY: 82, opacity: 0.45 }}
              animate={
                prefersReducedMotion
                  ? { rotateY: 0, opacity: 1 }
                  : isExpanded
                  ? { rotateY: 0, opacity: 1 }
                  : { rotateY: 80, opacity: 0.45 }
              }
              transition={{
                type: 'spring',
                stiffness: 155,
                damping: 19,
                delay: isExpanded ? 0.08 : 0,
              }}
              style={{
                transformOrigin: '9.5% 32%',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0 pointer-events-none"
            >
              <img
                src={glassesArmLeftImg}
                alt=""
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Right Hinged Temple Arm (Natural Macro Photographic PNG Cutout) */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { rotateY: -82, opacity: 0.45 }}
              animate={
                prefersReducedMotion
                  ? { rotateY: 0, opacity: 1 }
                  : isExpanded
                  ? { rotateY: 0, opacity: 1 }
                  : { rotateY: -80, opacity: 0.45 }
              }
              transition={{
                type: 'spring',
                stiffness: 155,
                damping: 19,
                delay: isExpanded ? 0.08 : 0,
              }}
              style={{
                transformOrigin: '90.5% 32%',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0 pointer-events-none"
            >
              <img
                src={glassesArmRightImg}
                alt=""
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </motion.div>

            {/* Subtle Anti-Reflective Clear Glass Reflections Clipped Strictly Inside Lens Openings */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1376 768"
              className="absolute inset-0 w-full h-full pointer-events-none z-[5]"
            >
              <defs>
                <linearGradient id="lens-glass-tint" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.03" />
                  <stop offset="100%" stopColor="#E6EEF4" stopOpacity="0.09" />
                </linearGradient>
                <linearGradient id="lens-ar-sweep" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.42" />
                  <stop offset="56%" stopColor="#D6C2A0" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <clipPath id="photo-lens-l">
                  <path d="M168 205 C255 186 445 186 565 205 C598 214 612 246 604 295 L562 480 C545 544 495 572 395 572 C292 572 215 540 190 480 L152 290 C144 244 148 214 168 205 Z" />
                </clipPath>
                <clipPath id="photo-lens-r">
                  <path d="M1208 205 C1121 186 931 186 811 205 C778 214 764 246 772 295 L814 480 C831 544 881 572 981 572 C1084 572 1161 540 1186 480 L1224 290 C1232 244 1228 214 1208 205 Z" />
                </clipPath>
              </defs>

              <path
                d="M168 205 C255 186 445 186 565 205 C598 214 612 246 604 295 L562 480 C545 544 495 572 395 572 C292 572 215 540 190 480 L152 290 C144 244 148 214 168 205 Z"
                fill="url(#lens-glass-tint)"
              />
              <path
                d="M1208 205 C1121 186 931 186 811 205 C778 214 764 246 772 295 L814 480 C831 544 881 572 981 572 C1084 572 1161 540 1186 480 L1224 290 C1232 244 1228 214 1208 205 Z"
                fill="url(#lens-glass-tint)"
              />

              {!prefersReducedMotion && (
                <>
                  <g clipPath="url(#photo-lens-l)">
                    <motion.rect
                      key={`ar-l-${animCycle}`}
                      x="-220"
                      y="110"
                      width="175"
                      height="560"
                      transform="rotate(24 380 380)"
                      fill="url(#lens-ar-sweep)"
                      initial={{ x: -220 }}
                      animate={{ x: 740 }}
                      transition={{ duration: 0.9, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </g>
                  <g clipPath="url(#photo-lens-r)">
                    <motion.rect
                      key={`ar-r-${animCycle}`}
                      x="540"
                      y="110"
                      width="175"
                      height="560"
                      transform="rotate(24 995 380)"
                      fill="url(#lens-ar-sweep)"
                      initial={{ x: 540 }}
                      animate={{ x: 1420 }}
                      transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </g>
                </>
              )}
            </svg>

            {/* Macro Photorealistic Matte-Black Frame PNG Cutout (Zero White Background) */}
            <img
              src={glassesChassisImg}
              alt="Photorealistic matte-black rectangular optical glasses with clear anti-reflective lenses and brushed champagne-rose hinges"
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_14px_20px_rgba(17,17,17,0.18)] pointer-events-none"
            />
          </motion.div>

          {/* Grounded Contact Shadow Resting Directly on the Honed Travertine Ledge */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? { scaleX: 1, opacity: 0.28 }
                : isPopped
                ? { scaleX: 1.14, opacity: 0.16, y: 8 }
                : isExpanded
                ? { scaleX: isHovered ? 1.07 : 1, opacity: 0.26, y: 1 }
                : { scaleX: 0.86, opacity: 0.36, y: -3 }
            }
            transition={{ type: 'spring', stiffness: 190, damping: 22 }}
            className="-mt-6 sm:-mt-8 h-3.5 w-[74%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,17,14,0.46)_0%,rgba(20,17,14,0)_74%)] blur-[3px] pointer-events-none"
          />
        </div>

        {onContinueTest && (
          <button
            type="button"
            onClick={onContinueTest}
            className="mt-3 sm:mt-5 inline-flex items-center gap-2.5 px-7 py-2.5 bg-[#111111] text-[#F7F1E9] text-[11px] tracking-[0.22em] uppercase hover:bg-[#2A2622] transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B69A68]"
          >
            <span>CONTINUE THE TEST</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D6C2A0]" strokeWidth={1.6} />
          </button>
        )}
      </div>
    </section>
  );
};
