import { useState } from 'react';
import {
  Sparkles,
  Zap,
  TrendingUp,
  BookOpen,
  ArrowRight,
  Smile,
  ShieldCheck,
  Check,
  Award,
  Flame,
  Star,
  ShoppingBag,
  HelpCircle,
  MessageSquare,
  ThumbsUp
} from 'lucide-react';
import { PRODUCTS } from './data';
import { Product } from './types';
import PageShowroom from './components/PageShowroom';
import ABTestingQueue from './components/ABTestingQueue';
import BrandVoiceBuilder from './components/BrandVoiceBuilder';

export default function App() {
  const [activeTab, setActiveTab] = useState<'store' | 'ab_queue' | 'voice_builder'>('store');
  const [activeTouchpoint, setActiveTouchpoint] = useState<string>('homepage');
  
  // A/B test active indices state
  const [activeOptions, setActiveOptions] = useState<Record<string, number>>({
    test_pdp_cta: 2, // Default to Option C: ADD TO MY BAG (Optimized)
    test_free_shipping: 1, // Default to Option B: Dynamic threshold (Optimized)
    test_homepage_hero: 1, // Default to Option B: SHOP THE EDIT (Optimized)
    test_checkout_total: 1, // Default to Option B: Place order with price (Optimized)
    test_email_incentive: 1, // Default to Option B: CLAIM MY 15% OFF (Optimized)
  });

  // Master optimization state
  const [isFullyOptimized, setIsFullyOptimized] = useState<boolean>(true);

  // Cart and wishlist persistent states
  const [cartItems, setCartItems] = useState<{ product: Product; size: string; count: number }[]>([
    { product: PRODUCTS[0], size: 'S', count: 1 } // Prepopulating with Linen Blazer so the cart has contents right away!
  ]);
  const [wishlistItems, setWishlistItems] = useState<string[]>(['midi-dress']);

  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.count, 0);

  // Handle master toggle selection
  const handleToggleMasterOptimization = (optimize: boolean) => {
    setIsFullyOptimized(optimize);
    if (optimize) {
      setActiveOptions({
        test_pdp_cta: 2, // ADD TO MY BAG
        test_free_shipping: 1, // Dynamic threshold
        test_homepage_hero: 1, // SHOP THE EDIT
        test_checkout_total: 1, // Price included in checkout
        test_email_incentive: 1, // CLAIM MY 15% OFF
      });
    } else {
      setActiveOptions({
        test_pdp_cta: 0, // ADD TO CART
        test_free_shipping: 0, // Static bar
        test_homepage_hero: 0, // SHOP NOW
        test_checkout_total: 0, // Place order
        test_email_incentive: 0, // SUBSCRIBE
      });
    }
  };

  const handleSelectOption = (testId: string, index: number) => {
    setActiveOptions((prev) => {
      const updated = { ...prev, [testId]: index };
      // If any baseline option is selected, master switch is no longer fully optimized
      const hasBaseline = Object.entries(updated).some(([id, idx]) => idx === 0);
      setIsFullyOptimized(!hasBaseline);
      return updated;
    });
  };

  const getConversionRating = () => {
    let score = 2.1; // industry standard baseline
    const pdp = activeOptions['test_pdp_cta'] ?? 0;
    const shipping = activeOptions['test_free_shipping'] ?? 0;
    const hero = activeOptions['test_homepage_hero'] ?? 0;
    const checkout = activeOptions['test_checkout_total'] ?? 0;
    const email = activeOptions['test_email_incentive'] ?? 0;

    if (pdp === 1) score += 0.8;
    if (pdp === 2) score += 1.46;
    if (shipping === 1) score += 1.1;
    if (hero === 1) score += 0.5;
    if (checkout === 1) score += 0.84;
    if (email === 1) score += 0.42;

    return parseFloat(score.toFixed(2));
  };

  const activeRating = getConversionRating();

  return (
    <div className="min-h-screen bg-brand-cream py-6 px-4 md:px-8 space-y-8" id="root-layout">
      {/* 1. Brand Showcase Header Block */}
      <header className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-brand-sand/30 pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="p-1 bg-brand-charcoal text-white rounded font-serif italic text-sm tracking-wide">
              L&L
            </span>
            <span className="text-[11px] font-mono tracking-widest text-[#937C6D] uppercase font-bold">
              Conversion Architecture Lab
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-black text-brand-charcoal tracking-tight">
            Loom & Letter
          </h1>
          <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed font-sans mt-1">
            An interactive simulator showcasing the <strong className="text-brand-charcoal font-semibold">Fashion Conversion Copywriting Strategy</strong>. Turn abstract copy principles into physical clicking customer experiences.
          </p>
        </div>

        {/* Master Performance Counter Panel */}
        <div className="bg-white border border-brand-charcoal hover:border-brand-clay transition-all rounded-xl p-4 shadow-xs shrink-0 flex items-center gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase text-brand-clay block">
              Estimated Store Conversion Rate
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono font-black text-brand-charcoal tracking-tight">
                {activeRating}%
              </span>
              <span className="text-xs font-semibold text-brand-forest">
                {activeRating > 2.1 ? `+${((activeRating - 2.1) / 2.1 * 100).toFixed(0)}% Lift ✓` : 'Baseline'}
              </span>
            </div>
            <p className="text-[9.5px] text-brand-charcoal/50 leading-none">
              Industry Standard Average: <strong className="font-mono">2.1%</strong>
            </p>
          </div>

          <div className="h-12 w-px bg-brand-oat"></div>

          {/* Master Optimization Toggler */}
          <div className="space-y-1.5 flex flex-col">
            <span className="text-[10px] font-mono uppercase font-bold tracking-tight text-neutral-500">
              Master Swinger
            </span>
            <div className="inline-flex bg-brand-oat p-1 rounded-lg">
              <button
                onClick={() => handleToggleMasterOptimization(false)}
                className={`px-2 py-1 text-[10px] uppercase font-mono font-bold rounded cursor-pointer ${
                  !isFullyOptimized ? 'bg-brand-clay text-white shadow-xs' : 'text-brand-charcoal/60'
                }`}
              >
                Standard
              </button>
              <button
                onClick={() => handleToggleMasterOptimization(true)}
                className={`px-2 py-1 text-[10px] uppercase font-mono font-bold rounded cursor-pointer ${
                  isFullyOptimized ? 'bg-brand-forest text-white shadow-xs' : 'text-brand-charcoal/60'
                }`}
              >
                Optimized
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Direct Strategic copy Decisions - Praise Block */}
      <section className="max-w-7xl mx-auto bg-white border border-brand-sand/40 rounded-xl p-5 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-brand-oat text-brand-charcoal text-xs font-bold font-mono flex items-center justify-center">
              1
            </span>
            <h4 className="font-serif font-bold text-xs text-brand-charcoal uppercase tracking-wide">
              Absolute Return Trust
            </h4>
          </div>
          <p className="font-serif italic text-brand-charcoal font-medium text-[11.5px] leading-relaxed">
            "Items must be unworn and in original packaging. We trust you."
          </p>
          <p className="text-[11px] text-brand-charcoal/60 leading-relaxed font-sans">
            Costs absolutely nothing to commit. Signals reciprocal goodwill, resulting in instant pre-purchase security checkout escalations.
          </p>
        </div>

        <div className="space-y-2 border-t md:border-t-0 md:border-l border-brand-oat pt-3 md:pt-0 md:pl-5">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-brand-oat text-brand-charcoal text-xs font-bold font-mono flex items-center justify-center">
              2
            </span>
            <h4 className="font-serif font-bold text-xs text-brand-charcoal uppercase tracking-wide">
              WITTY & HONEST CALIBRATION
            </h4>
          </div>
          <p className="font-serif italic text-brand-charcoal font-medium text-[11.5px] leading-relaxed">
            "Don't pull it tight — you want the measurement, not the fantasy."
          </p>
          <p className="text-[11px] text-brand-charcoal/60 leading-relaxed font-sans">
            A small humorous, remarkably transparent clause. Relieves sizing insecurities and turns generic charts into delightful conversion points.
          </p>
        </div>

        <div className="space-y-2 border-t md:border-t-0 md:border-l border-brand-oat pt-3 md:pt-0 md:pl-5">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-brand-oat text-brand-charcoal text-xs font-bold font-mono flex items-center justify-center">
              3
            </span>
            <h4 className="font-serif font-bold text-xs text-brand-charcoal uppercase tracking-wide">
              Banish Shock Checkout CTA
            </h4>
          </div>
          <p className="font-serif italic text-brand-charcoal font-medium text-[11.5px] leading-relaxed">
            "Place your order — £{cartSubtotal > 0 ? (cartSubtotal - (cartSubtotal >= 50 ? 0 : 3.99) - (cartSubtotal >= 50 && cartSubtotal < 100 ? 18 : 0)).toFixed(2) : '124.00'}"
          </p>
          <p className="text-[11px] text-brand-charcoal/60 leading-relaxed font-sans">
            Embedding values on top of checkout buttons dismantles final basket second-thoughts. High-converting brands run this transparency standard.
          </p>
        </div>
      </section>

      {/* 3. Interactive Main Tabs */}
      <section className="max-w-7xl mx-auto space-y-6">
        <div className="flex border-b border-brand-sand/30 gap-1.5 overflow-x-auto text-[13px] font-display font-semibold text-brand-charcoal/60 pb-1">
          <button
            onClick={() => setActiveTab('store')}
            className={`px-4 py-2 border-b-2 font-display text-xs md:text-sm tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'store'
                ? 'border-brand-charcoal text-brand-charcoal font-bold'
                : 'border-transparent hover:text-brand-charcoal'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            1. Boutique Experience Preview
          </button>
          <button
            onClick={() => setActiveTab('ab_queue')}
            className={`px-4 py-2 border-b-2 font-display text-xs md:text-sm tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'ab_queue'
                ? 'border-brand-charcoal text-brand-charcoal font-bold'
                : 'border-transparent hover:text-brand-charcoal'
            }`}
          >
            <Zap className="w-4 h-4 text-brand-accent fill-brand-accent/10" />
            2. High-Impact A/B Queue
          </button>
          <button
            onClick={() => setActiveTab('voice_builder')}
            className={`px-4 py-2 border-b-2 font-display text-xs md:text-sm tracking-wide transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'voice_builder'
                ? 'border-brand-charcoal text-brand-charcoal font-bold'
                : 'border-transparent hover:text-brand-charcoal'
            }`}
          >
            <Sparkles className="w-4 h-4 text-brand-clay" />
            3. Voice Sandbox & AI Enhancer
          </button>
        </div>

        {/* Dynamic renders based on Active Tabs */}
        {activeTab === 'store' && (
          <PageShowroom
            activeTouchpoint={activeTouchpoint}
            setActiveTouchpoint={setActiveTouchpoint}
            activeOptions={activeOptions}
            cartItems={cartItems}
            setCartItems={setCartItems}
            wishlistItems={wishlistItems}
            setWishlistItems={setWishlistItems}
          />
        )}

        {activeTab === 'ab_queue' && (
          <ABTestingQueue
            activeOptions={activeOptions}
            onSelectOption={handleSelectOption}
          />
        )}

        {activeTab === 'voice_builder' && (
          <BrandVoiceBuilder />
        )}
      </section>

      {/* Footer Disclaimer */}
      <footer className="max-w-7xl mx-auto pt-8 border-t border-brand-sand/30 text-center space-y-2">
        <p className="text-[11px] text-brand-charcoal/50 leading-relaxed max-w-lg mx-auto">
          Loom & Letter conversion sandbox engineered by the AI Coding Agent based on high-performance retail behavioral psychology parameters. All copywriting elements are fully editable.
        </p>
        <div className="flex items-center justify-center gap-4 text-[10px] text-brand-clay font-mono">
          <span>Standard AOV Lift: +18.2%</span>
          <span>•</span>
          <span>Add-To-Bag Lifts: up to +14.6%</span>
          <span>•</span>
          <span>Zero Fake Urgency Cues</span>
        </div>
      </footer>
    </div>
  );
}
