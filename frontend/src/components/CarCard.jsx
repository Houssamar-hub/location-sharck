import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Fuel, ShieldCheck, Heart, Star, Users } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';

const CarCard = ({ car }) => {
  const { toggleFavorite } = useContext(AppContext);
  const { user } = useContext(AuthContext);

  const isFavorite = user?.favorites?.includes(car._id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(car._id);
  };

  // Pick colors for category tags
  const getCategoryBadge = (category) => {
    switch (category) {
      case 'Sport':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'SUV':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Luxury':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'Electric':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="glass-card rounded-2xl overflow-hidden border border-slate-800/60 flex flex-col h-full group hover:border-cyan-400/40 hover:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-all duration-300"
    >
      
      {/* Visual Header / Image Box */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900 flex items-center justify-center">
        
        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/0 to-slate-950/20 z-10" />

        {/* Vehicle Image */}
        <img
          src={car.images[0]}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Top Tag Badges */}
        <div className="absolute top-4 left-4 z-20 flex gap-2">
          <span className={`px-3 py-1 rounded-lg border text-xs font-bold uppercase tracking-wider ${getCategoryBadge(car.category)}`}>
            {car.category}
          </span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-xl glass-panel border border-white/5 hover:border-cyan-400 hover:text-cyan-400 flex items-center justify-center transition-all cursor-pointer shadow-md group/fav"
        >
          <Heart
            className={`w-4 h-5 transition-transform duration-300 ${
              isFavorite
                ? 'fill-rose-500 text-rose-500 scale-110 shadow-lg'
                : 'text-slate-300 group-hover/fav:scale-110'
            }`}
          />
        </button>

        {/* Floating Price Badge */}
        <div className="absolute bottom-4 left-4 z-20 flex items-baseline gap-1 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/5 shadow-lg">
          <span className="text-base font-extrabold text-cyan-400 font-sans">${car.pricePerDay}</span>
          <span className="text-[10px] text-slate-400 font-light uppercase tracking-wider">/ day</span>
        </div>

      </div>

      {/* Specifications Details Box */}
      <div className="p-6 flex flex-col flex-grow justify-between gap-5 bg-slate-950/30">
        
        <div className="flex flex-col gap-2">
          
          {/* Brand and Rating Row */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-slate-500">
              {car.brand}
            </span>
            <div className="flex items-center gap-1 bg-cyan-950/30 px-2 py-0.5 rounded-lg border border-cyan-500/10">
              <Star className="w-3 h-3 text-cyan-400 fill-cyan-400" />
              <span className="text-xs font-extrabold text-cyan-300">{car.rating}</span>
            </div>
          </div>

          {/* Car Name */}
          <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 tracking-wide line-clamp-1">
            {car.name}
          </h3>

        </div>

        {/* Specs Highlights row */}
        <div className="grid grid-cols-3 gap-3 border-y border-slate-900/60 py-3.5 my-1 text-slate-400 text-xs">
          
          <div className="flex flex-col items-center gap-1">
            <Users className="w-4 h-4 text-slate-500" />
            <span className="font-medium text-slate-300">{car.seats} Seats</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Fuel className="w-4 h-4 text-slate-500" />
            <span className="font-medium text-slate-300 truncate max-w-full">{car.fuel}</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-slate-500" />
            <span className="font-medium text-slate-300 truncate max-w-full">{car.transmission}</span>
          </div>

        </div>

        {/* Actions Button */}
        <div className="flex items-center justify-between gap-3 mt-1">
          <Link
            to={`/cars/${car._id}`}
            className="w-full py-3 rounded-xl border border-slate-800 bg-slate-900/40 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-black hover:border-transparent text-slate-300 hover:shadow-neon-glow font-bold text-xs uppercase tracking-wider text-center transition-all duration-300 cursor-pointer"
          >
            Explore Spec
          </Link>
        </div>

      </div>

    </motion.div>
  );
};

export default CarCard;
