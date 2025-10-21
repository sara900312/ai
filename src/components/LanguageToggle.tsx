import { Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

export const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button
      onClick={toggleLanguage}
      variant="secondary"
      size="lg"
      className="fixed top-6 left-6 z-50 glass-effect border-primary/30 hover:border-primary/50 hover:glow-purple transition-all text-base font-bold px-3 py-2 flex items-center shadow-2xl ring-1 ring-primary/40"
      aria-label={language === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
    >
      <span className="p-2 rounded-full bg-gradient-to-br from-purple-600 to-cyan-400 flex items-center justify-center mr-3 shadow-lg ring-1 ring-white/10">
        <Languages className="h-7 w-7 text-white" />
      </span>
      <span className="ml-0 text-lg font-semibold text-white">
        {language === 'ar' ? 'English' : 'العربية'}
      </span>
    </Button>
  );
};
