import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from './LearningTimeline.module.css';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaPhp, FaNodeJs, FaReact, FaLaravel, FaLaptopCode
} from 'react-icons/fa';
import { SiMysql } from 'react-icons/si';

const getTimelineIcon = (itemName) => {
  const name = itemName.toLowerCase();
  if (name.includes('html')) return <FaHtml5 color="#E34F26" />;
  if (name.includes('css')) return <FaCss3Alt color="#1572B6" />;
  if (name.includes('javascript')) return <FaJs color="#F7DF1E" />;
  if (name.includes('php')) return <FaPhp color="#777BB4" />;
  if (name.includes('mysql')) return <SiMysql color="#4479A1" />;
  if (name.includes('node')) return <FaNodeJs color="#339933" />;
  if (name.includes('react')) return <FaReact color="#61DAFB" />;
  if (name.includes('laravel')) return <FaLaravel color="#FF2D20" />;
  return <FaLaptopCode color="var(--color-primary)" />;
};

export default function LearningTimeline() {
  const { t } = useTranslation();
  const timelineItems = t('timeline.items', { returnObjects: true });
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  return (
    <section className={`section ${styles.timeline}`}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gradient">{t('timeline.title')}</span>
        </motion.h2>

        <div className={styles['timeline-container']} ref={containerRef}>
          <div className={styles['timeline-line']}>
            <motion.div 
              className={styles['timeline-line-active']} 
              style={{ scaleY: scrollYProgress }} 
            />
          </div>

          {timelineItems.map((item, index) => (
            <div key={index} className={styles['timeline-item']}>
              <motion.div 
                className={styles['timeline-node']}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.2 }}
              />
              <motion.div 
                className={styles['timeline-content']}
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
              >
                <span style={{ fontSize: '1.5rem', display: 'flex' }}>
                  {getTimelineIcon(item)}
                </span>
                <span>{item}</span>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
