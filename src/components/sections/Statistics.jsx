import { useTranslation } from 'react-i18next';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import styles from './Statistics.module.css';

function AnimatedNumber({ value }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}+</span>;
}

export default function Statistics() {
  const { t } = useTranslation();

  const stats = [
    { label: t('stats.projectsCompleted'), value: 25 },
    { label: t('stats.technologiesLearned'), value: 15 },
    { label: t('stats.linesOfCode'), value: 100000 },
    { label: t('stats.yearsOfLearning'), value: 3 },
    { label: t('stats.studentsAssisted'), value: 50 },
  ];

  return (
    <section className={`section ${styles.stats}`}>
      <div className="container">
        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className={styles['stat-card']}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className={`text-gradient ${styles.number}`}>
                {stat.value >= 10000 ? <AnimatedNumber value={stat.value / 1000} /> : <AnimatedNumber value={stat.value} />}
                {stat.value >= 10000 && 'k+'}
              </div>
              <div className={styles.label}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
