import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import styles from './Skills.module.css';
import { Network, Smartphone } from 'lucide-react';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, 
  FaNodeJs, FaPhp, FaLaravel, 
  FaGitAlt, FaGithub 
} from 'react-icons/fa';
import { SiMysql } from 'react-icons/si';
import { useEffect, useState } from 'react';

const skillsData = [
  { name: 'HTML5', icon: FaHtml5, percentage: 95 },
  { name: 'CSS3', icon: FaCss3Alt, percentage: 90 },
  { name: 'JavaScript (ES6+)', icon: FaJs, percentage: 92 },
  { name: 'React.js', icon: FaReact, percentage: 88 },
  { name: 'Node.js', icon: FaNodeJs, percentage: 80 },
  { name: 'PHP', icon: FaPhp, percentage: 85 },
  { name: 'Laravel', icon: FaLaravel, percentage: 82 },
  { name: 'MySQL', icon: SiMysql, percentage: 85 },
  { name: 'Git', icon: FaGitAlt, percentage: 88 },
  { name: 'GitHub', icon: FaGithub, percentage: 90 },
  { name: 'REST APIs', icon: Network, percentage: 92 },
  { name: 'Responsive Design', icon: Smartphone, percentage: 95 },
];

function SkillCounter({ percentage, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const duration = 1500;
      const increment = percentage / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= percentage) {
          setCount(percentage);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isVisible, percentage]);

  return <span>{count}%</span>;
}

export default function Skills() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 } 
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    visible: { 
      y: 0, 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <motion.h2 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onViewportEnter={() => setIsVisible(true)}
        >
          <span className="text-gradient">{t('skills.title')}</span>
        </motion.h2>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillsData.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div key={index} variants={cardVariants} className={styles['skill-card']}>
                <div className={styles['skill-header']}>
                  <div className={styles['icon-wrapper']}>
                    <Icon size={24} />
                  </div>
                  <span className={styles['skill-name']}>{skill.name}</span>
                  <div className={styles['skill-percentage']}>
                    <SkillCounter percentage={skill.percentage} isVisible={isVisible} />
                  </div>
                </div>
                
                <div className={styles['progress-bar-bg']}>
                  <motion.div 
                    className={styles['progress-bar-fill']}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: skill.percentage / 100 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
