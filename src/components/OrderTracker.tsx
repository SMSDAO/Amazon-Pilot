import React, { useState, useEffect } from 'react';
import { OrderDetails } from '../types';
import { ShieldCheck, Truck, Clock, MapPin, ClipboardList, RotateCcw, Box } from 'lucide-react';

interface OrderTrackerProps {
  orderDetails: OrderDetails;
  onReset: () => void;
}

export default function OrderTracker({ orderDetails, onReset }: OrderTrackerProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [liveLog, setLiveLog] = useState<string[]>([]);

  useEffect(() => {
    // Increment tracking steps in real time
    const stepTimer = setTimeout(() => {
      setCurrentStep(2);
    }, 4000);

    const stepTimer3 = setTimeout(() => {
      setCurrentStep(3);
    }, 9000);

    // Live active terminal logging mock update
    const logs = [
      'Digital cargo manifest cleared with warehouse authority.',
      'Logistics loading dock assigned: DOCK-4B.',
      'Securing automated cardboard frame with heavy-duty seal wraps...',
      'Assigning satellite transponder #AET-8591...',
      'Assigned to express priority delivery carrier.',
      'Shipment departed local distribution center. Tracking online.'
    ];

    setLiveLog([`[12:03:55] ${logs[0]}`]);
    let index = 1;
    
    const logTimer = setInterval(() => {
      if (index < logs.length) {
        const time = new Date();
        const timeStr = `${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}:${String(time.getSeconds()).padStart(2, '0')}`;
        setLiveLog(prev => [...prev, `[${timeStr}] ${logs[index]}`]);
        index++;
      } else {
        clearInterval(logTimer);
      }
    }, 2800);

    return () => {
      clearTimeout(stepTimer);
      clearTimeout(stepTimer3);
      clearInterval(logTimer);
    };
  }, []);

  const steps = [
    { label: 'Authorized Receipt', desc: 'Secure blockchain receipt cleared', icon: ShieldCheck, color: 'text-cyan-400 border-cyan-400' },
    { label: 'Cargo Sealed', desc: 'Sourced items wrapped & secured', icon: Box, color: 'text-purple-400 border-purple-400' },
    { label: 'Freight Transport', desc: 'Assigned to express courier route', icon: Truck, color: 'text-yellow-400 border-yellow-400' },
    { label: 'Destination Clearance', desc: 'Final doorstep delivery clearance', icon: MapPin, color: 'text-emerald-400 border-emerald-400' }
  ];

  return (
    <div className="w-full glass-morphic-glow rounded-3xl p-6 relative overflow-hidden" id="order-tracker-panel">
      {/* Background color grids */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/5 filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-purple-500/5 filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto">
        
        {/* Header Alert */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-xs text-emerald-400 font-mono font-bold uppercase tracking-widest mb-3 animate-pulse">
            <ShieldCheck className="w-4 h-4" />
            <span>Cryptographic Authorisation Cleared</span>
          </div>
          <h2 className="font-mono text-2xl sm:text-3xl font-black text-white uppercase tracking-wide">
            Cargo Dispatch Underway
          </h2>
          <p className="font-mono text-xs text-slate-400 mt-1">
            Order Secure Key: <span className="text-cyan-400 glow-text-cyan font-bold">{orderDetails.id}</span> // Authorized: {orderDetails.timestamp}
          </p>
        </div>

        {/* Visual Progress Steps Map */}
        <div className="relative my-10 py-4 px-2">
          {/* Main connect line */}
          <div className="absolute top-1/2 left-4 right-4 h-[2px] bg-slate-900 -translate-y-1/2 z-0 hidden md:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = idx <= currentStep;
              const isCurrent = idx === currentStep;

              return (
                <div 
                  key={idx} 
                  className={`flex flex-row md:flex-col items-center gap-4 text-left md:text-center p-3 rounded-2xl glass-morphic border transition-all duration-500 ${
                    isCurrent ? 'border-cyan-500 bg-cyan-950/10 shadow-[0_0_15px_rgba(6,182,212,0.25)]' : 
                    isActive ? 'border-purple-500/40 bg-purple-950/5' : 'border-slate-900 bg-slate-950/40'
                  }`}
                  id={`tracker-step-card-${idx}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                    isActive 
                      ? step.color + ' bg-slate-950 shadow-[0_0_10px_rgba(255,255,255,0.05)]' 
                      : 'border-slate-800 text-slate-600 bg-slate-950'
                  }`}>
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`font-mono text-xs font-bold uppercase tracking-wider ${isActive ? 'text-white' : 'text-slate-500'}`}>
                      {step.label}
                    </h4>
                    <p className="font-sans text-[10px] text-slate-400 mt-0.5">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Invoice details & Real-time Dispatch Logs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch mt-8">
          
          {/* Left: Summary Receipt Card (5 cols) */}
          <div className="md:col-span-5 glass-morphic rounded-2xl p-5 border border-slate-900 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 border-b border-slate-900 pb-2 mb-3">
                <ClipboardList className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-widest">
                  Invoice Summary
                </span>
              </div>

              <div className="space-y-2.5 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-slate-500">Selected Cargo</span>
                  <span className="text-white font-bold uppercase">{orderDetails.tier.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Weight Metric</span>
                  <span className="text-white">{orderDetails.tier.weight}</span>
                </div>
                <div className="flex justify-between border-b border-slate-950 pb-2">
                  <span className="text-slate-500">Recipient Name</span>
                  <span className="text-slate-300 truncate max-w-[150px]">{orderDetails.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Delivery Node</span>
                  <span className="text-slate-300 truncate max-w-[150px]">{orderDetails.address}</span>
                </div>
                <div className="flex justify-between border-t border-slate-900 pt-2.5 text-xs">
                  <span className="text-slate-400 font-bold">Price Charged</span>
                  <span className="text-emerald-400 font-black">${orderDetails.tier.price.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-900/60 mt-4 text-[9px] text-slate-500 flex items-center space-x-2">
              <Clock className="w-3.5 h-3.5" />
              <span>Sourced parcel leaves warehouse terminal within 12 hours. Express delivery standard.</span>
            </div>
          </div>

          {/* Right: Live Terminal Dispatch Streams (7 cols) */}
          <div className="md:col-span-7 glass-morphic bg-slate-950/80 rounded-2xl p-5 border border-slate-900 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-3">
                <span className="font-mono text-[10px] text-purple-400 font-bold uppercase tracking-widest">
                  Live Dispatch Stream Logs
                </span>
                <span className="font-mono text-[9px] text-slate-600">COMMS: STREAM_OK</span>
              </div>

              <div className="h-32 overflow-y-auto space-y-1.5 font-mono text-[9px] text-slate-300 pr-2 select-none">
                {liveLog.map((log, index) => (
                  <div key={index} className="leading-relaxed opacity-90 animate-fade-in">
                    <span className="text-cyan-400">{log.split(' ')[0]}</span>{' '}
                    <span>{log.substring(log.indexOf(' ') + 1)}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={onReset}
              className="w-full mt-4 py-2.5 px-4 rounded-xl font-mono text-xs font-black uppercase text-black bg-white hover:bg-slate-200 transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              id="tracker-back-to-depot-btn"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Back To Liquidated Depot</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
