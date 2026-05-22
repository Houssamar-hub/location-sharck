import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Zap, Compass, Users } from 'lucide-react';

const StatCounter = ({ value, label, suffix = '', icon }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;

    // Determine animation duration
    const totalDuration = 2000; // 2 seconds
    const incrementTime = Math.max(Math.floor(totalDuration / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 80); // Step increment
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="glass-card rounded-2xl p-6 border border-slate-900 flex flex-col items-center gap-4 text-center hover:border-cyan-500/20 transition-all duration-300">
      
      {/* Icon frame */}
      <div className="w-12 h-12 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center text-cyan-400 shadow-inner">
        {icon}
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-3xl md:text-4xl font-extrabold text-white font-sans tracking-tight">
          {count.toLocaleString()}{suffix}
        </span>
        <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
          {label}
        </span>
      </div>

    </div>
  );
};

const AnimatedStats = () => {
  return (
    <section className="relative py-20 bg-slate-950/40 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 relative">
        <StatCounter
          value="4820"
          suffix="+"
          label="Satisfied Drivers"
          icon={<Users className="w-5 h-5" />}
        />
        <StatCounter
          value="150"
          suffix="+"
          label="Exotics Sheltered"
          icon={<Zap className="w-5 h-5" />}
        />
        <StatCounter
          value="12"
          suffix=""
          label="Global Garages"
          icon={<Compass className="w-5 h-5" />}
        />
        <StatCounter
          value="99"
          suffix="%"
          label="Safety Audit"
          icon={<Award className="w-5 h-5" />}
        />
      </div>

    </section>
  );
};

export default AnimatedStats;
