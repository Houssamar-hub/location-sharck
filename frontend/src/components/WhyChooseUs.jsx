import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';

const WhyChooseUs = () => {
  const pillars = [
    {
      title: 'White-Glove Delivery',
      description: 'We deploy your supercar directly to your yacht, hotel, or private terminal. Immaculate, polished, and fully fueled.',
      icon: <Truck className="w-5 h-5 text-cyan-400" />
    },
    {
      title: 'Track-Ready Engineering',
      description: 'Every engine is certified by engineering professionals. Tested on telemetry to guarantee peak responsive performance.',
      icon: <Sparkles className="w-5 h-5 text-blue-500" />
    },
    {
      title: 'Prestige Payments',
      description: 'Transact on your own terms. We support card payments, bank wires, and cryptocurrency (BTC, ETH, USDC) with absolute anonymity.',
      icon: <CreditCard className="w-5 h-5 text-cyan-400" />
    },
    {
      title: 'Keyless Mobile Entry',
      description: 'No physical queues, no paper logs. Verify your credentials in 60 seconds and start the V12 directly from your phone.',
      icon: <ShieldCheck className="w-5 h-5 text-blue-500" />
    }
  ];

  return (
    <section className="relative py-24 bg-slate-950/20 overflow-hidden">
      
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Header Title */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-cyan-400">
            Absolute Prestige
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            The Sharck Advantage
          </h2>
          <p className="text-sm text-slate-400 max-w-lg leading-relaxed font-light">
            We operate beyond standard boundaries. Discover why premium travelers, athletes, and collectors choose Location Sharck.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card rounded-2xl p-7 border border-slate-900 flex flex-col items-start gap-5 text-left group hover:border-cyan-400/30 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)] transition-all duration-300"
            >
              {/* Icon Holder */}
              <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-105 group-hover:border-cyan-400/20 transition-all duration-300">
                {pillar.icon}
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors duration-200">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;
