import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import styles from './Experience.module.css';
import { CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const { t } = useTranslation();
  const responsibilities = t('experience.responsibilities', { returnObjects: true });

  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gradient">{t('experience.title')}</span>
        </motion.h2>

        <motion.div 
          className={styles.card}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className={styles.glow}></div>
          
          <div className={styles.header}>
            <div className={styles['company-logo']}>
              ICT
            </div>
            <div className={styles['role-info']}>
              <h3>{t('experience.role')}</h3>
              <h4>{t('experience.company')}</h4>
            </div>
          </div>

          <p className={styles.description}>
            {t('experience.description')}
          </p>

          <div className={styles['responsibilities-grid']}>
            {responsibilities.map((item, index) => (
              <motion.div 
                key={index} 
                className={styles['responsibility-item']}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <CheckCircle2 size={16} color="var(--color-primary)" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
