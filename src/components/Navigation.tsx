import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Navigation = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const navItems = [
    { key: 'home', href: '#home' },
    { key: 'about', href: '#about' },
    { key: 'experience', href: '#experience' },
    { key: 'skills', href: '#skills' },
    { key: 'achievements', href: '#achievements' },
    { key: 'creative', href: '#creative' },
    { key: 'education', href: '#education' },
    { key: 'contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <>
      {/* Desktop nav */}
      <nav className="hidden md:block fixed top-6 right-6 z-40 glass-effect rounded-full px-6 py-3">
        <ul className="flex gap-6">
          {navItems.map((item) => (
            <li key={item.key}>
              <a
                href={item.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group"
              >
                {t(`nav.${item.key}`)}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile toggle */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="glass-effect p-2 rounded-lg"
        >
          {open ? <X className="h-6 w-6 text-primary" /> : <Menu className="h-6 w-6 text-primary" />}
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div className="mobile-nav-overlay" role="dialog" aria-modal="true">
          <div className="mobile-nav-panel">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                className="mobile-nav-item"
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
