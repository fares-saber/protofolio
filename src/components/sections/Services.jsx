import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import styles from './Services.module.css';
import { Layout, Server, Layers, Database, Network, Smartphone, MousePointer2 } from 'lucide-react';

export default function Services() {
  const { t } = useTranslation();

  const services = [
    { key: 'frontend', icon: Layout },
    { key: 'backend', icon: Server },
    { key: 'fullstack', icon: Layers },
    { key: 'database', icon: Database },
    { key: 'api', icon: Network },
    { key: 'responsive', icon: Smartphone },
    { key: 'ui', icon: MousePointer2 },
  ];

  return (
    <section id="services" className={`section ${styles.services}`}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gradient">{t('services.title')}</span>
        </motion.h2>

        <div className={styles.grid}>
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.key} 
                className={styles['service-card']}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className={styles['icon-wrapper']}>
                  <Icon size={32} />
                </div>
                <h3 className={styles['service-title']}>{t(`services.items.${service.key}`)}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
