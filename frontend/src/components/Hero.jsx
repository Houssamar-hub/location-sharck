import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Compass } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const Hero = () => {
  const { filters, setFilters, fetchCars } = useContext(AppContext);
  const navigate = useNavigate();

  // Local state for the hero search form
  const [localSearch, setLocalSearch] = useState({
    pickupLocation: filters.pickupLocation || '',
    returnLocation: filters.returnLocation || '',
    startDate: filters.startDate || '',
    endDate: filters.endDate || '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLocalSearch(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    
    // Save to AppContext global filters
    setFilters(prev => ({
      ...prev,
      ...localSearch,
    }));

    // Trigger cars fetch
    fetchCars(localSearch);

    // Route to exotics catalog page
    navigate('/cars');
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Dynamic Ambient Neon Nodes */}
      <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[130px] pulsing-glow pointer-events-none" />
      <div className="absolute bottom-10 -right-1/4 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[150px] pulsing-glow pointer-events-none" />
      
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative w-full">
        
        {/* Left Side Column: Copy & Badging */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-950/20 text-cyan-400 text-xs font-bold uppercase tracking-[0.2em] shadow-[0_0_10px_rgba(0,240,255,0.1)]"
          >
            <Compass className="w-3.5 h-3.5 animate-spin-slow" />
            Unshackle The Ultimate Fleet
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
          >
            Drive Your <br />
            <span className="text-cyan-neon font-black shadow-inner">Dream Car</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 text-base md:text-lg max-w-xl font-light leading-relaxed"
          >
            Experience ultimate driving physics, flawless track engineering, and deep cyber prestige. Location Sharck places keyless access to high-tier hypercars right in your palms.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-4 w-full sm:w-auto mt-2"
          >
            <button
              onClick={() => navigate('/cars')}
              className="px-8 py-4 w-full sm:w-auto rounded-xl font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-[1.02] transition-all cursor-pointer text-xs"
            >
              Explore Fleet
            </button>
            <button
              onClick={() => navigate('/about')}
              className="px-8 py-4 w-full sm:w-auto rounded-xl font-bold uppercase tracking-wider text-white border border-slate-800 bg-slate-900/30 backdrop-blur-sm hover:bg-slate-800 hover:border-slate-600 transition-all cursor-pointer text-xs"
            >
              Our Mission
            </button>
          </motion.div>

        </div>

        {/* Right Side Column: Supercar Mockup */}
        <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.2 }}
            className="relative w-full aspect-square max-w-[450px]"
          >
            {/* Background glowing rings */}
            <div className="absolute inset-0 rounded-full border border-cyan-500/10 animate-ping opacity-25" />
            <div className="absolute inset-4 rounded-full border border-blue-500/10 animate-pulse" />
            <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-cyan-500/5 to-blue-600/5 backdrop-blur-sm border border-white/5" />

            {/* Glowing Main Supercar Display */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <img
                src="https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=800"
                alt="Sharck Supercar"
                className="w-[125%] max-w-none -rotate-12 drop-shadow-[0_20px_50px_rgba(0,240,255,0.45)] hover:rotate-[-6deg] hover:scale-105 transition-all duration-700 ease-out"
              />
            </div>
            
          </motion.div>
        </div>

      </div>

      {/* Floating Booking Panel (Placed at bottom center of Hero) */}
      <div className="max-w-7xl mx-auto px-6 w-full mt-12 relative z-20">
        <motion.form
          onSubmit={handleSearchSubmit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-panel rounded-2xl md:rounded-3xl p-6 border border-slate-800/80 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-end"
        >
          {/* Pickup Location input */}
          <div className="flex flex-col gap-2 text-left">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5 pl-1">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              Pickup Place
            </label>
            <input
              type="text"
              name="pickupLocation"
              placeholder="e.g. Dubai Marina"
              value={localSearch.pickupLocation}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_8px_rgba(0,240,255,0.15)] text-sm transition-all"
            />
          </div>

          {/* Return Location input */}
          <div className="flex flex-col gap-2 text-left">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5 pl-1">
              <MapPin className="w-3.5 h-3.5 text-blue-500" />
              Return Place
            </label>
            <input
              type="text"
              name="returnLocation"
              placeholder="e.g. DXB Terminal 3"
              value={localSearch.returnLocation}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_8px_rgba(0,240,255,0.15)] text-sm transition-all"
            />
          </div>

          {/* Pickup Date input */}
          <div className="flex flex-col gap-2 text-left">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5 pl-1">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              Pickup Date
            </label>
            <input
              type="date"
              name="startDate"
              value={localSearch.startDate}
              onChange={handleInputChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_8px_rgba(0,240,255,0.15)] text-sm transition-all"
            />
          </div>

          {/* Return Date input */}
          <div className="flex flex-col gap-2 text-left">
            <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1.5 pl-1">
              <Calendar className="w-3.5 h-3.5 text-blue-500" />
              Return Date
            </label>
            <input
              type="date"
              name="endDate"
              value={localSearch.endDate}
              onChange={handleInputChange}
              required
              min={localSearch.startDate || new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_8px_rgba(0,240,255,0.15)] text-sm transition-all"
            />
          </div>

          {/* Submit Search Button */}
          <div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-bold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:scale-[1.02] flex items-center justify-center gap-2 transition-all cursor-pointer text-xs"
            >
              <Search className="w-4 h-4" />
              Rent Exotic
            </button>
          </div>

        </motion.form>
      </div>

    </section>
  );
};

export default Hero;
