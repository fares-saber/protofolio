import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';

export default function Footer() {
  const { t } = useTranslation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ padding: '60px 0 30px', borderTop: '1px solid var(--color-border)', background: 'var(--color-surface)', position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
        
        <div style={{ fontSize: '2rem', fontWeight: 800 }}>
          <span className="text-gradient">Fares Ahmed</span>
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="https://github.com/faresahmedsaberhamed" target="_blank" rel="noreferrer" style={{ padding: '12px', borderRadius: '50%', background: 'var(--color-surface-hover)', transition: '0.3s' }}>
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/fares-ahmed-42503a3aa/" target="_blank" rel="noreferrer" style={{ padding: '12px', borderRadius: '50%', background: 'var(--color-surface-hover)', transition: '0.3s' }}>
            <FaLinkedin size={20} />
          </a>
          <a href="https://x.com/Devfaresahmed" target="_blank" rel="noreferrer" style={{ padding: '12px', borderRadius: '50%', background: 'var(--color-surface-hover)', transition: '0.3s' }}>
            <FaTwitter size={20} />
          </a>
          <a href="https://www.facebook.com/Devfaresahmed" target="_blank" rel="noreferrer" style={{ padding: '12px', borderRadius: '50%', background: 'var(--color-surface-hover)', transition: '0.3s' }}>
            <FaFacebook size={20} />
          </a>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <ThemeToggle />
          <LanguageToggle />
        </div>

        <div style={{ width: '100%', height: '1px', background: 'var(--color-border)' }}></div>

        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <p style={{ color: 'var(--color-text-muted)' }}>{t('footer.copyright')}</p>
          
          <button 
            onClick={scrollToTop}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-muted)', transition: 'color 0.3s' }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
          >
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
