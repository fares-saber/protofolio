import { useTranslation } from 'react-i18next';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import styles from './FeaturedProject.module.css';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export default function FeaturedProject() {
  const { t } = useTranslation();
  const features = t('projects.features', { returnObjects: true });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="projects" className={`section ${styles.project}`}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gradient">{t('projects.title')}</span>
        </motion.h2>

        <div className={styles['card-container']}>
          <motion.div 
            className={styles.card}
            style={{ rotateX, rotateY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles['image-wrapper']}>
              <img src="/Devlixx.jpg" alt="Devlix AI Dashboard" />
            </div>

            <div className={styles.content}>
              <h3 className={styles['project-name']}>{t('projects.projectName')}</h3>
              <p className={styles.description}>
                {t('projects.description')}
              </p>
              
              <div className={styles.features}>
                {features.map((feature, index) => (
                  <span key={index} className={styles['feature-tag']}>
                    {feature}
                  </span>
                ))}
              </div>

              <div className={styles.links}>
                <a href="#" className={styles['btn-visit']}>
                  Visit Site <ExternalLink size={18} />
                </a>
                <a href="#" className={styles['btn-visit']} style={{ background: 'var(--color-surface-hover)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}>
                  Source <FaGithub size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
