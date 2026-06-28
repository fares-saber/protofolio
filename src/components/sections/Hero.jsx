import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTyping } from '../../hooks/useTyping';
import styles from './Hero.module.css';
import { useEffect, useState } from 'react';

export default function Hero() {
  const { t } = useTranslation();
  const typingWords = t('hero.typing', { returnObjects: true });
  const typedText = useTyping(typingWords);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className={styles.hero}>
      <div className={styles['grid-bg']} />
      
      {/* Animated Blobs */}
      <motion.div 
        className={`blob ${styles['blob-1']}`}
        style={{ y: y1, x: mousePosition.x * -2 }}
      />
      <motion.div 
        className={`blob ${styles['blob-2']}`}
        style={{ y: y2, x: mousePosition.x * 2 }}
      />

      <motion.div 
        className={`container ${styles.content}`}
        style={{ opacity }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.span 
          className={styles.greeting}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {t('hero.greeting')}
        </motion.span>
        
        <motion.h1 
          className={styles.name}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ x: mousePosition.x * -1, y: mousePosition.y * -1 }}
        >
          <span className="text-gradient">{t('hero.name')}</span>
        </motion.h1>

        <motion.div 
          className={styles['typing-container']}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {typedText}<span className="font-code text-gradient animate-pulse">|</span>
        </motion.div>

        <motion.div 
          className={styles.buttons}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <button className={styles['btn-primary']} onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            {t('hero.viewProjects')}
          </button>
          <button className={styles['btn-secondary']} onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            {t('hero.contactMe')}
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
