import { useLanguage } from '../../hooks/useLanguage';
import { Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="p-2 rounded-full glass"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '40px',
        color: 'var(--color-text)',
        position: 'relative',
        overflow: 'hidden'
      }}
      aria-label="Toggle Language"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={language}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ position: 'absolute', display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          {language === 'en' ? (
            <img src="/uk.png" alt="English" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
            <img src="/egypt.png" alt="Arabic" style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
          )}
        </motion.div>
      </AnimatePresence>
    </button>
  );
}
