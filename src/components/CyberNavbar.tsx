import React from 'react';
import { ShoppingCart, ShieldCheck, Cpu, Flame, BarChart3 } from 'lucide-react';
import { BoxTier } from '../types';

interface CyberNavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
  activeTier: BoxTier;
}

export default function CyberNavbar({ cartCount, onOpenCart, onScrollToSection, activeTier }: CyberNavbarProps) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto glass-morphic rounded-2xl px-6 py-3 flex items-center justify-between shadow-[0_0_30px_rgba(0,0,0,0.5)] relative overflow-hidden">
        {/* Animated colored highlight at top of nav */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-500 via-cyan-400 to-yellow-400 animate-pulse"></div>
        
        {/* Logo / Branding */}
        <div 
          onClick={() => onScrollToSection('hero-section')}
          className="flex items-center space-x-2.5 cursor-pointer group"
          id="nav-logo"
        >
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 shadow-[0_0_15px_rgba(168,85,247,0.5)] group-hover:scale-105 transition-transform">
            <Cpu className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <span className="font-mono text-lg font-black tracking-wider text-white bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
              AETHER
            </span>
            <span className="font-mono text-lg font-black tracking-wider text-cyan-400 ml-1.5 glow-text-cyan">
              PALLETS
            </span>
          </div>
        </div>

        {/* Navigation Links - Desktop */}
        <div className="hidden md:flex items-center space-x-6">
          <button 
            onClick={() => onScrollToSection('inventory-section')} 
            className="font-mono text-xs text-slate-300 hover:text-cyan-400 hover:glow-text-cyan transition-all uppercase tracking-widest flex items-center space-x-1.5"
            id="nav-inventory-btn"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Liquidated Lots</span>
          </button>
          
          <button 
            onClick={() => onScrollToSection('scanner-section')} 
            className="font-mono text-xs text-slate-300 hover:text-purple-400 hover:glow-text-purple transition-all uppercase tracking-widest flex items-center space-x-1.5"
            id="nav-scanner-btn"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Neural Simulator</span>
          </button>
          
          <button 
            onClick={() => onScrollToSection('reviews-section')} 
            className="font-mono text-xs text-slate-300 hover:text-emerald-400 hover:glow-text-emerald transition-all uppercase tracking-widest flex items-center space-x-1.5"
            id="nav-reviews-btn"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Audits</span>
          </button>
        </div>

        {/* Live status badge & Actions */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-950/80 border border-emerald-500/30">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
            <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-widest">
              SECURE PORTAL ONLINE
            </span>
          </div>

          {/* Cart Icon trigger with glowing badge */}
          <button 
            onClick={onOpenCart}
            className="relative p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.25)] transition-all cursor-pointer group"
            id="nav-cart-btn"
            aria-label="View Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5 text-slate-300 group-hover:text-cyan-400 transition-colors" />
            
            {/* Animated Glow Border around Cart when has items */}
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500 text-[11px] font-bold font-mono text-black shadow-[0_0_10px_rgba(34,211,238,0.8)] animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
