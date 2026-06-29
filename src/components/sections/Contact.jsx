import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import styles from './Contact.module.css';
import { Copy, CheckCircle2 } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import { useState } from 'react';

export default function Contact() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const email = "faresahmedsaberhamed@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gradient">{t('contact.title')}</span>
        </motion.h2>

        <div className={styles.grid}>
          <motion.div 
            className={styles['info-card']}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles['info-item']}>
              <h4>{t('contact.emailPlaceholder')}</h4>
              <p>{email}</p>
              <button className={styles['btn-copy']} onClick={handleCopy}>
                {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
                {t('contact.copyEmail')}
              </button>
            </div>

            <div className={styles['info-item']}>
              <h4>{t('contact.locationPlaceholder')}</h4>
              <p>Egypt</p>
            </div>

            <div className={styles['social-links']}>
              <a href="https://github.com/faresahmedsaberhamed" target="_blank" rel="noreferrer" className={styles['social-link']}>
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/fares-ahmed-42503a3aa/" target="_blank" rel="noreferrer" className={styles['social-link']}>
                <FaLinkedin size={20} />
              </a>
              <a href="https://x.com/Devfaresahmed" target="_blank" rel="noreferrer" className={styles['social-link']}>
                <FaTwitter size={20} />
              </a>
              <a href="https://www.facebook.com/Devfaresahmed" target="_blank" rel="noreferrer" className={styles['social-link']}>
                <FaFacebook size={20} />
              </a>
            </div>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className={styles['form-group']}>
              <input type="email" placeholder={t('contact.emailPlaceholder')} className={styles.input} required />
            </div>
            <div className={styles['form-group']}>
              <textarea placeholder={t('contact.messagePlaceholder')} className={styles.textarea} required></textarea>
            </div>
            <button type="submit" className={styles['btn-submit']}>
              {t('contact.send')}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
