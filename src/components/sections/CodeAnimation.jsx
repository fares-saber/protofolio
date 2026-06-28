import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './CodeAnimation.module.css';

const terminalSequence = [
  { type: 'command', text: 'npm install framer-motion lucide-react i18next' },
  { type: 'output', text: 'added 3 packages, and audited 152 packages in 2s' },
  { type: 'command', text: 'php artisan migrate' },
  { type: 'output', text: 'Migration table created successfully.\nMigrating: 2026_01_01_create_users_table\nMigrated:  2026_01_01_create_users_table (42.12ms)' },
  { type: 'command', text: 'git commit -m "feat: Add Devlix AI dashboard"' },
  { type: 'output', text: '[main 8f3c2a1] feat: Add Devlix AI dashboard\n 3 files changed, 142 insertions(+), 12 deletions(-)' },
  { type: 'command', text: 'npm run dev' },
  { type: 'output', text: 'VITE v5.0.0 ready in 345 ms\n\n➜  Local:   http://localhost:5173/\n➜  Network: use --host to expose' },
];

export default function CodeAnimation() {
  const [lines, setLines] = useState([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    if (currentLineIndex >= terminalSequence.length) return;

    const currentStep = terminalSequence[currentLineIndex];

    if (currentStep.type === 'command') {
      let charIndex = 0;
      const typeInterval = setInterval(() => {
        setTypedText(currentStep.text.substring(0, charIndex + 1));
        charIndex++;
        if (charIndex > currentStep.text.length) {
          clearInterval(typeInterval);
          setTimeout(() => {
            setLines(prev => [...prev, { ...currentStep }]);
            setTypedText('');
            setCurrentLineIndex(prev => prev + 1);
          }, 400); // Wait before showing output
        }
      }, 50); // Typing speed
      return () => clearInterval(typeInterval);
    } else if (currentStep.type === 'output') {
      const timeout = setTimeout(() => {
        setLines(prev => [...prev, { ...currentStep }]);
        setCurrentLineIndex(prev => prev + 1);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex, isVisible]);

  return (
    <section className={`section ${styles['code-section']}`}>
      <div className="container">
        <motion.div 
          className={styles.window}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          onViewportEnter={() => setIsVisible(true)}
        >
          <div className={styles.titlebar}>
            <div className={`${styles.dot} ${styles.red}`}></div>
            <div className={`${styles.dot} ${styles.yellow}`}></div>
            <div className={`${styles.dot} ${styles.green}`}></div>
            <div className={styles.title}>fares@dev-machine: ~/portfolio</div>
          </div>
          
          <div className={styles.terminal}>
            {lines.map((line, idx) => (
              <div key={idx} className={styles.line}>
                {line.type === 'command' ? (
                  <>
                    <span className={styles.prompt}>$</span>
                    <span className={styles.command}>{line.text}</span>
                  </>
                ) : (
                  <div className={styles.output} style={{ whiteSpace: 'pre-line' }}>{line.text}</div>
                )}
              </div>
            ))}
            
            {currentLineIndex < terminalSequence.length && terminalSequence[currentLineIndex].type === 'command' && (
              <div className={styles.line}>
                <span className={styles.prompt}>$</span>
                <span className={styles.command}>{typedText}</span>
                <span className={styles.cursor}></span>
              </div>
            )}
            
            {currentLineIndex >= terminalSequence.length && (
              <div className={styles.line}>
                <span className={styles.prompt}>$</span>
                <span className={styles.cursor}></span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
