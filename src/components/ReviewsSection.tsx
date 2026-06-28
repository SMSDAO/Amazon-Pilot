import React from 'react';
import { Review } from '../types';
import { Star, ShieldCheck, ThumbsUp, MessageSquare } from 'lucide-react';

interface ReviewsSectionProps {
  reviews: Review[];
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  return (
    <div className="w-full relative" id="reviews-section-module">
      
      {/* Background neon glows */}
      <div className="absolute top-20 left-10 w-[300px] h-[300px] bg-purple-500/5 filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-[300px] h-[300px] bg-cyan-500/5 filter blur-[120px] pointer-events-none"></div>

      <div className="text-center mb-10">
        <span className="font-mono text-[10px] text-purple-400 font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-purple-950/40 border border-purple-900/30">
          SECURE BLOCKCHAIN TRUSTED VERDICT
        </span>
        <h2 className="font-mono text-2xl sm:text-3xl font-black text-white uppercase tracking-wide mt-2.5">
          Verified Unbox Testimonials
        </h2>
        <p className="text-xs text-slate-400 mt-1.5 max-w-xl mx-auto font-sans">
          Sourced from our distributed public database ledger. Verified unboxing results from actual liquidation pallet haul recipients.
        </p>
      </div>

      {/* Bento Grid layout of reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <div 
            key={review.id}
            className="glass-morphic-glow rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between hover:scale-[1.01] hover:border-slate-700/80 transition-all duration-300 group shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            id={`testimonial-card-${index}`}
          >
            {/* Top flash glow edge */}
            <div className={`absolute top-0 inset-x-0 h-[2px] opacity-40 group-hover:opacity-100 transition-opacity ${
              index % 4 === 0 ? 'moving-border-purple' : 
              index % 4 === 1 ? 'moving-border-cyan' : 
              index % 4 === 2 ? 'moving-border-green' : 'moving-border-yellow'
            }`}></div>

            <div>
              {/* User Avatar + Box purchased badge */}
              <div className="flex items-center space-x-3.5 pb-4 border-b border-slate-900/80">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full border border-slate-800 object-cover"
                />
                <div>
                  <h4 className="font-mono text-xs font-bold text-white uppercase">
                    {review.name}
                  </h4>
                  <div className="flex items-center space-x-1.5 mt-0.5">
                    <span className="font-mono text-[9px] text-slate-500">
                      {review.date}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-800"></span>
                    <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20 text-[8px] text-emerald-400 font-mono font-bold uppercase tracking-wider">
                      <ShieldCheck className="w-2.5 h-2.5" />
                      <span>Verified Buyer</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center space-x-1 py-3">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${
                      i < review.rating 
                        ? 'text-yellow-400 fill-current shadow-[0_0_8px_rgba(234,179,8,0.5)]' 
                        : 'text-slate-800'
                    }`} 
                  />
                ))}
                <span className="font-mono text-[9px] text-slate-400 ml-2 font-bold uppercase">
                  Purchased: {review.boxTier.split(' ($')[0]}
                </span>
              </div>

              {/* Review Text */}
              <p className="text-xs text-slate-300 leading-relaxed font-sans italic">
                "{review.text}"
              </p>
            </div>

            {/* Revealed Cargo Tag & Actions */}
            <div className="mt-5 pt-3.5 border-t border-slate-900/60 flex items-center justify-between">
              <div className="min-w-0 pr-2">
                <span className="font-mono text-[8px] text-slate-500 uppercase tracking-widest block">Scanned Unbox Reveal:</span>
                <span className="font-mono text-[10px] text-emerald-400 font-bold block truncate glow-text-green">
                  {review.unboxedItem}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button 
                  className="inline-flex items-center space-x-1 text-[10px] font-mono text-slate-500 hover:text-cyan-400 transition-colors bg-slate-950 border border-slate-900 px-2 py-1 rounded-md"
                  aria-label="Like review"
                >
                  <ThumbsUp className="w-3 h-3" />
                  <span>{review.likes}</span>
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
