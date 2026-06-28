import React, { useRef, useEffect } from 'react';
import { BoxTier } from '../types';
import { Cpu, Scale, HelpCircle, Flame, Star, ShoppingBag, ArrowRight } from 'lucide-react';

interface CyberSliderProps {
  tiers: BoxTier[];
  selectedTier: BoxTier;
  onSelectTier: (tier: BoxTier) => void;
  onAddToCart: (tier: BoxTier) => void;
  onInstantBuy: (tier: BoxTier) => void;
}

export default function CyberSlider({ tiers, selectedTier, onSelectTier, onAddToCart, onInstantBuy }: CyberSliderProps) {
  const activeIndex = tiers.findIndex(t => t.id === selectedTier.id);

  // Determine neon glow classes based on selected tier
  const getGlowColor = () => {
    switch (selectedTier.iconType) {
      case 'small': return 'cyan';
      case 'medium': return 'purple';
      case 'large': return 'green';
      case 'mega': return 'yellow';
      default: return 'cyan';
    }
  };

  const activeColor = getGlowColor();

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    onSelectTier(tiers[val]);
  };

  return (
    <div className="w-full relative" id="slider-module">
      {/* Absolute ambient aura behind the selected box */}
      <div className={`absolute -top-12 left-1/2 -translate-x-1/2 w-[320px] h-[320px] rounded-full filter blur-[80px] pointer-events-none opacity-40 transition-all duration-700 ${
        activeColor === 'cyan' ? 'bg-cyan-500/20' : 
        activeColor === 'purple' ? 'bg-purple-500/20' : 
        activeColor === 'green' ? 'bg-emerald-500/20' : 'bg-amber-500/15'
      }`}></div>

      {/* Modern High-Contrast Step Track Slider Menu */}
      <div className="glass-morphic-glow rounded-3xl p-6 mb-8 relative overflow-hidden">
        {/* Animated outline flash lines */}
        <div className={`absolute inset-0 p-[1.5px] rounded-3xl -z-10 overflow-hidden`}>
          <div className={`w-full h-full rounded-3xl ${
            activeColor === 'cyan' ? 'moving-border-cyan' : 
            activeColor === 'purple' ? 'moving-border-purple' : 
            activeColor === 'green' ? 'moving-border-green' : 'moving-border-yellow'
          }`}></div>
        </div>

        <div className="text-center mb-6">
          <span className="font-mono text-[10px] text-cyan-400 font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/30">
            Interactive Slider Selector
          </span>
          <h3 className="font-mono text-xl font-bold text-white mt-2 uppercase tracking-wide">
            Select Your Cargo Capacity
          </h3>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            Slide to recalibrate liquidated cargo weight, value, and probability levels.
          </p>
        </div>

        {/* The Cyber-Futuristic Slider Element */}
        <div className="relative py-4 px-2 select-none">
          <div className="flex justify-between items-center px-1 mb-4">
            {tiers.map((tier, index) => (
              <button
                key={tier.id}
                onClick={() => onSelectTier(tier)}
                className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${
                  index === activeIndex ? 'scale-110 opacity-100' : 'opacity-50 hover:opacity-80'
                }`}
                id={`slider-step-btn-${index}`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all ${
                  index === activeIndex
                    ? activeColor === 'cyan' ? 'bg-cyan-950/80 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]'
                      : activeColor === 'purple' ? 'bg-purple-950/80 border-purple-400 shadow-[0_0_15px_rgba(192,132,252,0.5)]'
                      : activeColor === 'green' ? 'bg-emerald-950/80 border-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.5)]'
                      : 'bg-amber-950/80 border-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.5)]'
                    : 'bg-slate-950/60 border-slate-800'
                }`}>
                  <span className={`font-mono text-xs font-bold ${
                    index === activeIndex
                      ? activeColor === 'cyan' ? 'text-cyan-400'
                        : activeColor === 'purple' ? 'text-purple-400'
                        : activeColor === 'green' ? 'text-emerald-400'
                        : 'text-amber-400'
                      : 'text-slate-400'
                  }`}>
                    {index + 1}
                  </span>
                </div>
                <span className="font-mono text-[9px] text-slate-400 font-semibold mt-1.5 hidden sm:block tracking-wider">
                  {tier.iconType === 'small' ? 'Standard' : tier.iconType === 'medium' ? 'Nova Pro' : tier.iconType === 'large' ? 'Quantum VIP' : 'Cosmic Mega'}
                </span>
              </button>
            ))}
          </div>

          {/* Range Slider Container with glowing custom handle */}
          <div className="relative mt-2">
            <input
              type="range"
              min="0"
              max={tiers.length - 1}
              value={activeIndex}
              onChange={handleSliderChange}
              className="w-full h-2 rounded-lg bg-slate-950 border border-slate-800 appearance-none cursor-pointer focus:outline-none"
              style={{
                background: `linear-gradient(to right, ${
                  activeColor === 'cyan' ? '#22d3ee' : 
                  activeColor === 'purple' ? '#c084fc' : 
                  activeColor === 'green' ? '#34d399' : '#fbbf24'
                } ${activeIndex * (100 / (tiers.length - 1))}%, #020617 ${activeIndex * (100 / (tiers.length - 1))}%)`
              }}
              id="cargo-range-slider"
              aria-label="Select cargo size tier"
            />
          </div>

          <div className="flex justify-between mt-3 px-1">
            <span className="font-mono text-[10px] text-slate-500">Tier 1 // 5 lbs</span>
            <span className="font-mono text-[10px] text-slate-500">Tier 4 // 65 lbs</span>
          </div>
        </div>
      </div>

      {/* Selected Box Feature Presentation (Glassmorphic Bento Card Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="selected-tier-detail-card">
        {/* Left Column: Visual Hologram & Icon Display (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between glass-morphic-glow rounded-3xl p-6 relative overflow-hidden">
          {/* Animated corner decorations */}
          <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
            <div className={`absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 ${
              activeColor === 'cyan' ? 'border-cyan-400' : 
              activeColor === 'purple' ? 'border-purple-400' : 
              activeColor === 'green' ? 'border-emerald-400' : 'border-amber-400'
            }`}></div>
          </div>
          <div className="absolute bottom-0 left-0 w-16 h-16 pointer-events-none">
            <div className={`absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 ${
              activeColor === 'cyan' ? 'border-cyan-400' : 
              activeColor === 'purple' ? 'border-purple-400' : 
              activeColor === 'green' ? 'border-emerald-400' : 'border-amber-400'
            }`}></div>
          </div>

          {/* Hologram Stage */}
          <div className="flex-1 flex flex-col items-center justify-center py-10 relative">
            <div className="relative group floating-element">
              {/* Outer neon shadow blur */}
              <div className={`absolute -inset-2 rounded-full filter blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500 ${
                activeColor === 'cyan' ? 'bg-cyan-500' : 
                activeColor === 'purple' ? 'bg-purple-500' : 
                activeColor === 'green' ? 'bg-emerald-500' : 'bg-amber-500'
              }`}></div>

              {/* Vector SVG Graphic of Cyber Mystery Box */}
              <svg className="w-56 h-56 select-none relative z-10" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background glowing particles */}
                <circle cx="100" cy="100" r="70" stroke="url(#cyber-grad)" strokeWidth="1" strokeDasharray="3 3" className="animate-spin" style={{ animationDuration: '40s' }} />
                
                {/* Core Box shapes */}
                <path d="M100 25L165 58V133L100 168L35 133V58L100 25Z" fill="rgba(10, 10, 30, 0.75)" stroke="url(#neon-box-grad)" strokeWidth="2.5" />
                <path d="M35 58L100 92M165 58L100 92M100 92V168" stroke="url(#neon-box-grad)" strokeWidth="2" />
                
                {/* Futuristic detailing: Circuit lines */}
                <circle cx="100" cy="92" r="4" fill={
                  activeColor === 'cyan' ? '#22d3ee' : activeColor === 'purple' ? '#c084fc' : activeColor === 'green' ? '#34d399' : '#fbbf24'
                } />
                <path d="M100 96V115M100 115L120 125M100 115L80 125" stroke={
                  activeColor === 'cyan' ? '#06b6d4' : activeColor === 'purple' ? '#a855f7' : activeColor === 'green' ? '#10b981' : '#f59e0b'
                } strokeWidth="1.5" strokeDasharray="2 2" />

                {/* Glowing Core Amazon Style Arrow with futuristic design */}
                <path d="M70 145C80 152 100 155 125 147" stroke={
                  activeColor === 'cyan' ? '#22d3ee' : activeColor === 'purple' ? '#c084fc' : activeColor === 'green' ? '#34d399' : '#fbbf24'
                } strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
                <path d="M120 142L127 146L121 152" fill={
                  activeColor === 'cyan' ? '#22d3ee' : activeColor === 'purple' ? '#c084fc' : activeColor === 'green' ? '#34d399' : '#fbbf24'
                } />

                {/* SVG Definitions */}
                <defs>
                  <linearGradient id="cyber-grad" x1="0" y1="0" x2="200" y2="200">
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                  <linearGradient id="neon-box-grad" x1="35" y1="25" x2="165" y2="168">
                    <stop offset="0%" stopColor={
                      activeColor === 'cyan' ? '#22d3ee' : activeColor === 'purple' ? '#c084fc' : activeColor === 'green' ? '#34d399' : '#fbbf24'
                    } />
                    <stop offset="50%" stopColor="#1e1b4b" />
                    <stop offset="100%" stopColor={
                      activeColor === 'cyan' ? '#0891b2' : activeColor === 'purple' ? '#7e22ce' : activeColor === 'green' ? '#047857' : '#b45309'
                    } />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Base Glowing Holographic Platform */}
            <div className={`w-48 h-3 rounded-full filter blur-md mt-4 transition-all duration-500 ${
              activeColor === 'cyan' ? 'bg-cyan-400/30 shadow-[0_0_15px_rgba(34,211,238,0.5)]' : 
              activeColor === 'purple' ? 'bg-purple-400/30 shadow-[0_0_15px_rgba(192,132,252,0.5)]' : 
              activeColor === 'green' ? 'bg-emerald-400/30 shadow-[0_0_15px_rgba(52,211,153,0.5)]' : 'bg-amber-400/30 shadow-[0_0_15px_rgba(251,191,36,0.5)]'
            }`}></div>
          </div>

          <div className="border-t border-slate-800/60 pt-4 flex items-center justify-between">
            <div>
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">Cargo Integrity</span>
              <span className="font-mono text-xs text-white font-bold uppercase">{selectedTier.successRate} Authenticated</span>
            </div>
            <div className="text-right">
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">Cargo Weight</span>
              <span className="font-mono text-xs text-white font-bold">{selectedTier.weight}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Product Spec & Buy Actions (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between glass-morphic-glow rounded-3xl p-6 relative">
          <div>
            {/* Header / Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`font-mono text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-md bg-slate-950 border ${
                activeColor === 'cyan' ? 'text-cyan-400 border-cyan-800/40' : 
                activeColor === 'purple' ? 'text-purple-400 border-purple-800/40' : 
                activeColor === 'green' ? 'text-emerald-400 border-emerald-800/40' : 'text-amber-400 border-amber-800/40'
              }`}>
                {selectedTier.iconType === 'small' ? 'Standard Tier' : selectedTier.iconType === 'medium' ? 'Nova Tier' : selectedTier.iconType === 'large' ? 'VIP Quantum' : 'Cosmic Pallet'}
              </span>
              <span className="font-mono text-[10px] text-rose-400 font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-md bg-rose-950/20 border border-rose-900/30 animate-pulse">
                🔥 SELLING OUT RAPIDLY
              </span>
            </div>

            {/* Title & Sub */}
            <h2 className="font-mono text-2xl sm:text-3xl font-black text-white uppercase tracking-wide">
              {selectedTier.name}
            </h2>
            <p className="font-mono text-xs text-slate-400 mt-1 uppercase tracking-wider">
              {selectedTier.subName}
            </p>

            {/* Description */}
            <p className="text-sm text-slate-300 mt-4 leading-relaxed font-sans">
              {selectedTier.description}
            </p>

            {/* Holographic Specification Table with Moving Flash Lines */}
            <div className="mt-6 relative rounded-xl overflow-hidden p-[1px] bg-slate-800/40">
              {/* Moving border overlay on table background */}
              <div className="absolute inset-0 z-0">
                <div className={`w-full h-full ${
                  activeColor === 'cyan' ? 'moving-border-cyan opacity-40' : 
                  activeColor === 'purple' ? 'moving-border-purple opacity-40' : 
                  activeColor === 'green' ? 'moving-border-green opacity-40' : 'moving-border-yellow opacity-40'
                }`}></div>
              </div>

              <div className="relative z-10 bg-slate-950/90 rounded-xl overflow-hidden">
                <table className="w-full font-mono text-xs text-slate-300">
                  <tbody>
                    <tr className="border-b border-slate-900">
                      <td className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-widest">Retail Est. Value</td>
                      <td className="px-4 py-3 text-right font-black text-emerald-400">
                        ${selectedTier.retailValue}.00+
                      </td>
                    </tr>
                    <tr className="border-b border-slate-900">
                      <td className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-widest">Liquidated Pricing</td>
                      <td className="px-4 py-3 text-right">
                        <span className="line-through text-slate-600 mr-2 font-medium">${selectedTier.originalPrice + 20}</span>
                        <span className={`font-black ${
                          activeColor === 'cyan' ? 'text-cyan-400' : 
                          activeColor === 'purple' ? 'text-purple-400' : 
                          activeColor === 'green' ? 'text-emerald-400' : 'text-amber-400'
                        }`}>
                          ${selectedTier.price.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-900">
                      <td className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-widest">Included Cargo</td>
                      <td className="px-4 py-3 text-right font-bold text-white">{selectedTier.itemCount}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-slate-500 uppercase tracking-widest">Target Categories</td>
                      <td className="px-4 py-3 text-right text-slate-300 text-[10px]">
                        {selectedTier.typicalItems.join(' • ')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Pricing Banner & Call to Actions */}
          <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block">Authorized Net Price</span>
              <div className="flex items-baseline justify-center sm:justify-start space-x-2">
                <span className={`font-mono text-3xl font-black ${
                  activeColor === 'cyan' ? 'text-cyan-400 glow-text-cyan' : 
                  activeColor === 'purple' ? 'text-purple-400 glow-text-purple' : 
                  activeColor === 'green' ? 'text-emerald-400 glow-text-green' : 'text-amber-400 glow-text-yellow'
                }`}>
                  ${selectedTier.price.toFixed(2)}
                </span>
                <span className="font-mono text-[10px] text-emerald-500 font-extrabold uppercase tracking-widest">
                  (FREE SHIPPING TODAY)
                </span>
              </div>
            </div>

            {/* Double buttons with cyberpunk aesthetics */}
            <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full sm:w-auto">
              <button
                onClick={() => onAddToCart(selectedTier)}
                className="px-5 py-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider bg-slate-950 hover:bg-slate-900 text-slate-200 border border-slate-800 hover:border-slate-500 transition-all text-center cursor-pointer"
                id="add-to-cart-action-btn"
              >
                Add To Cargo
              </button>
              
              <button
                onClick={() => onInstantBuy(selectedTier)}
                className={`px-6 py-3 rounded-xl font-mono text-xs font-black uppercase tracking-widest text-black flex items-center justify-center space-x-2 transition-all cursor-pointer transform hover:scale-[1.02] ${
                  activeColor === 'cyan' ? 'bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.5)]' : 
                  activeColor === 'purple' ? 'bg-purple-400 hover:bg-purple-300 shadow-[0_0_15px_rgba(192,132,252,0.5)]' : 
                  activeColor === 'green' ? 'bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.5)]' : 'bg-amber-400 hover:bg-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.5)]'
                }`}
                id="instant-buy-action-btn"
              >
                <span>Initialize Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
