import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

export const Education = () => {
  const { t } = useLanguage();

  return (
    <section id="education" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="education-title text-5xl font-bold text-center mb-16 gradient-text font-orbitron">
          {t('education.title')}
        </h2>

        <Card className="glass-effect border-primary/30 p-8 hover:glow-purple transition-all duration-300">
          <div className="flex items-start gap-6">
            <div className="p-4 rounded-full bg-gradient-primary">
              <GraduationCap className="h-8 w-8 text-primary-foreground" />
            </div>

            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4 font-orbitron">
                {t('education.degree')}
              </h3>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span className="font-cairo">{t('education.university')}</span>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4 text-secondary" />
                  <span className="font-cairo">{t('education.graduation')}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
