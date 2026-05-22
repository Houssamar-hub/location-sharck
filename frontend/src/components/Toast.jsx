import React, { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, X } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const Toast = () => {
  const { toast, setToast } = useContext(AppContext);

  const getStyle = () => {
    switch (toast.type) {
      case 'success':
        return {
          bg: 'bg-emerald-950/80 border-emerald-500/30 text-emerald-300',
          shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.25)]',
          icon: <CheckCircle className="w-5 h-5 text-emerald-400" />
        };
      case 'error':
        return {
          bg: 'bg-rose-950/80 border-rose-500/30 text-rose-300',
          shadow: 'shadow-[0_0_15px_rgba(244,63,94,0.25)]',
          icon: <XCircle className="w-5 h-5 text-rose-400" />
        };
      case 'warning':
        return {
          bg: 'bg-amber-950/80 border-amber-500/30 text-amber-300',
          shadow: 'shadow-[0_0_15px_rgba(245,158,11,0.25)]',
          icon: <AlertTriangle className="w-5 h-5 text-amber-400" />
        };
      default:
        return {
          bg: 'bg-slate-900/80 border-slate-700/30 text-slate-300',
          shadow: 'shadow-neon-glow',
          icon: <CheckCircle className="w-5 h-5 text-cyan-400" />
        };
    }
  };

  const styles = getStyle();

  return (
    <AnimatePresence>
      {toast.show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl border backdrop-blur-md ${styles.bg} ${styles.shadow}`}
        >
          <div className="flex-shrink-0">{styles.icon}</div>
          <p className="text-sm font-medium tracking-wide pr-4">{toast.message}</p>
          <button
            onClick={() => setToast(prev => ({ ...prev, show: false }))}
            className="p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 opacity-75 hover:opacity-100" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
