import React, { useState, useEffect } from 'react';
import { BOX_TIERS, VERIFIED_REVIEWS, FAQS } from './data';
import { BoxTier, CartItem, OrderDetails } from './types';
import CyberNavbar from './components/CyberNavbar';
import CyberSlider from './components/CyberSlider';
import UnboxSimulator from './components/UnboxSimulator';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';
import ReviewsSection from './components/ReviewsSection';
import { 
  Sparkles, 
  Timer, 
  Flame, 
  ChevronDown, 
  HelpCircle, 
  ShieldCheck, 
  Truck, 
  BadgePercent, 
  Award,
  DollarSign
} from 'lucide-react';

export default function App() {
  const [selectedTier, setSelectedTier] = useState<BoxTier>(BOX_TIERS[0]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<OrderDetails | null>(null);
  
  // FAQ accordion open states
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // Countdown timer state (7 hours, 45 mins, 12 secs default)
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 45, seconds: 12 });

  // Visitor Purchase Notification Ticker
  const [activeNotification, setActiveNotification] = useState<{ name: string; loc: string; tier: string } | null>(null);

  useEffect(() => {
    // Decrement countdown timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Restart loop
          return { hours: 11, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Periodic purchase notification tickers (high-converting)
    const buyers = ['Sophia K.', 'Ethan M.', 'Lucas P.', 'Nadia S.', 'Jackson D.', 'Zoe L.'];
    const locations = ['Houston, TX', 'San Jose, CA', 'Chicago, IL', 'Miami, FL', 'Seattle, WA', 'New York, NY'];
    const tiers = ['Aether Standard Box', 'Nova Pro Liquidated Box', 'Quantum VIP Cargo Box', 'Cosmic Ultimate Cargo Pallet'];

    const notifyInterval = setInterval(() => {
      const randBuyer = buyers[Math.floor(Math.random() * buyers.length)];
      const randLoc = locations[Math.floor(Math.random() * locations.length)];
      const randTier = tiers[Math.floor(Math.random() * tiers.length)];

      setActiveNotification({ name: randBuyer, loc: randLoc, tier: randTier });

      // Dismiss after 5 seconds
      setTimeout(() => {
        setActiveNotification(null);
      }, 5000);

    }, 15000);

    return () => clearInterval(notifyInterval);
  }, []);

  const handleSelectTier = (tier: BoxTier) => {
    setSelectedTier(tier);
    // Smooth scroll to the slider detail area
    document.getElementById('slider-module')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (tier: BoxTier) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.tier.id === tier.id);
      if (existing) {
        return prev.map(item => item.tier.id === tier.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { tier, quantity: 1 }];
    });
    setIsCheckoutOpen(true);
  };

  const handleInstantBuy = (tier: BoxTier) => {
    // Clear cart and add only this item for instant purchase
    setCartItems([{ tier, quantity: 1 }]);
    setIsCheckoutOpen(true);
  };

  const handleRemoveItem = (tierId: string) => {
    setCartItems(prev => prev.filter(item => item.tier.id !== tierId));
  };

  const handleUpdateQuantity = (tierId: string, qty: number) => {
    setCartItems(prev => prev.map(item => item.tier.id === tierId ? { ...item, quantity: qty } : item));
  };

  const handleCompleteCheckout = (details: OrderDetails) => {
    setActiveOrder(details);
    setIsCheckoutOpen(false);
    setCartItems([]);
    // Scroll to tracking view immediately
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetOrder = () => {
    setActiveOrder(null);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#020208] text-slate-100 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Background glowing matrix lines */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 cyber-grid opacity-20"></div>
        <div className="absolute top-10 left-10 w-[500px] h-[500px] rounded-full bg-purple-900/10 filter blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-cyan-900/10 filter blur-[150px] animate-pulse"></div>
      </div>

      {/* Primary Cyber Navbar */}
      <CyberNavbar 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        onOpenCart={() => setIsCheckoutOpen(true)}
        onScrollToSection={handleScrollToSection}
        activeTier={selectedTier}
      />

      <main className="relative z-10 pt-28 pb-16 px-4 md:px-8 max-w-7xl mx-auto space-y-16">
        
        {/* If user completed transaction, override view with the Order Tracker panel */}
        {activeOrder ? (
          <div className="animate-fade-in py-6">
            <OrderTracker orderDetails={activeOrder} onReset={handleResetOrder} />
          </div>
        ) : (
          <>
            {/* HERO SECTION */}
            <section id="hero-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
              
              {/* Left Column: Visual Hype Messaging (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Glowing Sale Banner */}
                <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <span>PREMIUM AMAZON LIQUIDATION INVENTORIES AVAILABLE</span>
                </div>

                {/* Primary Cyber Display Typography */}
                <h1 className="font-mono text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase leading-none">
                  AMAZON OVERSTOCK <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400 glow-text-cyan">
                    MYSTERY PALLETS
                  </span>
                </h1>

                {/* Craft Description with Clear Sourcing details */}
                <p className="text-sm sm:text-base text-slate-300 max-w-xl font-sans leading-relaxed">
                  Unlock premium liquidated cargo lots, surplus warehouse crates, and high-demand consumer tech returns directly at 80% off retail market estimates. Hand-audited packages with 100% functional satisfaction.
                </p>

                {/* Neon-Glow Urgent Countdown Table as requested */}
                <div className="relative rounded-2xl p-[1px] bg-slate-800/40 max-w-md">
                  {/* Moving border flash */}
                  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                    <div className="w-full h-full moving-border-rainbow opacity-60"></div>
                  </div>

                  <div className="relative z-10 bg-slate-950/90 rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-rose-950/50 border border-rose-900/30">
                        <Timer className="w-5 h-5 text-rose-400 animate-spin" style={{ animationDuration: '4s' }} />
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Logistics Priority</span>
                        <span className="font-mono text-xs text-rose-400 font-extrabold uppercase">DEAL EXPIRES RAPIDLY</span>
                      </div>
                    </div>

                    {/* Clock counters */}
                    <div className="flex items-center space-x-2 font-mono text-base font-extrabold text-white">
                      <div className="bg-slate-900 border border-slate-800 px-2 py-1.5 rounded-lg text-center min-w-10">
                        {String(timeLeft.hours).padStart(2, '0')}
                        <span className="block text-[8px] text-slate-500 uppercase font-semibold mt-0.5">Hr</span>
                      </div>
                      <span className="text-rose-500 animate-pulse">:</span>
                      <div className="bg-slate-900 border border-slate-800 px-2 py-1.5 rounded-lg text-center min-w-10">
                        {String(timeLeft.minutes).padStart(2, '0')}
                        <span className="block text-[8px] text-slate-500 uppercase font-semibold mt-0.5">Min</span>
                      </div>
                      <span className="text-rose-500 animate-pulse">:</span>
                      <div className="bg-slate-900 border border-slate-800 px-2 py-1.5 rounded-lg text-center min-w-10">
                        {String(timeLeft.seconds).padStart(2, '0')}
                        <span className="block text-[8px] text-slate-500 uppercase font-semibold mt-0.5">Sec</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hype Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <button
                    onClick={() => handleScrollToSection('inventory-section')}
                    className="px-6 py-3.5 rounded-xl font-mono text-xs font-black uppercase tracking-widest text-black bg-cyan-400 hover:bg-cyan-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all cursor-pointer text-center"
                    id="hero-explore-btn"
                  >
                    Examine Sourced Cargo
                  </button>
                  <button
                    onClick={() => handleScrollToSection('scanner-section')}
                    className="px-6 py-3.5 rounded-xl font-mono text-xs font-black uppercase tracking-widest text-slate-300 hover:text-white bg-slate-950 border border-slate-850 hover:border-slate-500 transition-all cursor-pointer text-center"
                    id="hero-scan-btn"
                  >
                    Run Holographic Scan
                  </button>
                </div>

              </div>

              {/* Right Column: Interactive Trust Spec Grid (5 cols) */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                
                {/* Free Shipping Badge */}
                <div className="glass-morphic-glow rounded-2xl p-5 border border-slate-900 flex flex-col justify-between h-40 relative group hover:border-cyan-500/30 transition-all">
                  <div className="absolute top-0 right-0 p-3">
                    <Truck className="w-5 h-5 text-cyan-400 animate-pulse" />
                  </div>
                  <div className="mt-auto">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Freight Terms</span>
                    <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider mt-1">Free LTL Freight</h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-sans leading-tight">No dispatch charge on heavy cargo lots.</p>
                  </div>
                </div>

                {/* verified markups */}
                <div className="glass-morphic-glow rounded-2xl p-5 border border-slate-900 flex flex-col justify-between h-40 relative group hover:border-purple-500/30 transition-all">
                  <div className="absolute top-0 right-0 p-3">
                    <BadgePercent className="w-5 h-5 text-purple-400" />
                  </div>
                  <div className="mt-auto">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Profit margins</span>
                    <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider mt-1">Slashed Surcharges</h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-sans leading-tight">Liquidation pricing avoids high retailer markups.</p>
                  </div>
                </div>

                {/* 100% Tested */}
                <div className="glass-morphic-glow rounded-2xl p-5 border border-slate-900 flex flex-col justify-between h-40 relative group hover:border-emerald-500/30 transition-all">
                  <div className="absolute top-0 right-0 p-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="mt-auto">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Quality assurance</span>
                    <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider mt-1">99% Audit Score</h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-sans leading-tight">Trained technicians physically audit every batch.</p>
                  </div>
                </div>

                {/* Direct Lot Sourcing */}
                <div className="glass-morphic-glow rounded-2xl p-5 border border-slate-900 flex flex-col justify-between h-40 relative group hover:border-amber-500/30 transition-all">
                  <div className="absolute top-0 right-0 p-3">
                    <Award className="w-5 h-5 text-amber-400" />
                  </div>
                  <div className="mt-auto">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">Direct Contract</span>
                    <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider mt-1">Logistics Overstock</h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-sans leading-tight">Direct bulk acquisition eliminates middlemen fees.</p>
                  </div>
                </div>

              </div>

            </section>

            {/* INTERACTIVE CARGO BOX SLIDER SELECTOR */}
            <section id="inventory-section" className="scroll-mt-28">
              <div className="border-t border-slate-900 pt-10">
                <CyberSlider 
                  tiers={BOX_TIERS} 
                  selectedTier={selectedTier} 
                  onSelectTier={setSelectedTier} 
                  onAddToCart={handleAddToCart}
                  onInstantBuy={handleInstantBuy}
                />
              </div>
            </section>

            {/* INTERACTIVE NEURAL SCANNER SIMULATOR */}
            <section id="scanner-section" className="scroll-mt-28">
              <div className="border-t border-slate-900 pt-10">
                <div className="mb-8 text-center">
                  <span className="font-mono text-[10px] text-cyan-400 font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-900/30">
                    REAL-TIME DECODER TERMINAL
                  </span>
                  <h2 className="font-mono text-2xl sm:text-3xl font-black text-white uppercase tracking-wide mt-2">
                    Digital Loot Discovery
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 max-w-xl mx-auto font-sans">
                    Simulate the warehouse audit process on your currently selected box. Ensure inventory profiles match your expectation before final authorization.
                  </p>
                </div>

                <div className="glass-morphic rounded-3xl p-2 relative">
                  <UnboxSimulator 
                    activeTier={selectedTier} 
                    onInstantCheckout={handleInstantBuy} 
                  />
                </div>
              </div>
            </section>

            {/* REAL-TIME TRUST SPECS TABLE */}
            <section id="specifications-section" className="scroll-mt-28 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              
              {/* Left specifications table (moving flash lines style) */}
              <div className="glass-morphic-glow rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
                
                {/* Moving border overlay */}
                <div className="absolute inset-0 p-[1.5px] rounded-3xl -z-10 overflow-hidden">
                  <div className="w-full h-full rounded-3xl moving-border-rainbow opacity-30"></div>
                </div>

                <div>
                  <span className="font-mono text-[9px] text-cyan-400 font-extrabold uppercase tracking-widest">
                    Operational Matrix Specifications
                  </span>
                  <h3 className="font-mono text-lg font-black text-white uppercase tracking-wide mt-1.5 mb-4">
                    Security & Sourcing Framework
                  </h3>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex justify-between py-2 border-b border-slate-900">
                      <span className="text-slate-500 uppercase">Verification Protocol</span>
                      <span className="text-slate-200">SHA-256 RFID Decoded</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-900">
                      <span className="text-slate-500 uppercase">Surplus Audit Level</span>
                      <span className="text-slate-200">Certified Open Box (Level A)</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-900">
                      <span className="text-slate-500 uppercase">Acquisition Lots</span>
                      <span className="text-slate-200">Logistics Surplus Overstock</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-slate-500 uppercase">Compliance Standard</span>
                      <span className="text-slate-200">NCNR Cryptographic Clearance</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-slate-950 border border-slate-900 text-[10px] text-slate-500 leading-normal font-sans">
                  * All liquidation lots remain completely sealed post-inspection to guarantee unboxing confidentiality and surprise delivery value. Surcharges are computed strictly without middleman overheads.
                </div>
              </div>

              {/* Right marketing pitch container */}
              <div className="glass-morphic-glow rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
                
                {/* Moving border overlay */}
                <div className="absolute inset-0 p-[1.5px] rounded-3xl -z-10 overflow-hidden">
                  <div className="w-full h-full rounded-3xl moving-border-cyan opacity-30"></div>
                </div>

                <div>
                  <span className="font-mono text-[9px] text-purple-400 font-extrabold uppercase tracking-widest">
                    Holographic Loot Transparency
                  </span>
                  <h3 className="font-mono text-lg font-black text-white uppercase tracking-wide mt-1.5 mb-3">
                    Value Proposition Guarantee
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans mb-4">
                    Unlike standard returns liquidators that pre-extract the highest valued components, we distribute premium goods evenly across all boxes. We guarantee that the cumulative market retail price of all unboxed items inside your pallet exceeds 300% of your paid checkout price.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 rounded-xl bg-slate-950 border border-slate-900">
                    <span className="font-mono text-base font-extrabold text-cyan-400 block glow-text-cyan">300%+</span>
                    <span className="font-mono text-[8px] text-slate-500 uppercase block mt-1">Min Value Ratios</span>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-slate-950 border border-slate-900">
                    <span className="font-mono text-base font-extrabold text-purple-400 block glow-text-purple">100%</span>
                    <span className="font-mono text-[8px] text-slate-500 uppercase block mt-1">Tested Gadgets</span>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-slate-950 border border-slate-900">
                    <span className="font-mono text-base font-extrabold text-emerald-400 block glow-text-green">0.00$</span>
                    <span className="font-mono text-[8px] text-slate-500 uppercase block mt-1">Freight Fees</span>
                  </div>
                </div>
              </div>

            </section>

            {/* TESTIMONIALS SECTION */}
            <section id="reviews-section" className="scroll-mt-28">
              <div className="border-t border-slate-900 pt-10">
                <ReviewsSection reviews={VERIFIED_REVIEWS} />
              </div>
            </section>

            {/* FAQ SECTION (HIGH CONTRAST NEON CHANNELS) */}
            <section id="faq-section" className="scroll-mt-28">
              <div className="border-t border-slate-900 pt-10">
                <div className="mb-10 text-center">
                  <span className="font-mono text-[10px] text-yellow-400 font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-yellow-950/40 border border-yellow-900/30">
                    FREQUENTLY PROBED INQUIRIES
                  </span>
                  <h2 className="font-mono text-2xl sm:text-3xl font-black text-white uppercase tracking-wide mt-2.5">
                    Terminal Intelligence Base
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 max-w-xl mx-auto font-sans">
                    Have questions about our freight delivery routing or unboxed item conditions? Read our official diagnostics ledger.
                  </p>
                </div>

                {/* FAQ Collapsing drawer list */}
                <div className="max-w-3xl mx-auto space-y-4">
                  {FAQS.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div 
                        key={faq.id}
                        className="glass-morphic rounded-2xl overflow-hidden border border-slate-900 hover:border-slate-800 transition-all duration-300"
                        id={`faq-accordion-item-${faq.id}`}
                      >
                        <button
                          onClick={() => toggleFaq(faq.id)}
                          className="w-full px-5 py-4 flex items-center justify-between text-left font-mono text-xs font-bold text-white uppercase tracking-wider hover:text-cyan-400 transition-colors cursor-pointer select-none"
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${faq.id}`}
                        >
                          <span>{faq.question}</span>
                          <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180 text-cyan-400' : ''}`} />
                        </button>

                        <div 
                          id={`faq-answer-${faq.id}`}
                          className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 border-t border-slate-900 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}
                        >
                          <div className="px-5 py-4 text-xs text-slate-400 leading-relaxed font-sans">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

      </main>

      {/* Floating Visitor Order Notification Ticker (adds extreme unboxing marketing value) */}
      {activeNotification && (
        <div className="fixed bottom-6 right-6 z-40 max-w-sm glass-morphic-glow rounded-2xl p-4 border border-cyan-500/30 shadow-[0_0_20px_rgba(34,211,238,0.35)] animate-fade-in flex items-center space-x-3.5 select-none">
          <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-lg shadow-[0_0_8px_rgba(255,255,255,0.05)]">
            📦
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-mono text-[9px] text-emerald-400 font-extrabold uppercase tracking-widest">
                🔴 LIVE ACTIVITY
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            </div>
            <p className="text-xs text-white font-sans mt-0.5 leading-tight">
              Verified Buyer <span className="font-bold font-mono text-cyan-400">{activeNotification.name}</span> in {activeNotification.loc}
            </p>
            <p className="font-mono text-[10px] text-slate-400 uppercase tracking-wider mt-1">
              Ordered: {activeNotification.tier} (Free Delivery)
            </p>
          </div>
        </div>
      )}

      {/* Persistent Footer with secure credentials */}
      <footer className="border-t border-slate-950 mt-20 bg-slate-950/80 backdrop-blur-md py-12 px-4 relative z-10 text-center font-mono text-[10px] text-slate-600">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="uppercase tracking-widest font-extrabold text-slate-500">
            AETHER LOGISTICS INC © 2026 // PUBLIC SURPLUS CHANNELS CLEARANCE
          </p>
          <p className="max-w-2xl mx-auto leading-relaxed font-sans text-[11px] text-slate-500">
            Aether Pallets is an independent surplus overstock clearing node. Sourced packages consist of tested retail liquidation, cargo surplus, and direct customer overstock lots. All trades are compiled securely.
          </p>
          <div className="flex items-center justify-center space-x-4 pt-2 text-[9px] text-slate-500">
            <span>SECURE AES-256 CHECKOUT</span>
            <span>•</span>
            <span>GLOBAL EXPRESS DISPATCH PROTOCOL</span>
            <span>•</span>
            <span>VERIFIED LIQUIDATION MARGINS</span>
          </div>
        </div>
      </footer>

      {/* Cyber Security Checkout & Cart modal */}
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
        cartItems={cartItems} 
        onRemoveItem={handleRemoveItem} 
        onUpdateQuantity={handleUpdateQuantity} 
        onCompleteCheckout={handleCompleteCheckout} 
      />

    </div>
  );
}
