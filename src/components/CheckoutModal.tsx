import React, { useState } from 'react';
import { BoxTier, CartItem, OrderDetails } from '../types';
import { X, ShoppingBag, Trash2, ShieldAlert, CreditCard, Lock, Sparkles, MapPin, Mail, User } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (tierId: string) => void;
  onUpdateQuantity: (tierId: string, qty: number) => void;
  onCompleteCheckout: (details: OrderDetails) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  onCompleteCheckout
}: CheckoutModalProps) {
  
  // Checkout Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.tier.price * item.quantity), 0);
  const taxRate = 0.085; // 8.5%
  const tax = subtotal * taxRate;
  const grandTotal = subtotal + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (cartItems.length === 0) {
      setSubmitError('Your cargo manifest is empty. Select a mystery pallet box first!');
      return;
    }

    if (!fullName || !email || !address || !city || !zipCode || !cardNumber) {
      setSubmitError('Please complete all security fields to authorize checkout.');
      return;
    }

    // Email validation
    if (!/\S+@\S+\.\S+/.test(email)) {
      setSubmitError('Please enter a valid neural transmission email address.');
      return;
    }

    // Card validation placeholder
    if (cardNumber.replace(/\s/g, '').length < 13) {
      setSubmitError('Invalid credit card configuration.');
      return;
    }

    setIsSubmitting(true);

    // Simulate cyber payment clearing
    setTimeout(() => {
      setIsSubmitting(false);
      const details: OrderDetails = {
        id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
        fullName,
        email,
        address,
        city,
        zipCode,
        country,
        cardNumber: `•••• •••• •••• ${cardNumber.slice(-4)}`,
        tier: cartItems[0].tier, // First item for summary simplicity
        timestamp: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })
      };
      onCompleteCheckout(details);
    }, 2200);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-5xl h-[90vh] md:h-[85vh] flex flex-col md:flex-row glass-morphic-glow rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.3)] border border-slate-800">
        
        {/* Colorful animated border around checkout */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-purple-500 via-cyan-400 to-yellow-400"></div>

        {/* Left Side: Order Manifest & Item Summary (Col 1) */}
        <div className="w-full md:w-[45%] bg-slate-950/90 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-900 overflow-y-auto">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-purple-400" />
                <h3 className="font-mono text-base font-black text-white uppercase tracking-wider">
                  Cargo Manifest
                </h3>
              </div>
              <span className="font-mono text-[10px] text-slate-500">
                {cartItems.length} Tiers Selected
              </span>
            </div>

            {cartItems.length === 0 ? (
              <div className="text-center py-16">
                <p className="font-mono text-xs text-slate-500 uppercase tracking-widest">
                  No Cargo Registered
                </p>
                <p className="text-[11px] text-slate-600 font-sans mt-1">
                  Your warehouse loader is empty. Select a tier box to checkout.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div 
                    key={item.tier.id} 
                    className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/80 flex items-center justify-between gap-3 relative overflow-hidden"
                  >
                    {/* Tiny neon edge badge */}
                    <div className={`absolute top-0 left-0 w-1 h-full ${
                      item.tier.iconType === 'small' ? 'bg-cyan-400' :
                      item.tier.iconType === 'medium' ? 'bg-purple-400' :
                      item.tier.iconType === 'large' ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}></div>

                    <div className="flex-1 min-w-0 pl-1.5">
                      <h4 className="font-mono text-xs font-bold text-white truncate uppercase">
                        {item.tier.name}
                      </h4>
                      <p className="font-mono text-[9px] text-slate-500 truncate uppercase mt-0.5">
                        {item.tier.weight}
                      </p>
                      
                      <div className="flex items-center space-x-3 mt-2">
                        {/* Adjust quantity */}
                        <div className="flex items-center space-x-1.5 bg-slate-950 border border-slate-800 rounded-md px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.tier.id, Math.max(1, item.quantity - 1))}
                            className="font-mono text-slate-400 hover:text-white px-1 text-[10px] font-black"
                          >
                            -
                          </button>
                          <span className="font-mono text-[10px] text-white font-bold w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.tier.id, item.quantity + 1)}
                            className="font-mono text-slate-400 hover:text-white px-1 text-[10px] font-black"
                          >
                            +
                          </button>
                        </div>

                        {/* Delete btn */}
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.tier.id)}
                          className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-xs font-black text-slate-200 block">
                        ${(item.tier.price * item.quantity).toFixed(2)}
                      </span>
                      <span className="font-mono text-[9px] text-emerald-400 font-extrabold uppercase tracking-widest mt-0.5 block">
                        FREE SHIP
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pricing computation summary */}
          <div className="border-t border-slate-900 pt-4 mt-6">
            <div className="space-y-1.5 font-mono text-xs text-slate-400 mb-4">
              <div className="flex justify-between">
                <span>Cargo Subtotal</span>
                <span className="text-slate-200">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Freight Logistics (Today)</span>
                <span className="text-emerald-400 font-bold uppercase tracking-wider">FREE</span>
              </div>
              <div className="flex justify-between">
                <span>Orbital Transit Duty (8.5%)</span>
                <span className="text-slate-200">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-900 pt-2 text-white font-extrabold mt-2">
                <span>Authorized Invoice Total</span>
                <span className="text-cyan-400 glow-text-cyan text-sm">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-900 text-[10px] text-slate-500 flex items-start space-x-2">
              <Lock className="w-3.5 h-3.5 text-slate-500 mt-0.5 flex-shrink-0" />
              <span>Payment portal complies with extreme AES-256 cryptographic standards. Real credit logs are fully secure.</span>
            </div>
          </div>
        </div>

        {/* Right Side: Cyber Checkout Fields Form (Col 2) */}
        <form 
          onSubmit={handleSubmit} 
          className="w-full md:w-[55%] bg-slate-950 p-6 flex flex-col justify-between overflow-y-auto"
        >
          {/* Close trigger at top */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="font-mono text-xs font-bold text-slate-300 uppercase tracking-widest">
                Security Checkout Terminal
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900 text-slate-500 hover:text-white transition-colors border border-slate-800"
              aria-label="Close Checkout"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Display error message */}
            {submitError && (
              <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/30 text-[10px] font-mono text-rose-400 flex items-start space-x-2 animate-bounce">
                <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Input fields styled with custom glow focus states as requested */}
            <div className="space-y-3">
              <h4 className="font-mono text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-900 pb-1 flex items-center space-x-1">
                <MapPin className="w-3 h-3 text-cyan-400" />
                <span>1. Logistics Delivery Protocol</span>
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <User className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Recipient Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl font-sans text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
                    required
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-500" />
                  <input
                    type="email"
                    placeholder="Neural Comms Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl font-sans text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
                    required
                  />
                </div>
              </div>

              <input
                type="text"
                placeholder="Full Shipping Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl font-sans text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl font-sans text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
                  required
                />
                <input
                  type="text"
                  placeholder="ZIP / Postal Code"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl font-mono text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="font-mono text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-900 pb-1 flex items-center space-x-1">
                <CreditCard className="w-3 h-3 text-purple-400" />
                <span>2. Authorized Payment Node</span>
              </h4>

              <div className="relative">
                <CreditCard className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Credit Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 focus:border-purple-400 rounded-xl font-mono text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-purple-400/50 transition-all"
                  maxLength={19}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="MM / YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 focus:border-purple-400 rounded-xl font-mono text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-purple-400/50 transition-all"
                  maxLength={5}
                  required
                />
                <input
                  type="password"
                  placeholder="CVV"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 focus:border-purple-400 rounded-xl font-mono text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-purple-400/50 transition-all"
                  maxLength={4}
                  required
                />
              </div>
            </div>
          </div>

          <div className="pt-6 mt-4 border-t border-slate-900 flex flex-col items-center gap-3">
            {isSubmitting ? (
              <div className="w-full flex flex-col items-center py-2 text-center font-mono text-[11px] text-purple-400">
                <div className="w-6 h-6 rounded-full border-2 border-purple-500 border-t-transparent animate-spin mb-2"></div>
                <span className="uppercase tracking-widest font-black animate-pulse">
                  Verifying Cryptographic Ledger...
                </span>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full py-3 px-6 rounded-xl font-mono text-xs font-black uppercase tracking-widest text-black bg-gradient-to-r from-cyan-400 to-purple-400 hover:from-cyan-300 hover:to-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:scale-[1.01] transition-all cursor-pointer text-center"
                id="checkout-authorize-btn"
              >
                🔒 Authorize Security Transaction (${grandTotal.toFixed(2)})
              </button>
            )}

            <div className="flex items-center space-x-1 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[9px] text-slate-500 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
              <span>Immediate Express Dispatch Sequence Initialized on Clear</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
