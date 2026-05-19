import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Ruler,
  TrendingDown,
  ArrowRight,
  Mail,
  ShieldCheck,
  Check,
  X,
  Info,
  ChevronRight,
  Sparkles,
  Share2,
  Lock,
  RotateCcw,
  Plus,
  Minus,
  MessageSquare
} from 'lucide-react';
import { TOUCHPOINTS, PRODUCTS, REVIEWS } from '../data';
import { Product, Touchpoint } from '../types';

interface PageShowroomProps {
  activeTouchpoint: string;
  setActiveTouchpoint: (id: string) => void;
  activeOptions: Record<string, number>;
  cartItems: { product: Product; size: string; count: number }[];
  setCartItems: React.Dispatch<React.SetStateAction<{ product: Product; size: string; count: number }[]>>;
  wishlistItems: string[];
  setWishlistItems: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function PageShowroom({
  activeTouchpoint,
  setActiveTouchpoint,
  activeOptions,
  cartItems,
  setCartItems,
  wishlistItems,
  setWishlistItems
}: PageShowroomProps) {
  const [isPreviewMode, setIsPreviewMode] = useState<boolean>(true); // true = Live Preview, false = Copywriter Blueprint
  const [pdpSelectedProduct, setPdpSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [pdpColor, setPdpColor] = useState<string>(PRODUCTS[0].colors[0].name);
  const [pdpSize, setPdpSize] = useState<string>('S');
  const [promoCode, setPromoCode] = useState<string>('');
  const [promoApplied, setPromoApplied] = useState<boolean>(false);
  const [promoError, setPromoError] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);
  const [sizeCalc, setSizeCalc] = useState({ height: '', waist: '', bust: '' });
  const [sizeSuggestion, setSizeSuggestion] = useState<string>('');
  const [shareWishlisted, setShareWishlisted] = useState<boolean>(false);
  const [sortingOption, setSortingOption] = useState<string>('Trending');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState({ minutes: 44, seconds: 51 });

  // A/B injected copy strings
  const getPdpCtaCopy = () => {
    const opt = activeOptions['test_pdp_cta'] ?? 0;
    if (opt === 1) return 'ADD TO BAG';
    if (opt === 2) return 'ADD TO MY BAG';
    return 'ADD TO CART';
  };

  const getFreeShippingCopy = (subtotal: number) => {
    const opt = activeOptions['test_free_shipping'] ?? 0;
    if (opt === 1) {
      if (subtotal >= 50) return "You've unlocked free delivery";
      return `Add £${(50 - subtotal).toFixed(2)} more for free delivery`;
    }
    return "Free UK shipping on orders over £50";
  };

  const mt = activeOptions['test_free_shipping'] ?? 0;

  const getHeroCtaCopy = () => {
    const opt = activeOptions['test_homepage_hero'] ?? 0;
    if (opt === 1) return 'SHOP THE EDIT';
    return 'SHOP NOW';
  };

  const getCheckoutSubmitCopy = (total: number) => {
    const opt = activeOptions['test_checkout_total'] ?? 0;
    if (opt === 1) return `Place your order — £${total.toFixed(2)}`;
    return 'PLACE ORDER';
  };

  const getEmailIncentiveButtonCopy = () => {
    const opt = activeOptions['test_email_incentive'] ?? 0;
    if (opt === 1) return 'CLAIM MY 15% OFF';
    return 'SUBSCRIBE';
  };

  // Timer run loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 59, seconds: 59 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync PDP values
  const handleSelectPdpProduct = (prod: Product) => {
    setPdpSelectedProduct(prod);
    setPdpColor(prod.colors[0].name);
    // grab first available size that possesses stock
    const firstStockSize = prod.sizes.find(s => (prod.stock[s] ?? 0) > 0) || prod.sizes[0];
    setPdpSize(firstStockSize);
  };

  // Sizing Calculator Engine
  const handleCalculateSize = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseInt(sizeCalc.height);
    const w = parseInt(sizeCalc.waist);
    const b = parseInt(sizeCalc.bust);

    if (isNaN(h) || isNaN(w) || isNaN(b)) {
      setSizeSuggestion('Please input numerical measurements.');
      return;
    }

    // Interactive witty sizing prediction
    if (w < 66 && b < 84) {
      setSizeSuggestion('Size 6 / XS (Go up to 8 if you like loose shoulders!)');
    } else if (w < 72 && b < 90) {
      setSizeSuggestion('Size 8 / S (Perfect match for a regular tailored silhouette.)');
    } else if (w < 78 && b < 96) {
      setSizeSuggestion('Size 10 / M (Drapes comfortably over the torso.)');
    } else if (w < 84 && b < 102) {
      setSizeSuggestion('Size 12 / L (Wavy drapes, perfect relaxed volume.)');
    } else {
      setSizeSuggestion('Size 14-16 / XL (We suggest going up for extra structural movement.)');
    }
  };

  const toggleWishlist = (productId: string) => {
    setWishlistItems((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toLowerCase() === 'welcome15' || promoCode.trim().toLowerCase() === 'unlocked') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError("That code isn't valid — worth double-checking?");
    }
  };

  const addToCartFromPdp = () => {
    const existing = cartItems.find((item) => item.product.id === pdpSelectedProduct.id && item.size === pdpSize);
    if (existing) {
      setCartItems((prev) =>
        prev.map((item) =>
          item.product.id === pdpSelectedProduct.id && item.size === pdpSize
            ? { ...item, count: item.count + 1 }
            : item
        )
      );
    } else {
      setCartItems((prev) => [...prev, { product: pdpSelectedProduct, size: pdpSize, count: 1 }]);
    }
  };

  // Helper values
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.count, 0);
  const cartDiscount = promoApplied ? 18.00 : 0;
  const deliveryCharge = cartSubtotal >= 50 || cartSubtotal === 0 ? 0 : 3.99;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount + deliveryCharge);

  // Active collection products
  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeFilters.length === 0) return true;
    return activeFilters.includes(p.category);
  });

  const touchpoint = TOUCHPOINTS.find((t) => t.id === activeTouchpoint) || TOUCHPOINTS[0];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="showroom-container">
      {/* 1. Left hand: Touchpoint Quick Route */}
      <div className="xl:col-span-3 bg-white border border-brand-sand/40 p-4 rounded-xl flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-clay flex items-center gap-1.5">
              <span>Customer Journey Route</span>
            </h3>
            <p className="text-[11px] text-brand-charcoal/60 leading-relaxed font-sans mt-1">
              Test how custom copywriting reshapes these 12 distinct interfaces:
            </p>
          </div>

          <nav className="space-y-1 max-h-[460px] overflow-y-auto pr-1">
            {TOUCHPOINTS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTouchpoint(item.id)}
                className={`w-full text-left p-2 rounded-lg text-xs transition-all flex items-center justify-between ${
                  activeTouchpoint === item.id
                    ? 'bg-brand-charcoal text-white font-medium shadow-sm'
                    : 'text-brand-charcoal/80 hover:bg-brand-oat/55'
                }`}
              >
                <div className="truncate flex flex-col">
                  <span>{item.name}</span>
                  <span className={`text-[9px] ${activeTouchpoint === item.id ? 'text-brand-sand' : 'text-brand-clay'}`}>
                    {item.category} • Tone: {item.register.split(',')[0]}
                  </span>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${activeTouchpoint === item.id ? 'text-white' : 'text-brand-sand'}`} />
              </button>
            ))}
          </nav>
        </div>

        {/* Brand Core info */}
        <div className="border-t border-brand-oat pt-4 mt-4 space-y-2">
          <div className="bg-brand-cream border border-brand-sand/40 p-2.5 rounded-lg text-[11px]">
            <span className="font-serif italic font-semibold text-brand-charcoal block">Loom & Letter Voice Matrix</span>
            <span className="text-brand-charcoal/60 block mt-0.5">
              Premium, conversational, and direct. Built to eliminate uncertainty with wit and radical transparency.
            </span>
          </div>
          <p className="text-[9px] font-mono text-brand-charcoal/40 text-center">
            Designed for High-Conversion & Craft
          </p>
        </div>
      </div>

      {/* 2. Central Simulation Screen */}
      <div className="xl:col-span-9 bg-[#FAF8F5] p-5 border border-brand-sand/30 rounded-xl flex flex-col justify-between space-y-4">
        {/* Toggle Panel & Meta Info */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-brand-sand/30 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono bg-brand-clay/10 text-brand-clay uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">
                {touchpoint.category} Touchpoint
              </span>
              <span className="text-[10px] font-mono bg-brand-forest/10 text-brand-forest uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">
                Register: {touchpoint.register}
              </span>
            </div>
            <h2 className="text-lg font-serif font-bold text-brand-charcoal">
              {touchpoint.name} Sandbox Preview
            </h2>
            <p className="text-xs text-brand-charcoal/70 leading-relaxed font-sans italic">
              "Goal: {touchpoint.conversionGoal}"
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="bg-brand-oat hover:bg-brand-sand/30 p-1 rounded-lg flex gap-1 self-start sm:self-center">
            <button
              onClick={() => setIsPreviewMode(true)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                isPreviewMode ? 'bg-white text-brand-charcoal shadow-xs' : 'text-brand-charcoal/60'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Live Store
            </button>
            <button
              onClick={() => setIsPreviewMode(false)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                !isPreviewMode ? 'bg-brand-charcoal text-white shadow-xs' : 'text-brand-charcoal/60'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              Blueprint Analysis
            </button>
          </div>
        </div>

        {/* Sandbox Board */}
        {isPreviewMode ? (
          <div className="border border-brand-sand/40 bg-white rounded-xl shadow-xs overflow-hidden max-w-4xl mx-auto w-full flex flex-col">
            {/* Top Interactive Banner bar */}
            <div className="bg-brand-charcoal py-2 px-4 flex justify-between items-center text-center text-white text-[11px] font-sans tracking-tight">
              <span></span>
              <span className="font-semibold underline">
                {getFreeShippingCopy(cartSubtotal)}
              </span>
              <span className="text-[10px] text-brand-sand/90 font-mono hidden sm:inline-block">
                Code: <strong className="text-white">WELCOME15</strong> (15% Off)
              </span>
            </div>

            {/* Simulated Navigation */}
            <header className="border-b border-brand-oat px-4 py-3 bg-white flex justify-between items-center">
              <button onClick={() => setActiveTouchpoint('homepage')} className="text-base font-serif font-bold tracking-wide uppercase text-brand-charcoal cursor-pointer">
                Loom & Letter
              </button>

              <div className="hidden md:flex gap-4 text-xs font-semibold font-display text-brand-charcoal/80">
                <button onClick={() => { setActiveTouchpoint('collection'); setActiveFilters([]); }} className="hover:text-brand-clay cursor-pointer">New In</button>
                <button onClick={() => { setActiveTouchpoint('collection'); setActiveFilters(['Blazers']); }} className="hover:text-brand-clay cursor-pointer">Blazers</button>
                <button onClick={() => { setActiveTouchpoint('collection'); setActiveFilters(['Dresses']); }} className="hover:text-brand-clay cursor-pointer">Dresses</button>
                <button onClick={() => { setActiveTouchpoint('collection'); setActiveFilters(['Trousers']); }} className="hover:text-brand-clay cursor-pointer">Trousers</button>
                <button onClick={() => { setActiveTouchpoint('collection'); setActiveFilters(['Fusion']); }} className="text-brand-clay font-bold hover:text-brand-charcoal cursor-pointer flex items-center gap-1">
                  Fusion Edit <span className="bg-brand-clay/15 text-[8px] font-mono px-1 py-0.5 rounded text-brand-clay">NEW</span>
                </button>
                <button onClick={() => setActiveTouchpoint('sale')} className="text-brand-accent font-bold hover:text-brand-clay cursor-pointer flex items-center gap-1">
                  Sale Edit
                </button>
                <button onClick={() => setActiveTouchpoint('lookbook')} className="hover:text-brand-clay cursor-pointer">Lookbook</button>
              </div>

              {/* Utility Icons */}
              <div className="flex gap-3 text-brand-charcoal/80 items-center">
                <button onClick={() => setActiveTouchpoint('search')} className="hover:text-brand-clay cursor-pointer" title="Search">
                  <Search className="w-4 h-4" />
                </button>
                <button onClick={() => setActiveTouchpoint('wishlist')} className="relative hover:text-brand-clay cursor-pointer" title="Wishlist">
                  <Heart className="w-4 h-4" />
                  {wishlistItems.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-brand-clay text-white rounded-full text-[8px] font-mono px-1 flex items-center justify-center">
                      {wishlistItems.length}
                    </span>
                  )}
                </button>
                <button onClick={() => setActiveTouchpoint('cart')} className="relative hover:text-brand-clay cursor-pointer" title="Cart Bag">
                  <ShoppingBag className="w-4 h-4" />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-brand-forest text-white rounded-full text-[8px] font-mono px-1 flex items-center justify-center">
                      {cartItems.reduce((a, b) => a + b.count, 0)}
                    </span>
                  )}
                </button>
                <button onClick={() => setActiveTouchpoint('loyalty')} className="p-1 px-2 border border-brand-sand/50 rounded text-[10px] font-sans hover:bg-brand-oat cursor-pointer">
                  MEMBER
                </button>
              </div>
            </header>

            {/* SCREEN SELECTORS: Dynamic Previews */}
            <main className="min-h-[420px] bg-brand-cream/15 p-4 sm:p-6 flex flex-col justify-start">
              
              {/* PAGE 1: HOMEPAGE */}
              {activeTouchpoint === 'homepage' && (
                <div className="space-y-6 animate-fade-in fade-duration-300">
                  {/* Hero banner */}
                  <div className="relative border border-brand-sand/20 rounded-xl overflow-hidden min-h-[170px] bg-brand-oat p-6 flex flex-col justify-center items-start">
                    <div className="max-w-md space-y-2">
                      <span className="text-[10px] font-mono tracking-widest text-[#937C6D] uppercase font-bold block">
                        Now Live: Spring Summer Drop
                      </span>
                      <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-charcoal tracking-tight">
                        Dressed for wherever this takes you.
                      </h1>
                      <p className="text-xs text-brand-charcoal/70 leading-relaxed font-sans max-w-xs">
                        An edit dedicated to real wardrobes. Materials worth talking about, tailored to outlast seasons.
                      </p>
                      <button
                        onClick={() => setActiveTouchpoint('collection')}
                        className="mt-3 inline-flex items-center gap-1 px-4 py-2 bg-brand-charcoal text-white rounded text-xs font-semibold hover:bg-brand-clay transition-colors cursor-pointer"
                      >
                        {getHeroCtaCopy()}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Category Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div
                      onClick={() => { setActiveTouchpoint('collection'); setActiveFilters(['Blazers']); }}
                      className="group border border-brand-sand/20 bg-brand-cream p-4 rounded-lg cursor-pointer hover:border-brand-sand transition-all text-left"
                    >
                      <span className="text-[10px] text-brand-clay font-mono block">The Blazer Edit</span>
                      <h4 className="font-serif italic font-bold text-brand-charcoal text-sm mt-0.5">Meetings to Martinis</h4>
                      <p className="text-[10px] text-brand-charcoal/50 leading-relaxed mt-1">"No changes required. Beautifully tailored."</p>
                    </div>

                    <div
                      onClick={() => { setActiveTouchpoint('collection'); setActiveFilters(['Dresses']); }}
                      className="group border border-brand-sand/20 bg-brand-cream p-4 rounded-lg cursor-pointer hover:border-brand-sand transition-all text-left"
                    >
                      <span className="text-[10px] text-brand-clay font-mono block">The Dress Edit</span>
                      <h4 className="font-serif italic font-bold text-brand-charcoal text-sm mt-0.5">One Dress. Four Seasons.</h4>
                      <p className="text-[10px] text-brand-charcoal/50 leading-relaxed mt-1">"Ribbed organic weights that retain recovery stretch."</p>
                    </div>

                    <div
                      onClick={() => { setActiveTouchpoint('collection'); setActiveFilters(['Trousers']); }}
                      className="group border border-brand-sand/20 bg-brand-cream p-4 rounded-lg cursor-pointer hover:border-brand-sand transition-all text-left"
                    >
                      <span className="text-[10px] text-brand-clay font-mono block">The Trouser Edit</span>
                      <h4 className="font-serif italic font-bold text-brand-charcoal text-sm mt-0.5">Architectural Lines</h4>
                      <p className="text-[10px] text-brand-charcoal/50 leading-relaxed mt-1">"Tailor-comfort that photographs beautifully."</p>
                    </div>
                  </div>

                  {/* Bestseller strip */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-xs font-mono font-bold uppercase text-brand-charcoal tracking-wider">
                      ★ Brand Bestsellers Carousel
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {PRODUCTS.map((prod) => (
                        <div key={prod.id} className="border border-brand-sand/20 rounded-lg p-2 flex flex-col justify-between">
                          <div className="w-full h-24 bg-brand-oat hover:bg-brand-sand/20 transition-all rounded p-1 flex items-center justify-center text-center cursor-pointer relative" onClick={() => handleSelectPdpProduct(prod)}>
                            <span className="text-[11px] font-serif text-brand-charcoal font-semibold leading-tight">
                              {prod.name}
                            </span>
                            <span className="absolute top-1 left-1 bg-brand-charcoal text-white text-[8px] font-mono px-1 rounded">
                              {prod.category}
                            </span>
                          </div>
                          <div className="pt-2 text-left space-y-1">
                            <span className="text-[11px] font-sans font-bold text-brand-charcoal text-left">
                              £{prod.price}
                            </span>
                            <p className="text-[10px] font-serif italic text-brand-clay line-clamp-2 leading-tight">
                              "{prod.bestsellerHook}"
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Press / Social Verification strip */}
                  <div className="border-t border-b border-brand-sand/20 py-3 grid grid-cols-2 md:grid-cols-3 gap-4 items-center justify-center text-center text-xs">
                    <div className="space-y-1 p-1">
                      <span className="font-serif italic font-extrabold tracking-widest uppercase text-brand-charcoal block">Vogue</span>
                      <span className="text-[9.5px] text-brand-charcoal/60 leading-tight block italic">"The brand redefining what accessible luxury actually means."</span>
                    </div>
                    <div className="space-y-1 p-1">
                      <span className="font-sans font-extrabold tracking-wider uppercase text-brand-charcoal block">ELLE</span>
                      <span className="text-[9.5px] text-brand-charcoal/60 leading-tight block italic">"Investment pieces without the investment price tag."</span>
                    </div>
                    <div className="space-y-1 p-1 col-span-2 md:col-span-1 border-t md:border-t-0 border-brand-oat pt-2 md:pt-0">
                      <span className="font-display font-semibold text-brand-forest block">4.8 Stars ★★★★★</span>
                      <span className="text-[9.5px] text-brand-charcoal/60 leading-tight block">Aggregate score across 14,000 real people.</span>
                    </div>
                  </div>

                  {/* News captures capture */}
                  <div className="bg-brand-oat/55 p-5 border border-brand-sand/30 rounded-lg text-center space-y-3">
                    <div className="max-w-md mx-auto space-y-1">
                      <h4 className="text-base font-serif font-bold text-brand-charcoal">
                        Your first look is on us.
                      </h4>
                      <p className="text-xs text-brand-charcoal/70 max-w-sm mx-auto">
                        Sign up for 15% off your first order, early sale access, and new arrivals before anyone else.
                      </p>
                    </div>

                    {newsletterSubscribed ? (
                      <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded text-xs text-emerald-800 font-sans inline-block">
                        ✓ Registered! Claim your 15% discount code: <strong className="font-mono bg-white p-1 ml-1 text-brand-charcoal rounded">WELCOME15</strong>
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => { e.preventDefault(); if (newsletterEmail) setNewsletterSubscribed(true); }}
                        className="flex max-w-md mx-auto gap-2"
                      >
                        <input
                          type="email"
                          required
                          value={newsletterEmail}
                          onChange={(e) => setNewsletterEmail(e.target.value)}
                          placeholder="Your email address"
                          className="w-full text-xs px-3 py-2 border border-brand-sand bg-white rounded focus:outline-none focus:border-brand-clay"
                        />
                        <button className="px-4 py-2 bg-brand-charcoal text-white text-xs font-semibold rounded shrink-0 hover:bg-brand-clay transition-colors cursor-pointer">
                          {getEmailIncentiveButtonCopy()}
                        </button>
                      </form>
                    )}
                    <span className="text-[9px] text-brand-charcoal/40 block">
                      No spam. Unsubscribe anytime. We take privacy seriously.
                    </span>
                  </div>
                </div>
              )}

              {/* PAGE 2: COLLECTION / CATEGORY PAGES */}
              {activeTouchpoint === 'collection' && (
                <div className="space-y-4 text-left animate-fade-in fade-duration-300">
                  <div className="flex justify-between items-baseline border-b border-brand-oat pb-3">
                    <div>
                      <h2 className="text-xl font-serif font-bold text-brand-charcoal">
                        The tailoring edit
                      </h2>
                      <span className="text-xs text-brand-charcoal/50">
                        {filteredProducts.length} premium pieces to explore — filtered by Category: {activeFilters.join(', ') || 'All'}
                      </span>
                    </div>

                    {/* Sorting dropdown mockup */}
                    <div className="flex gap-2 text-xs">
                      <span className="text-brand-charcoal/50">Sort:</span>
                      <select
                        value={sortingOption}
                        onChange={(e) => setSortingOption(e.target.value)}
                        className="font-semibold underline cursor-pointer bg-transparent border-none py-0 focus:outline-none"
                      >
                        <option value="Trending">Trending Right Now</option>
                        <option value="New In">New In Catalog</option>
                        <option value="PriceLow">Price: low to high</option>
                        <option value="Discount">Biggest discount</option>
                      </select>
                    </div>
                  </div>

                  {/* Active Categories selectors */}
                  <div className="flex flex-wrap gap-1.5 py-1">
                    {['Blazers', 'Dresses', 'Trousers', 'Fusion'].map((cat) => {
                      const isActive = activeFilters.includes(cat);
                      return (
                        <button
                          key={cat}
                          onClick={() => setActiveFilters(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat])}
                          className={`px-3 py-1 bg-brand-cream border border-brand-sand/20 rounded-full text-xs transition-style cursor-pointer ${
                            isActive ? 'bg-brand-clay text-white border-brand-clay font-semibold shadow-xs' : 'bg-brand-oat text-brand-charcoal hover:bg-brand-sand/20'
                          }`}
                        >
                          {cat} {isActive ? '✓' : ''}
                        </button>
                      );
                    })}
                    {activeFilters.length > 0 && (
                      <button onClick={() => setActiveFilters([])} className="text-[10px] text-brand-accent font-semibold flex items-center gap-1 self-center ml-2">
                        Clear Filters <RotateCcw className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  {/* Products Grid */}
                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-10 space-y-2 border border-dashed border-brand-sand rounded-lg bg-brand-oat/10">
                      <p className="text-sm font-serif italic text-brand-charcoal">Nothing quite matched — yet.</p>
                      <p className="text-xs text-brand-charcoal/50">Try removing a filter, or explore one of these stylist picks:</p>
                      <button onClick={() => setActiveFilters([])} className="px-3 py-1.5 bg-brand-charcoal text-white text-xs font-semibold rounded cursor-pointer">
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {filteredProducts.map((p) => (
                        <div key={p.id} className="border border-brand-sand/30 rounded-lg overflow-hidden flex flex-col justify-between p-3 relative space-y-3 group bg-white hover:shadow-xs transition-shadow">
                          {/* Badges priority */}
                          <div className="flex flex-wrap gap-1 absolute top-2.5 left-2.5 z-10">
                            {p.sizes.some((s) => (p.stock[s] ?? 0) === 1) && (
                              <span className="bg-brand-accent text-white text-[9px] font-mono uppercase font-bold px-1.5 py-0.5 rounded shadow-xs animate-pulse">
                                Only 1 left
                              </span>
                            )}
                            {p.discountPercent && (
                              <span className="bg-brand-forest text-white text-[9px] font-mono uppercase font-bold px-1.5 py-0.5 rounded shadow-xs">
                                {p.discountPercent}% Off Sale
                              </span>
                            )}
                            {p.price > 100 && (
                              <span className="bg-brand-cream border border-brand-sand/50 text-brand-charcoal text-[9px] font-mono uppercase font-bold px-1.5 py-0.5 rounded shadow-xs">
                                Staff Pick ★
                              </span>
                            )}
                          </div>

                          {/* Heart wishlist top */}
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            className="absolute top-2.5 right-2.5 z-10 p-1.5 bg-white/80 rounded-full hover:bg-white transition-colors cursor-pointer border border-brand-sand/10"
                          >
                            <Heart className={`w-3.5 h-3.5 ${wishlistItems.includes(p.id) ? 'text-brand-accent fill-brand-accent animate-ping-once' : 'text-brand-charcoal/70'}`} />
                          </button>

                          {/* Custom Integrated Image Visual box */}
                          <div
                            onClick={() => handleSelectPdpProduct(p)}
                            className="w-full h-64 bg-brand-oat rounded-lg overflow-hidden cursor-pointer relative group/img border border-brand-sand/15"
                          >
                            <img
                              src={p.image}
                              alt={p.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-105"
                            />
                            {/* Subtle shade gradient on bottom */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 pointer-events-none" />
                            {/* Tap to detail sticker info */}
                            <div className="absolute bottom-2.5 right-2.5 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded text-[8px] font-mono tracking-widest uppercase text-brand-charcoal opacity-0 group-hover/img:opacity-100 transition-opacity duration-300">
                              View Details
                            </div>
                          </div>

                          {/* Info description */}
                          <div className="space-y-1 z-0">
                            <span className="text-[10px] text-brand-clay font-mono block">Category: {p.category}</span>
                            <h4 className="font-semibold text-brand-charcoal text-xs leading-tight font-sans">
                              {p.name} — {p.colorName}
                            </h4>
                            <div className="flex items-baseline gap-2 pt-1">
                              <span className="font-sans font-bold text-xs text-brand-charcoal">
                                £{p.price}
                              </span>
                              {p.originalPrice && (
                                <span className="text-[10px] line-through text-brand-charcoal/45">
                                  £{p.originalPrice}
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => { handleSelectPdpProduct(p); setActiveTouchpoint('pdp'); }}
                            className="w-full text-center py-1.5 bg-brand-charcoal hover:bg-brand-clay text-white text-[11px] font-semibold rounded transition-colors cursor-pointer"
                          >
                            Configure Sizing & Buy
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* PAGE 3: PRODUCT DETAIL PAGE (PDP) */}
              {activeTouchpoint === 'pdp' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-left animate-fade-in fade-duration-300">
                  {/* Visual block */}
                  <div className="md:col-span-5 space-y-3">
                    <div className="w-full h-80 bg-brand-oat rounded-xl overflow-hidden relative border border-brand-sand/20 shadow-xs">
                      <img
                        src={pdpSelectedProduct.image}
                        alt={pdpSelectedProduct.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      {/* Dark gradient overlay for text legibility */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 text-white flex flex-col justify-end pt-12">
                        <span className="font-serif font-bold uppercase tracking-wider text-brand-cream/80 text-[10px] block mb-1">
                          Premium Editorial Shoot
                        </span>
                        <h2 className="text-lg font-serif font-bold leading-tight">
                          {pdpSelectedProduct.name}
                        </h2>
                        <span className="text-[10px] text-brand-cream/60 font-mono italic">
                          In {pdpColor}
                        </span>
                      </div>
                      <button
                        onClick={() => toggleWishlist(pdpSelectedProduct.id)}
                        className="absolute top-3 right-3 p-1.5 bg-white/90 backdrop-blur-md rounded-full border border-brand-sand/20 hover:bg-white transition-all cursor-pointer z-10 text-brand-charcoal"
                      >
                        <Heart className={`w-4 h-4 ${wishlistItems.includes(pdpSelectedProduct.id) ? 'text-brand-accent fill-brand-accent' : ''}`} />
                      </button>
                    </div>

                    {/* Styled by Community UG Photos strip */}
                    <div className="space-y-1.5 pt-1">
                      <h4 className="text-[10px] font-mono uppercase font-bold text-brand-charcoal">
                        Styled by our community
                      </h4>
                      <div className="grid grid-cols-3 gap-1.5">
                        <div className="h-14 bg-brand-oat hover:bg-brand-sand/30 rounded text-[9px] text-brand-charcoal/50 flex items-center justify-center p-1 text-center font-serif leading-tight border border-brand-sand/15 cursor-pointer">
                          "Oatmeal drape in Florence"
                        </div>
                        <div className="h-14 bg-brand-oat hover:bg-brand-sand/30 rounded text-[9px] text-brand-charcoal/50 flex items-center justify-center p-1 text-center font-serif leading-tight border border-brand-sand/15 cursor-pointer">
                          "Over tailored white dress"
                        </div>
                        <div className="h-14 bg-brand-oat hover:bg-brand-sand/30 rounded text-[9px] text-brand-charcoal/50 flex items-center justify-center p-1 text-center font-serif leading-tight border border-brand-sand/15 cursor-pointer">
                          "Belted street-style, York"
                        </div>
                      </div>
                      <span className="text-[8px] text-brand-charcoal/40 block text-right">
                        Tag <strong className="text-brand-clay font-mono">@loomandletter</strong> to be featured
                      </span>
                    </div>
                  </div>

                  {/* Descriptions block */}
                  <div className="md:col-span-7 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-brand-clay font-mono block">Category: {pdpSelectedProduct.category}</span>
                      <h1 className="text-xl sm:text-2xl font-serif font-bold text-brand-charcoal tracking-tight">
                        {pdpSelectedProduct.name} — {pdpColor}
                      </h1>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-brand-charcoal font-sans">
                          £{pdpSelectedProduct.price}
                        </span>
                        {pdpSelectedProduct.originalPrice && (
                          <span className="text-xs text-brand-charcoal/40 line-through">
                            £{pdpSelectedProduct.originalPrice}
                          </span>
                        )}
                        <span className="text-[10px] text-brand-charcoal/50 font-mono ml-2">
                          or 3 payments of £{(pdpSelectedProduct.price / 3).toFixed(2)} with Klarna
                        </span>
                      </div>
                    </div>

                    {/* Interactive Color Swatch Selector */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono font-bold uppercase text-brand-charcoal">
                        Colour: {pdpColor}
                      </label>
                      <div className="flex gap-2">
                        {pdpSelectedProduct.colors.map((c) => (
                          <button
                            key={c.name}
                            onClick={() => setPdpColor(c.name)}
                            className={`w-6 h-6 rounded-full ${c.class} border relative flex items-center justify-center transition-all cursor-pointer ${
                              pdpColor === c.name ? 'ring-2 ring-offset-2 ring-brand-charcoal scale-110' : 'border-brand-sand/40'
                            }`}
                            title={c.name}
                          >
                            {pdpColor === c.name && <Check className="w-3 h-3 text-white mix-blend-difference" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Size Selector with scant warning */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[11px]">
                        <label className="font-mono font-bold uppercase text-brand-charcoal">
                          Size Selection
                        </label>
                        <button
                          onClick={() => setActiveTouchpoint('size_guide')}
                          className="text-brand-clay font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Ruler className="w-3 h-3" /> Fit calculation guide →
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {pdpSelectedProduct.sizes.map((sz) => {
                          const stockCount = pdpSelectedProduct.stock[sz] ?? 0;
                          const isOutOfStock = stockCount === 0;
                          const isLowStock = stockCount > 0 && stockCount <= 3;
                          const isSelected = pdpSize === sz;

                          return (
                            <button
                              key={sz}
                              disabled={isOutOfStock}
                              onClick={() => setPdpSize(sz)}
                              className={`px-3 py-1.5 border text-xs rounded transition-all cursor-pointer relative ${
                                isOutOfStock
                                  ? 'bg-brand-oat border-brand-oat text-brand-charcoal/30 cursor-not-allowed line-through'
                                  : isSelected
                                  ? 'bg-brand-charcoal text-white border-brand-charcoal font-bold'
                                  : 'bg-white text-brand-charcoal border-brand-sand/30 hover:bg-brand-oat/40'
                              }`}
                            >
                              {sz}
                              {isLowStock && !isOutOfStock && (
                                <span className="absolute -top-1 -right-1.5 bg-brand-accent text-white font-mono font-bold text-[7px] p-[1px] leading-none px-0.5 rounded shadow-xs">
                                  {stockCount} left
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {/* Scent stock feedback */}
                      {pdpSize && pdpSelectedProduct.stock[pdpSize] <= 3 && pdpSelectedProduct.stock[pdpSize] > 0 && (
                        <p className="text-[10px] text-brand-accent font-mono font-bold leading-none mt-1 animate-pulse">
                          ⚠ Only {pdpSelectedProduct.stock[pdpSize]} units left in Size {pdpSize} — just so you know.
                        </p>
                      )}
                    </div>

                    {/* Emotion-driven Product Descriptions */}
                    <div className="space-y-2.5 pt-3 border-t border-brand-sand/20">
                      <p className="font-serif italic text-brand-charcoal leading-relaxed font-medium text-xs">
                        "{pdpSelectedProduct.paragraph1}"
                      </p>
                      <p className="text-[11px] text-brand-charcoal/80 leading-relaxed">
                        {pdpSelectedProduct.paragraph2}
                      </p>
                      <p className="text-[10.5px] text-brand-charcoal/50 leading-relaxed italic border-l-2 border-brand-sand/50 pl-2">
                        💡 {pdpSelectedProduct.paragraph3}
                      </p>
                    </div>

                    {/* Bullet Info */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 px-4 list-disc text-[10.5px] text-brand-charcoal/70 leading-relaxed">
                      {pdpSelectedProduct.bulletPoints.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>

                    {/* Honest advice-led Fit note */}
                    <div className="bg-brand-oat/40 border border-brand-sand/25 p-2.5 rounded text-[10px] text-brand-charcoal flex gap-2">
                      <span className="p-0.5 bg-brand-clay text-white rounded font-mono font-bold text-[8px] self-start leading-none uppercase">
                        Advice
                      </span>
                      <span>
                        <strong>Style Calibration:</strong> {pdpSelectedProduct.modelInfo}
                      </span>
                    </div>

                    {/* Primary Buying CTA */}
                    <div className="flex gap-2.5 pt-2">
                      <button
                        onClick={addToCartFromPdp}
                        className="grow text-center py-2.5 bg-brand-charcoal hover:bg-brand-clay text-white text-xs font-semibold rounded cursor-pointer transition-transform duration-100 hover:scale-[1.01]"
                      >
                        {getPdpCtaCopy()} — £{pdpSelectedProduct.price}
                      </button>
                    </div>

                    {/* Guarantee tags */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 border-t border-brand-oat text-[9px] text-brand-charcoal/70">
                      <div className="p-1 text-center bg-brand-cream border border-brand-sand/25 rounded">
                        ♻ Free Standard Delivery
                      </div>
                      <div className="p-1 text-center bg-brand-cream border border-brand-sand/25 rounded">
                        ✓ Next Day Express
                      </div>
                      <div className="p-1 text-center bg-brand-cream border border-brand-sand/25 rounded">
                        🛡 Free 30-Day Returns We Trust You
                      </div>
                      <div className="p-1 text-center bg-brand-cream border border-brand-sand/25 rounded">
                        ⚓ Viscose ViscoseVIS/FSC Materials
                      </div>
                    </div>

                    {/* Wear it with recommendation */}
                    <div className="bg-brand-cream border border-brand-sand/20 p-3 rounded-lg space-y-2">
                      <div className="flex justify-between items-baseline">
                        <span className="text-[10px] font-mono font-bold text-brand-charcoal uppercase block">
                          Wear It With (Stylist Recommendation)
                        </span>
                        <span className="text-[9px] text-brand-clay italic font-serif">Curated coordinates</span>
                      </div>
                      <div className="flex items-center justify-between gap-4 border-t border-brand-oat/50 pt-2 text-[10.5px]">
                        <span className="text-brand-charcoal font-serif">
                          Wide-Leg Tailored Trousers — Slate Gray
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-semibold text-brand-clay">£95</span>
                          <button
                            onClick={() => handleSelectPdpProduct(PRODUCTS[2])}
                            className="px-2 py-0.5 border border-brand-sand text-[9px] font-sans hover:bg-brand-oat rounded cursor-pointer"
                          >
                            Explore Dress
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PAGE 4: CART & CHECKOUT */}
              {activeTouchpoint === 'cart' && (
                <div className="space-y-6 text-left max-w-2xl mx-auto animate-fade-in fade-duration-300">
                  <h2 className="text-lg font-serif font-bold text-brand-charcoal border-b border-brand-oat pb-2 flex justify-between">
                    <span>Your bag ({cartItems.reduce((a, b) => a + b.count, 0)} items)</span>
                    <button onClick={() => setCartItems([])} className="text-[10px] font-mono text-brand-accent underline cursor-pointer">
                      Empty Bag
                    </button>
                  </h2>

                  {cartItems.length === 0 ? (
                    <div className="text-center py-10 space-y-3">
                      <p className="text-sm font-serif italic text-brand-charcoal">Your wardrobe bag is waiting...</p>
                      <button onClick={() => setActiveTouchpoint('collection')} className="px-4 py-2 bg-brand-charcoal text-white rounded text-xs font-semibold cursor-pointer">
                        Browse the Collections →
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {/* Interactive Progress bar threshold */}
                      <div className="space-y-2 bg-brand-oat/40 p-3 rounded-lg border border-brand-sand/20">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-semibold text-brand-charcoal">
                            {getFreeShippingCopy(cartSubtotal)}
                          </span>
                          <span className="font-mono text-[10.5px]">£{cartSubtotal.toFixed(2)} / £50.00</span>
                        </div>
                        <div className="w-full h-1.5 bg-brand-sand/30 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-brand-forest rounded-full transition-all duration-300"
                            style={{ width: `${Math.min(100, (cartSubtotal / 50) * 100)}%` }}
                          ></div>
                        </div>
                        <p className="text-[10px] text-brand-charcoal/50 italic">
                          {cartSubtotal >= 50 ? "✓ Free shipping unlocked automatically." : "Add a minor companion accessory to bypass post parcel charges!"}
                        </p>
                      </div>

                      {/* Line items list */}
                      <div className="space-y-3">
                        {cartItems.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center border-b border-brand-oat pb-3 text-xs gap-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-10 h-14 bg-brand-oat rounded overflow-hidden shrink-0 border border-brand-sand/10">
                                <img
                                  src={item.product.image}
                                  alt={item.product.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="space-y-0.5">
                                <h4 className="font-serif font-bold text-brand-charcoal text-xs leading-snug">
                                  {item.product.name}
                                </h4>
                                <p className="text-[10px] text-brand-charcoal/60">
                                  Size: {item.size} | {item.product.colorName}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              {/* Count adjusting buttons */}
                              <div className="flex border border-brand-sand/40 rounded bg-white">
                                <button
                                  onClick={() => {
                                    setCartItems((prev) =>
                                      prev.map((it, i) =>
                                        i === idx ? { ...it, count: Math.max(1, it.count - 1) } : it
                                      )
                                    );
                                  }}
                                  className="px-2 py-0.5 text-brand-charcoal/60 hover:bg-brand-oat cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="px-2 font-mono text-[11px] self-center">{item.count}</span>
                                <button
                                  onClick={() => {
                                    setCartItems((prev) =>
                                      prev.map((it, i) =>
                                        i === idx ? { ...it, count: it.count + 1 } : it
                                      )
                                    );
                                  }}
                                  className="px-2 py-0.5 text-brand-charcoal/60 hover:bg-brand-oat cursor-pointer"
                                >
                                  +
                                </button>
                              </div>

                              <span className="font-mono font-bold text-brand-charcoal">
                                £{(item.product.price * item.count).toFixed(2)}
                              </span>

                              <button
                                onClick={() => setCartItems((prev) => prev.filter((_, i) => i !== idx))}
                                className="text-brand-accent p-1 hover:bg-rose-50 rounded cursor-pointer"
                                title="Remove item"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Promo Code section expander */}
                      <details className="group border border-brand-sand/20 rounded bg-brand-cream">
                        <summary className="p-3 text-xs font-mono font-bold uppercase text-brand-charcoal cursor-pointer flex justify-between items-center select-none">
                          <span>Got a promo discount code?</span>
                          <span className="text-[10px] text-brand-clay font-normal lowercase font-sans group-open:hidden">
                            click to expand
                          </span>
                        </summary>
                        <div className="p-3 pt-0 border-t border-brand-oat/55 space-y-2">
                          <form onSubmit={handleApplyPromo} className="flex gap-2">
                            <input
                              type="text"
                              value={promoCode}
                              onChange={(e) => setPromoCode(e.target.value)}
                              placeholder="e.g. WELCOME15"
                              className="w-full text-xs px-2.5 py-1.5 border border-brand-sand bg-white rounded uppercase focus:outline-none"
                            />
                            <button className="px-3 bg-brand-charcoal text-white text-[11px] rounded font-semibold shrink-0 cursor-pointer">
                              Apply Code
                            </button>
                          </form>
                          {promoApplied && (
                            <p className="text-[11px] text-emerald-800 font-medium">
                              ✓ Done — custom promo welcome discount applied. Saving £18.00!
                            </p>
                          )}
                          {promoError && (
                            <p className="text-[11px] text-brand-accent font-medium">
                              ⚠ {promoError}
                            </p>
                          )}
                        </div>
                      </details>

                      {/* Receipt Summary info */}
                      <div className="space-y-2 border-t border-brand-sand/30 pt-4 text-xs">
                        <div className="flex justify-between text-brand-charcoal/60 mt-1">
                          <span>Subtotal Items</span>
                          <span className="font-mono">£{cartSubtotal.toFixed(2)}</span>
                        </div>
                        {promoApplied && (
                          <div className="flex justify-between text-emerald-800">
                            <span>Promo Code Saving</span>
                            <span className="font-mono">-£18.00</span>
                          </div>
                        )}
                        <div className="flex justify-between text-brand-charcoal/60">
                          <span>Delivery</span>
                          <span className="font-mono">
                            {deliveryCharge === 0 ? 'Free standard delivery' : `£${deliveryCharge.toFixed(2)}`}
                          </span>
                        </div>
                        <div className="flex justify-between font-serif font-bold text-sm text-brand-charcoal border-t border-brand-oat pt-2">
                          <span>Total (inc. VAT)</span>
                          <span className="font-mono">£{cartTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Checkout Submit CTA with trust prompts */}
                      <div className="space-y-3 pt-2">
                        <button
                          onClick={() => { alert(`Purchase Simulated! Enjoy the strategic copywriting experience. Subtotal: £${cartTotal}`); setCartItems([]); }}
                          className="w-full text-center py-2.5 bg-brand-charcoal hover:bg-brand-clay text-white text-xs font-semibold rounded block cursor-pointer transition-transform duration-100 hover:scale-[1.01]"
                        >
                          {getCheckoutSubmitCopy(cartTotal)}
                        </button>
                        <div className="text-center space-y-1">
                          <p className="text-[10px] text-brand-charcoal/50">
                            🔒 <strong>Secure Checkout:</strong> Your details are fully encrypted.
                          </p>
                          <p className="text-[9px] text-brand-charcoal/40 italic">
                            Returns are free under our honest 30-day guarantee. We trust you.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* PAGE 5: SEARCH INPUT & PREDICTION */}
              {activeTouchpoint === 'search' && (
                <div className="space-y-5 text-left max-w-lg mx-auto animate-fade-in fade-duration-300">
                  <div className="space-y-1">
                    <label className="text-xs font-mono font-bold uppercase text-brand-charcoal">
                      Predictive Elastic Search
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search for a piece, a style, or a vibe..."
                        className="w-full text-xs p-3 pl-10 border border-brand-sand bg-white rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-clay font-display"
                      />
                      <Search className="w-4 h-4 text-brand-charcoal/50 absolute left-3 top-3.5" />
                    </div>
                  </div>

                  {searchQuery.trim().length > 0 ? (
                    <div className="border border-brand-sand/20 rounded-lg p-4 bg-white space-y-3 shadow-xs">
                      <div className="flex justify-between text-[11px] font-mono text-brand-charcoal/40 border-b border-brand-oat pb-1.5">
                        <span>Predicted matches for "{searchQuery}"</span>
                        <button onClick={() => setSearchQuery('')} className="underline text-brand-accent">Clear query</button>
                      </div>

                      {/* Mocked Search lists matches */}
                      <div className="space-y-2">
                        {PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()) || p.paragraph1.toLowerCase().includes(searchQuery.toLowerCase())).map((prod) => (
                          <div
                            key={prod.id}
                            onClick={() => { handleSelectPdpProduct(prod); setActiveTouchpoint('pdp'); }}
                            className="flex items-center justify-between p-2 rounded hover:bg-brand-oat/50 cursor-pointer text-xs"
                          >
                            <span className="font-serif font-bold text-brand-charcoal">{prod.name} — {prod.colorName}</span>
                            <span className="font-semibold text-brand-clay">£{prod.price}</span>
                          </div>
                        ))}
                        {PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && (
                          <div className="text-center py-4 space-y-1">
                            <p className="text-xs italic font-serif">Nothing matches '{searchQuery}' — yet.</p>
                            <p className="text-[10px] text-brand-charcoal/50">Let's try another angle: try searching for 'Blazer' or 'Dress'.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Popular slots */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono font-bold uppercase text-brand-charcoal/40 tracking-wider">
                          Trending Searches Right Now
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {['women\'s linen trousers UK', 'what to wear to a summer wedding', 'oversized blazer outfit ideas', 'sustainable organic linen'].map((tag) => (
                            <button
                              key={tag}
                              onClick={() => setSearchQuery(tag)}
                              className="px-2.5 py-1 bg-brand-cream border border-brand-sand/35 hover:bg-brand-oat rounded text-[10px] text-brand-charcoal tracking-wide transition-all cursor-pointer"
                            >
                              "{tag}"
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Popular Right now thumb boxes */}
                      <div className="space-y-2 pt-2 border-t border-brand-oat">
                        <span className="text-[10px] font-mono font-bold uppercase text-brand-charcoal/40 tracking-wider">
                          Popular Catalogue Items
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {PRODUCTS.slice(0, 3).map((prod) => (
                            <div
                              key={prod.id}
                              onClick={() => { handleSelectPdpProduct(prod); setActiveTouchpoint('pdp'); }}
                              className="p-2 border border-brand-sand/20 rounded hover:border-brand-sand transition-all cursor-pointer text-center bg-white space-y-1 group/thumb overflow-hidden"
                            >
                              <div className="w-full h-16 bg-brand-oat rounded overflow-hidden mb-1">
                                <img
                                  src={prod.image}
                                  alt={prod.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                                />
                              </div>
                              <span className="text-[10px] font-serif font-bold text-brand-charcoal line-clamp-1 block leading-tight">
                                {prod.name}
                              </span>
                              <span className="text-[9px] font-mono text-brand-clay block">£{prod.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* PAGE 6: WISHLIST RETENTION */}
              {activeTouchpoint === 'wishlist' && (
                <div className="space-y-5 text-left animate-fade-in fade-duration-300">
                  <div className="flex justify-between items-baseline border-b border-brand-oat pb-2">
                    <h2 className="text-lg font-serif font-bold text-brand-charcoal">
                      Your saved pieces ({wishlistItems.length})
                    </h2>
                    {wishlistItems.length > 0 && (
                      <button
                        onClick={() => { setShareWishlisted(true); setTimeout(() => setShareWishlisted(false), 2000); }}
                        className="text-xs text-brand-clay flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" /> Share wishlist hint
                      </button>
                    )}
                  </div>

                  {shareWishlisted && (
                    <div className="bg-emerald-50 border border-emerald-200 p-2 text-xs text-emerald-800 rounded font-sans inline-block">
                      Link copied — good luck with the hints.
                    </div>
                  )}

                  {wishlistItems.length === 0 ? (
                    <div className="text-center py-10 space-y-3">
                      <p className="text-sm font-serif italic text-brand-charcoal">Your wishlist is waiting...</p>
                      <p className="text-xs text-brand-charcoal/60 max-w-sm mx-auto">
                        Save pieces you love as you browse — we'll let you know if anything sells out or drops in price.
                      </p>
                      <button onClick={() => setActiveTouchpoint('collection')} className="px-4 py-2 bg-brand-charcoal text-white rounded text-xs font-semibold cursor-pointer">
                        Start Exploring Now →
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {wishlistItems.map((prodId) => {
                        const p = PRODUCTS.find((prod) => prod.id === prodId);
                        if (!p) return null;
                        return (
                          <div key={p.id} className="border border-brand-sand/30 bg-white p-3 rounded-xl space-y-3 relative flex flex-col justify-between overflow-hidden">
                            <button
                              onClick={() => toggleWishlist(p.id)}
                              className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-xs hover:bg-white rounded-full text-brand-charcoal shrink-0 cursor-pointer z-10 shadow-xs"
                            >
                              <X className="w-3 h-3" />
                            </button>

                            {/* Thumbnail and Alert labels */}
                            <div className="space-y-2">
                              <div className="w-full h-44 rounded-lg overflow-hidden bg-brand-oat relative">
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              {p.originalPrice ? (
                                <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 p-1.5 rounded text-[10px] font-serif italic">
                                  Good news — this dropped to £{p.price} (was £{p.originalPrice})
                                </div>
                              ) : p.sizes.some(s => p.stock[s] === 1) ? (
                                <div className="bg-amber-50 text-amber-800 border border-amber-100 p-1.5 rounded text-[10px] font-sans font-medium">
                                  Only 1 left in your size — just so you know.
                                </div>
                              ) : (
                                <div className="bg-brand-oat text-brand-charcoal p-1.5 rounded text-[10px] font-sans italic">
                                  This is moving quickly today.
                                </div>
                              )}

                              <h3 className="font-serif font-bold text-xs text-brand-charcoal leading-snug">
                                {p.name}
                              </h3>
                              <span className="font-mono text-xs font-bold text-[#8A7261] block">£{p.price}</span>
                            </div>

                            <button
                              onClick={() => { handleSelectPdpProduct(p); setActiveTouchpoint('pdp'); }}
                              className="w-full text-center py-1.5 bg-brand-charcoal hover:bg-brand-clay text-white text-[10px] font-mono rounded cursor-pointer"
                            >
                              CONFIGURE & ADD TO BAG
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* PAGE 7: LOOKBOOK / EDITORIAL */}
              {activeTouchpoint === 'lookbook' && (
                <div className="space-y-5 text-left animate-fade-in fade-duration-300">
                  <div className="space-y-1">
                    <h2 className="text-xl font-serif font-bold text-brand-charcoal">
                      The light edit — what we're wearing now.
                    </h2>
                    <p className="text-xs text-brand-charcoal/60 font-sans italic">
                      Every outline connected to authentic functional garments. Hover or click to explore the layers.
                    </p>
                  </div>

                  {/* Lookbook big shot and side coordinates */}
                  <div className="border border-brand-sand/20 rounded-xl p-5 bg-brand-oat/45 grid grid-cols-1 md:grid-cols-12 gap-5">
                    {/* Big illustrative lookbook card */}
                    <div className="md:col-span-7 h-52 bg-brand-sand/20 rounded-lg flex flex-col justify-center items-center text-center p-4">
                      <span className="text-[10px] font-mono text-brand-clay tracking-widest uppercase font-bold">
                        Lookbook Plate SS26
                      </span>
                      <h3 className="text-lg font-serif font-bold text-brand-charcoal mt-2 max-w-xs leading-tight italic">
                        "Linen blazers paired with Slate pleated wide-leg trousers."
                      </h3>
                      <p className="text-[10px] text-brand-charcoal/50 leading-relaxed max-w-xs mt-1.5">
                        Model wears the Linen Blazer in Warm Sand (size S) alongside Wide-Leg Tailored Trousers in Slate Gray (Size 10).
                      </p>
                    </div>

                    {/* Shoppable elements */}
                    <div className="md:col-span-5 h-full flex flex-col justify-between space-y-3">
                      <span className="text-[10px] font-mono font-bold uppercase text-brand-charcoal">
                        Shop this look
                      </span>

                      <div className="space-y-2 grow">
                        {PRODUCTS.slice(0, 2).map((prod) => (
                          <div key={prod.id} className="p-3 bg-white rounded-lg border border-brand-sand/15 flex justify-between items-center text-xs">
                            <div className="space-y-0.5">
                              <span className="font-serif font-bold text-brand-charcoal block line-clamp-1">{prod.name}</span>
                              <span className="text-[9px] text-brand-charcoal/50 block italic">From £{prod.price}</span>
                            </div>
                            <button
                              onClick={() => { handleSelectPdpProduct(prod); setActiveTouchpoint('pdp'); }}
                              className="px-2.5 py-1 bg-brand-charcoal hover:bg-brand-clay text-white text-[9px] font-semibold rounded cursor-pointer"
                            >
                              Buy Layer
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="bg-brand-cream border border-brand-sand/30 p-2.5 rounded text-[10px] text-brand-charcoal italic">
                        <strong>Stylist tips:</strong> "For packed travel weekend blazers, wear loose open with standard sandals, letting the stonewashed creases drape naturally."
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PAGE 8: SIZE & FIT CALCULATOR */}
              {activeTouchpoint === 'size_guide' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 text-left animate-fade-in fade-duration-300">
                  {/* Left: Input Calculator */}
                  <div className="md:col-span-6 space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-lg font-serif font-bold text-brand-charcoal">
                        Find your fit — every time.
                      </h2>
                      <p className="text-xs text-[#8A7261]">
                        Measure yourself in your underwear, with a soft tape measure. Don't pull it tight — you want the measurement, not the fantasy. Let's find your actual size:
                      </p>
                    </div>

                    <form onSubmit={handleCalculateSize} className="space-y-3 bg-white p-4 border border-brand-sand/20 rounded-xl">
                      <div className="space-y-1 text-xs">
                        <label className="font-semibold block">Height (cm)</label>
                        <input
                          type="number"
                          value={sizeCalc.height}
                          onChange={(e) => setSizeCalc({ ...sizeCalc, height: e.target.value })}
                          placeholder="e.g. 172"
                          className="w-full text-xs p-2 border border-brand-sand rounded"
                          required
                        />
                      </div>
                      <div className="space-y-1 text-xs">
                        <label className="font-semibold block">Waist circumference (cm)</label>
                        <input
                          type="number"
                          value={sizeCalc.waist}
                          onChange={(e) => setSizeCalc({ ...sizeCalc, waist: e.target.value })}
                          placeholder="e.g. 74"
                          className="w-full text-xs p-2 border border-brand-sand rounded"
                          required
                        />
                      </div>
                      <div className="space-y-1 text-xs">
                        <label className="font-semibold block">Chest/Bust measurement (cm)</label>
                        <input
                          type="number"
                          value={sizeCalc.bust}
                          onChange={(e) => setSizeCalc({ ...sizeCalc, bust: e.target.value })}
                          placeholder="e.g. 91"
                          className="w-full text-xs p-2 border border-brand-sand rounded"
                          required
                        />
                      </div>

                      <button type="submit" className="w-full text-center py-2 bg-brand-charcoal text-white text-xs font-semibold rounded cursor-pointer">
                        Find my size
                      </button>
                    </form>

                    {sizeSuggestion && (
                      <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg text-xs text-brand-charcoal leading-relaxed">
                        ★ <strong className="text-emerald-900 font-serif">Loom & Letter Suggestion:</strong>
                        <p className="mt-1 font-semibold text-brand-forest uppercase tracking-wider text-xs">
                          {sizeSuggestion}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right: Category Advice */}
                  <div className="md:col-span-6 space-y-4 font-sans text-xs">
                    <h3 className="font-mono font-bold uppercase text-brand-charcoal py-0.5 border-b border-brand-sand/40">
                      Honest Advice: Between Sizes?
                    </h3>

                    <div className="space-y-3 leading-relaxed">
                      <div className="p-3 bg-brand-cream rounded-lg">
                        <span className="font-serif italic font-bold text-brand-charcoal text-xs block">
                          Blazers & Structured Outerwear
                        </span>
                        <p className="text-[11px] text-brand-charcoal/70 mt-0.5">
                          "Go up — you want generous movement and air space in the shoulder joints."
                        </p>
                      </div>

                      <div className="p-3 bg-brand-cream rounded-lg">
                        <span className="font-serif italic font-bold text-brand-charcoal text-xs block">
                          Ribbed Knitwear & Dress Slots
                        </span>
                        <p className="text-[11px] text-brand-charcoal/70 mt-0.5">
                          "Go down for a highly fitted feel; organic rib recovers and compresses delightfully."
                        </p>
                      </div>

                      <div className="p-3 bg-brand-cream rounded-lg">
                        <span className="font-serif italic font-bold text-brand-charcoal text-xs block">
                          Waistline Pleated Trousers
                        </span>
                        <p className="text-[11px] text-brand-charcoal/70 mt-0.5">
                          "Fit the widest part of your skeletal frame (hip bones) and let the lower pleats drape freely."
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PAGE 9: LOYALTY DASHBOARD */}
              {activeTouchpoint === 'loyalty' && (
                <div className="space-y-6 text-left max-w-xl mx-auto animate-fade-in fade-duration-300">
                  <div className="space-y-1">
                    <h2 className="text-lg font-serif font-bold text-brand-charcoal">
                      Welcome back, friend. Good taste, as always.
                    </h2>
                    <span className="text-xs text-brand-charcoal/60">
                      Tier: <strong className="text-brand-clay font-mono">LOYAL MEMBER</strong> (Points balance earned automatically)
                    </span>
                  </div>

                  {/* points summary card */}
                  <div className="grid grid-cols-2 gap-4 bg-brand-oat hover:shadow-xs transition-shadow p-4 rounded-xl border border-brand-sand/30">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-brand-clay uppercase font-bold tracking-wider">
                        Available Points
                      </span>
                      <p className="text-3xl font-serif font-black text-brand-charcoal leading-none">
                        1,240 pts
                      </p>
                      <span className="text-[10px] text-brand-forest font-semibold block pt-1">
                        Worth <strong className="font-bold font-mono">£12.40</strong> to spend immediately on checkout
                      </span>
                    </div>

                    <div className="space-y-1 border-l border-brand-sand/40 pl-4 text-xs">
                      <span className="text-[10px] font-mono text-brand-clay uppercase font-semibold block">
                        Tier Progression
                      </span>
                      <p className="font-semibold text-brand-charcoal">
                        360 points to next tier
                      </p>
                      <p className="text-[10px] text-brand-charcoal/50 leading-relaxed italic">
                        Unlocks gratis dry cleaning collection pick-ups.
                      </p>
                    </div>
                  </div>

                  {/* Referral bonus */}
                  <div className="bg-white border border-brand-sand/20 rounded-lg p-4 space-y-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono bg-brand-forest/10 text-brand-forest px-2 py-0.5 rounded-full uppercase font-bold">
                        Referral Bonus
                      </span>
                      <h3 className="font-serif font-semibold text-sm text-brand-charcoal">
                        Give a friend £10. Get £10 for yourself.
                      </h3>
                      <p className="text-xs text-brand-charcoal/60">
                        Share your unique invite link. Once they complete their first wardrobe addition, we retroactively drop £10 off yours.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        readOnly
                        value="https://loomandletter.co/invite/referral_token"
                        className="w-full text-xs p-2 bg-brand-cream text-brand-charcoal/60 font-mono border border-brand-sand rounded"
                      />
                      <button
                        onClick={() => alert('Referral Link Copied!')}
                        className="px-3 py-2 bg-brand-charcoal text-white rounded text-xs font-semibold shrink-0 cursor-pointer"
                      >
                        Copy Link
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* PAGE 10: SALE PAGE */}
              {activeTouchpoint === 'sale' && (
                <div className="space-y-4 text-left animate-fade-in fade-duration-300">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2 border-b border-brand-oat pb-3">
                    <div>
                      <h2 className="text-xl font-serif font-bold text-brand-accent">
                        The sale — real reductions, curated.
                      </h2>
                      <span className="text-xs text-brand-charcoal/50">
                        Up to 60% off — updated as stock exits. Move quickly.
                      </span>
                    </div>

                    {/* Urgent Countdown */}
                    <div className="px-3 py-1.5 bg-brand-accent/15 border border-brand-accent text-brand-accent rounded-lg text-xs font-semibold flex items-center gap-1.5 font-mono">
                      <span>Sale Ends In:</span>
                      <strong>
                        {timeLeft.minutes}:{timeLeft.seconds < 10 ? `0${timeLeft.seconds}` : timeLeft.seconds}
                      </strong>
                    </div>
                  </div>

                  {/* Discounted catalog */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PRODUCTS.filter(p => p.discountPercent).map((p) => (
                      <div key={p.id} className="border border-brand-sand/35 rounded-xl bg-white p-3 flex gap-3 relative overflow-hidden">
                        <span className="absolute top-2.5 right-2.5 bg-brand-accent text-white font-mono font-bold text-[8px] px-2 py-0.5 rounded shadow-sm uppercase animate-pulse">
                          -{p.discountPercent}% OFF
                        </span>
                        {/* Imaginary thumb */}
                        <div className="w-24 h-24 bg-brand-oat rounded-lg shrink-0 flex items-center justify-center text-center p-2 font-serif font-bold text-xs">
                          {p.name}
                        </div>
                        <div className="flex flex-col justify-between grow">
                          <div className="space-y-1">
                            <span className="text-[9px] text-brand-clay font-mono font-bold uppercase block">Category: {p.category}</span>
                            <h4 className="font-serif font-bold text-brand-charcoal text-xs leading-tight">
                              {p.name}
                            </h4>
                            <div className="flex items-baseline gap-2 pt-1 text-xs">
                              <span className="font-bold text-brand-accent font-sans">£{p.price}</span>
                              <span className="text-[10px] line-through text-brand-charcoal/40 font-mono">£{p.originalPrice}</span>
                            </div>
                          </div>

                          <button
                            onClick={() => { handleSelectPdpProduct(p); setActiveTouchpoint('pdp'); }}
                            className="w-full text-center py-1.5 bg-brand-charcoal hover:bg-brand-clay text-white text-[10px] font-mono rounded cursor-pointer mt-2"
                          >
                            Explore Reductions
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PAGE 11: RETURNS & DELIVERY */}
              {activeTouchpoint === 'returns' && (
                <div className="space-y-6 text-left max-w-2xl mx-auto animate-fade-in fade-duration-300">
                  <div className="space-y-1 text-center">
                    <h2 className="text-xl font-serif font-bold text-brand-charcoal select-all">
                      Easy in. Easy out. No drama.
                    </h2>
                    <p className="text-xs text-brand-clay italic font-serif">
                      "Because online dressing ought to be low-friction and entirely safe."
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-mono font-bold uppercase text-brand-charcoal py-0.5 border-b border-brand-sand/40 block">
                        ⚓ Delivery Timelines & Charges
                      </span>
                      <ul className="space-y-3 text-xs leading-relaxed">
                        <li>
                          <strong>Standard Shipping:</strong> Free over £50, otherwise £3.99. Arrives in 3–5 working days packed in paper wrap.
                        </li>
                        <li>
                          <strong>Express Courier slot:</strong> £6.99. Guaranteed next-day if submitted before 1pm.
                        </li>
                        <li>
                          <strong>International:</strong> Available to 24 countries. Pricing and calculations rendered accurately at checkout gates.
                        </li>
                      </ul>
                    </div>

                    <div className="space-y-2.5 border-l border-brand-sand/20 sm:pl-5">
                      <span className="text-[10px] font-mono font-bold uppercase text-brand-charcoal py-0.5 border-b border-brand-sand/40 block">
                        🛡 We Trust You Sincere Return Policy
                      </span>
                      <p className="text-xs leading-relaxed text-brand-charcoal/80">
                        You have 30 days from delivery to return anything — no questions asked.
                      </p>
                      <div className="bg-brand-oat/55 border border-brand-sand/25 p-3 rounded text-xs font-serif italic font-medium">
                        "Items must be unworn and in original packaging. We trust you."
                      </div>
                      <p className="text-[10px] text-brand-charcoal/50 leading-relaxed font-sans">
                        Refunds land in your original banking account within 5 working days of our workshop scanning the returned parcel.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* PAGE 12: ABOUT / STORY */}
              {activeTouchpoint === 'about' && (
                <div className="space-y-5 text-left max-w-xl mx-auto animate-fade-in fade-duration-300">
                  <div className="space-y-1">
                    <h2 className="text-lg font-serif font-bold text-brand-charcoal">
                      Made for real wardrobes. Built to outlast trends.
                    </h2>
                    <span className="text-xs text-brand-charcoal/50">
                      Behind Loom & Letter • Founded in London, 2024.
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed font-serif italic text-brand-charcoal">
                    "We started because we were tired of the choice between things that looked good in photos and things that held up in real life. We wanted both — considered design, materials worth talking about, and prices that didn\'t require justification."
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-oat text-[11px] leading-relaxed">
                    <div className="space-y-1">
                      <span className="font-mono font-bold text-brand-clay uppercase block">The Organic Quota</span>
                      <span>
                        60% of our active garments spun from certified organic, dead-stock or recycled yarns. Targeting 90% by 2026.
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="font-mono font-bold text-brand-clay uppercase block">Plastic-free Pledge</span>
                      <span>
                        Every delivery wraps exclusively inside certified postbag cardboard or compostable starch pack sheets. Not some. All.
                      </span>
                    </div>
                  </div>
                </div>
              )}

            </main>

            {/* Custom Interactive Quick-Actions Footer bar */}
            <footer className="bg-brand-oat/45 border-t border-brand-sand/30 p-3 flex flex-wrap gap-2 justify-between items-center text-xs">
              <span className="text-[10.5px] text-brand-charcoal/60 font-sans">
                Simulator Cart: <strong>{cartItems.length} items</strong> (Subtotal: £{cartSubtotal.toFixed(2)})
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTouchpoint('cart')}
                  className="px-3 py-1.5 bg-brand-charcoal hover:bg-brand-clay text-white rounded text-[11px] font-semibold cursor-pointer"
                >
                  Configure Checkout Bag →
                </button>
              </div>
            </footer>
          </div>
        ) : (
          /* ANNOTATED BLUEPRINT GRAPHIC MODE */
          <div className="bg-white border border-brand-charcoal rounded-xl p-5 max-w-4xl mx-auto w-full text-left space-y-5">
            <div className="bg-brand-accent/5 p-4 rounded-lg flex gap-3">
              <Sparkles className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-mono uppercase font-bold text-brand-accent">
                  Copywriter Insight Breakdown
                </h4>
                <p className="text-xs text-brand-charcoal/80 leading-relaxed font-sans">
                  This segment analyzes why the copy choice on the <strong>{touchpoint.name}</strong> page secures massive conversion rate lifts.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <div className="space-y-3">
                <h3 className="font-mono font-bold uppercase text-xs text-brand-clay mb-2">
                  Psychological Tension Resolved
                </h3>

                <blockquote className="border-l-4 border-brand-clay pl-3 py-1 font-serif italic text-brand-charcoal text-xs">
                  "{touchpoint.toneExample}"
                </blockquote>

                <p className="text-xs leading-relaxed text-brand-charcoal/80">
                  {touchpoint.whyItWorks}
                </p>
              </div>

              <div className="space-y-3 border-t md:border-t-0 md:border-l border-brand-oat pt-3 md:pt-0 md:pl-5">
                <h3 className="font-mono font-bold uppercase text-xs text-brand-forest mb-2">
                  Tactility Framework Rules
                </h3>
                <ul className="space-y-2 text-xs">
                  {touchpoint.tips.map((tip, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="p-0.5 bg-brand-forest text-white rounded font-mono font-bold text-[8px] leading-none uppercase shrink-0 mt-0.5">
                        Tip {idx + 1}
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Keyword Targets */}
            <div className="bg-brand-cream border border-brand-sand/30 p-3.5 rounded-lg space-y-1.5">
              <span className="text-[10px] font-mono font-bold uppercase text-brand-charcoal/60 tracking-wider block">
                Target High-Intent SEO Search Queries Linked to this page:
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {['women\'s linen trousers UK', 'what to wear to a summer wedding', 'oversized blazer outfit ideas', 'sustainable organic clothing'].map((word) => (
                  <span key={word} className="px-2 py-0.5 bg-white border border-brand-sand/40 font-mono text-[10px] text-[#715D50] rounded">
                    "{word}"
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
