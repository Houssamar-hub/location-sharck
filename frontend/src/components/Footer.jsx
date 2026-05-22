import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Instagram, Twitter, Youtube, Linkedin, ArrowRight } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const Footer = () => {
  const { setFilters, fetchCars } = useContext(AppContext);

  const handleFleetFilter = (category) => {
    setFilters(prev => ({
      ...prev,
      category: category === 'All' ? '' : category
    }));
    fetchCars({ category: category === 'All' ? '' : category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-slate-900 pt-20 pb-8 overflow-hidden z-10">
      
      {/* Background glowing ambient nodes */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-cyan-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blue-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative">
        
        {/* Branding Column */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.3)]">
              <svg className="w-4.5 h-4.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M2 22h20" /><path d="M12 2C9 5 9 12 12 18h4c2-5 3-10 1-16h-5z" />
              </svg>
            </div>
            <span className="text-lg font-black tracking-wider uppercase text-white">
              Location <span className="text-cyan-400">Sharck</span>
            </span>
          </div>
          
          <p className="text-sm text-slate-400 leading-relaxed font-light">
            Sunder the conventional. Unleash the ultimate performance fleet of highly engineered hypercars, luxury cruisers, and high-velocity electric transport.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {[
              { icon: <Twitter className="w-4 h-4" />, url: '#' },
              { icon: <Instagram className="w-4 h-4" />, url: '#' },
              { icon: <Youtube className="w-4 h-4" />, url: '#' },
              { icon: <Linkedin className="w-4 h-4" />, url: '#' }
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                className="w-9 h-9 rounded-xl border border-slate-800 bg-slate-900/40 hover:bg-cyan-500/10 hover:border-cyan-400 hover:text-cyan-400 flex items-center justify-center transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Fleet Filtering Column */}
        <div className="flex flex-col gap-6">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-white border-l-2 border-cyan-400 pl-3">
            The Fleet
          </h4>
          <ul className="flex flex-col gap-3.5">
            {['SUV', 'Sport', 'Luxury', 'Electric'].map((category) => (
              <li key={category}>
                <Link
                  to="/cars"
                  onClick={() => handleFleetFilter(category)}
                  className="text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-200 flex items-center gap-1.5 cursor-pointer font-light"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-cyan-400 transition-colors" />
                  {category} Vehicles
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation Shortcuts Column */}
        <div className="flex flex-col gap-6">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-white border-l-2 border-cyan-400 pl-3">
            Navigation
          </h4>
          <ul className="flex flex-col gap-3.5">
            {[
              { name: 'Exotic Fleet', path: '/cars' },
              { name: 'Our Mission', path: '/about' },
              { name: 'Support / Contact', path: '/contact' },
              { name: 'Dashboard Portal', path: '/dashboard' }
            ].map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-sm text-slate-400 hover:text-cyan-400 transition-colors duration-200 flex items-center gap-1.5 cursor-pointer font-light"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="flex flex-col gap-6">
          <h4 className="text-sm font-extrabold uppercase tracking-widest text-white border-l-2 border-cyan-400 pl-3">
            Newsletter
          </h4>
          <p className="text-sm text-slate-400 leading-relaxed font-light">
            Subscribe to receive premium listings, fleet drops, and exclusive priority access rates.
          </p>

          <form 
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-2 p-1.5 rounded-xl border border-slate-800 bg-slate-900/30 backdrop-blur-md shadow-inner"
          >
            <div className="flex items-center pl-2.5 text-slate-500">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent border-none text-slate-200 placeholder-slate-600 focus:outline-none text-xs tracking-wider"
            />
            <button
              type="submit"
              className="p-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black flex items-center justify-center transition-all cursor-pointer shadow-[0_0_8px_rgba(6,182,212,0.2)]"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom copyright bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-light relative">
        <span>© {new Date().getFullYear()} Location Sharck Inc. Engineered for absolute speed and prestige.</span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Rental Agreement</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
