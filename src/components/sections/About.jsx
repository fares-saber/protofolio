import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import styles from './About.module.css';
import { User, Code, BrainCircuit } from 'lucide-react';

export default function About() {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Image Side */}
          <motion.div variants={itemVariants} className={styles['image-container']}>
            <div className={styles['image-bg-blob']}></div>
            <div className="glass" style={{ width: '100%', height: '100%', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
              <img 
                src="/developer.png" 
                alt="Developer Illustration" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.05)', transition: 'transform 0.5s' }} 
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div variants={itemVariants}>
            <h2 className={styles.title}>
              <span className="text-gradient">{t('about.title')}</span>
            </h2>
            <p className={styles['text-content']}>
              {t('about.description')}
            </p>
            
            <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
              <div className={styles['glass-card']} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', flex: 1, background: 'var(--color-surface)' }}>
                <User size={32} color="var(--color-primary)" />
                <span style={{ fontWeight: 600 }}>Problem Solver</span>
              </div>
              <div className={styles['glass-card']} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', flex: 1, background: 'var(--color-surface)' }}>
                <Code size={32} color="var(--color-secondary)" />
                <span style={{ fontWeight: 600 }}>Clean Code</span>
              </div>
              <div className={styles['glass-card']} style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', flex: 1, background: 'var(--color-surface)' }}>
                <BrainCircuit size={32} color="var(--color-accent)" />
                <span style={{ fontWeight: 600 }}>Fast Learner</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
