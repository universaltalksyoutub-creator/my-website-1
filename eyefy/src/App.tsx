import React, { useEffect, useState } from 'react';
import {
  CollectionId,
  FaceShapeId,
  PRODUCTS,
  Product,
} from './data/catalog';
import { JournalArticle } from './data/editorial';
import { Header, NavTarget } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import {
  CatalogFilterMode,
  CatalogView,
  SortOption,
} from './components/CatalogView';
import { ProductDetailView } from './components/ProductDetailView';
import { QuickViewModal } from './components/QuickViewModal';
import {
  CartDrawer,
  CartItem,
  ReservationConfirmation,
} from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { FaceShapeGuideView } from './components/FaceShapeGuideView';
import { JournalView } from './components/JournalView';
import { AccountDrawer, InfoPageView } from './components/AccountInfoModal';
import { OnlineEyeTestView } from './components/OnlineEyeTestView';
import { EyeTestPaymentModal } from './components/EyeTestPaymentModal';
import { PhoneLoginModal } from './components/PhoneLoginModal';
import { MerchantVerificationModal } from './components/MerchantVerificationModal';
import { CreamShutter } from './components/CreamShutter';
import { EyefyValuesSection } from './components/EyefyValuesSection';
import { VisionWellnessHubSection } from './components/VisionWellnessHubSection';
import { OpticalDetailsSection } from './components/OpticalDetailsSection';

type AppView =
  | { name: 'home' }
  | { name: 'catalog' }
  | { name: 'product'; productId: string }
  | { name: 'journal'; article: JournalArticle | null }
  | { name: 'face-guide' }
  | { name: 'eye-test' }
  | { name: 'info'; pageId: string };

const STORAGE_CART_KEY = 'maison_elora_cart_v1';
const STORAGE_WISHLIST_KEY = 'maison_elora_wishlist_v1';
const STORAGE_RESERVATIONS_KEY = 'maison_elora_reservations_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  const [view, setView] = useState<AppView>({ name: 'home' });

  // Catalog state
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilterMode>('all');
  const [catalogCollection, setCatalogCollection] = useState<CollectionId | 'all'>('all');
  const [catalogFaceShape, setCatalogFaceShape] = useState<FaceShapeId | 'all'>('all');
  const [catalogSort, setCatalogSort] = useState<SortOption>('featured');

  // Persistent Commerce State
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_WISHLIST_KEY, [])
  );
  const [reservations, setReservations] = useState<ReservationConfirmation[]>(() =>
    readStorage<ReservationConfirmation[]>(STORAGE_RESERVATIONS_KEY, [])
  );

  // Overlay States
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [testPaymentOpen, setTestPaymentOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [authPhone, setAuthPhone] = useState<string | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [merchantVerifyOpen, setMerchantVerifyOpen] = useState(false);
  const [merchantToken, setMerchantToken] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_RESERVATIONS_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavigate = (target: NavTarget) => {
    if (target.type === 'home') {
      setView({ name: 'home' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.type === 'catalog') {
      setCatalogFilter(target.filter ?? 'all');
      setCatalogCollection(target.collection ?? 'all');
      setCatalogFaceShape('all');
      setView({ name: 'catalog' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.type === 'journal') {
      setView({ name: 'journal', article: null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.type === 'face-guide') {
      setView({ name: 'face-guide' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.type === 'info') {
      setView({ name: 'info', pageId: target.pageId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectProduct = (productId: string) => {
    setView({ name: 'product', productId });
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToBag = (product: Product, colorwayName: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.colorwayName === colorwayName
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: Math.min(10, next[existingIdx].quantity + 1),
        };
        return next;
      }
      return [...prev, { productId: product.id, colorwayName, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, colorwayName: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.colorwayName === colorwayName) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: Math.min(10, nextQty) } : null;
          }
          return item;
        })
        .filter((entry): entry is CartItem => Boolean(entry))
    );
  };

  const handleRemoveCartItem = (productId: string, colorwayName: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.colorwayName === colorwayName)
      )
    );
  };

  const handleScrollToCommunity = () => {
    setView({ name: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickViewProduct = quickViewId
    ? PRODUCTS.find((p) => p.id === quickViewId) ?? null
    : null;

  const activeProduct =
    view.name === 'product'
      ? PRODUCTS.find((p) => p.id === view.productId) ?? PRODUCTS[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1E9] text-[#111111]">
      <CreamShutter />
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        isScrolled={isScrolled}
        authenticatedPhone={authPhone}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
        onSelectProduct={handleSelectProduct}
      />

      <main className="flex-1 elora-reveal">
        {view.name === 'home' && (
          <>
            <HeroSection
              onContinueTest={() => {
                setTestPaymentOpen(true);
              }}
            />
            <EyefyValuesSection
              onContinueTest={() => setTestPaymentOpen(true)}
            />
            <VisionWellnessHubSection
              onContinueTest={() => setTestPaymentOpen(true)}
            />
            <OpticalDetailsSection
              onContinueTest={() => setTestPaymentOpen(true)}
            />
            <NewsletterSection />
          </>
        )}

        {view.name === 'eye-test' && (
          <OnlineEyeTestView onBack={() => handleNavigate({ type: 'home' })} />
        )}

        {view.name === 'catalog' && (
          <>
            <CatalogView
              filterMode={catalogFilter}
              selectedCollection={catalogCollection}
              selectedFaceShape={catalogFaceShape}
              sortBy={catalogSort}
              wishlistIds={wishlist}
              onFilterModeChange={setCatalogFilter}
              onCollectionChange={setCatalogCollection}
              onFaceShapeChange={setCatalogFaceShape}
              onSortChange={setCatalogSort}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(id) => setQuickViewId(id)}
              onSelectProduct={handleSelectProduct}
              onBackHome={() => handleNavigate({ type: 'home' })}
            />
            <NewsletterSection />
          </>
        )}

        {view.name === 'product' && activeProduct && (
          <>
            <ProductDetailView
              product={activeProduct}
              wishlistIds={wishlist}
              onAddToBag={handleAddToBag}
              onToggleWishlist={handleToggleWishlist}
              onSelectProduct={handleSelectProduct}
              onQuickView={(id) => setQuickViewId(id)}
              onBack={() => handleNavigate({ type: 'catalog', filter: 'all' })}
            />
            <NewsletterSection />
          </>
        )}

        {view.name === 'face-guide' && (
          <>
            <FaceShapeGuideView
              wishlistIds={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(id) => setQuickViewId(id)}
              onSelectProduct={handleSelectProduct}
              onBack={() => handleNavigate({ type: 'home' })}
            />
            <NewsletterSection />
          </>
        )}

        {view.name === 'journal' && (
          <>
            <JournalView
              activeArticle={view.article}
              wishlistIds={wishlist}
              onSelectArticle={(article) => setView({ name: 'journal', article })}
              onToggleWishlist={handleToggleWishlist}
              onQuickView={(id) => setQuickViewId(id)}
              onSelectProduct={handleSelectProduct}
              onBack={() => {
                if (view.article) {
                  setView({ name: 'journal', article: null });
                } else {
                  handleNavigate({ type: 'home' });
                }
              }}
            />
            <NewsletterSection />
          </>
        )}

        {view.name === 'info' && (
          <>
            <InfoPageView
              pageId={view.pageId}
              onBack={() => handleNavigate({ type: 'home' })}
              onBrowseCatalog={() => handleNavigate({ type: 'catalog', filter: 'all' })}
            />
            <NewsletterSection />
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onScrollToCommunity={handleScrollToCommunity}
        onOpenMerchantVerify={() => setMerchantVerifyOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewId(null)}
        onAddToBag={handleAddToBag}
        onToggleWishlist={handleToggleWishlist}
        onViewFullDetails={(id) => handleSelectProduct(id)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onReservationCreated={(res) => setReservations((prev) => [res, ...prev])}
        onSelectProduct={handleSelectProduct}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlist}
        onClose={() => setWishlistOpen(false)}
        onRemove={(id) => setWishlist((prev) => prev.filter((item) => item !== id))}
        onMoveToBag={(prod) => {
          setWishlistOpen(false);
          handleAddToBag(prod, prod.colorways[0].name);
        }}
        onSelectProduct={handleSelectProduct}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onBrowseAll={() => handleNavigate({ type: 'catalog', filter: 'all' })}
      />

      <AccountDrawer
        open={accountOpen}
        wishlistCount={wishlist.length}
        cartCount={totalCartCount}
        reservations={reservations}
        onClose={() => setAccountOpen(false)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <EyeTestPaymentModal
        open={testPaymentOpen}
        onClose={() => setTestPaymentOpen(false)}
        onPaymentComplete={() => {
          setTestPaymentOpen(false);
          setView({ name: 'eye-test' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <PhoneLoginModal
        open={loginOpen}
        authenticatedPhone={authPhone}
        authToken={authToken}
        onClose={() => setLoginOpen(false)}
        onAuthenticated={(phone, token) => {
          setAuthPhone(phone);
          setAuthToken(token);
        }}
        onLogout={() => {
          setAuthPhone(null);
          setAuthToken(null);
        }}
      />

      <MerchantVerificationModal
        open={merchantVerifyOpen}
        merchantToken={merchantToken}
        onAuthenticated={(token) => setMerchantToken(token)}
        onLogout={() => setMerchantToken(null)}
        onClose={() => setMerchantVerifyOpen(false)}
      />
    </div>
  );
}
