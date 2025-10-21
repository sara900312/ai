import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Code2, Sparkles, Music, Video } from 'lucide-react';

export const About = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Code2, label: 'Web Development' },
    { icon: Sparkles, label: 'AI Innovation' },
    { icon: Music, label: 'Sound Engineering' },
    { icon: Video, label: 'Multimedia Production' },
  ];

  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4 gradient-text font-orbitron">
          {t('about.title')}
        </h2>

        <Card className="glass-effect border-primary/30 p-8 md:p-12 mt-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-2 font-orbitron">{t('about.name')}</h3>
            <p className="text-lg text-muted-foreground font-cairo">{t('about.role')}</p>
          </div>

          <div className="cinematic-frame mx-auto mb-8">
            <div className="cinematic-inner">
              <img src="https://cdn.builder.io/api/v1/image/assets%2F4f3aca9704be4adab2e42a597da8a04b%2F8a604f7e938a4100acae7dce8a51742f?format=webp&width=800" alt={t('about.name')} className="cinematic-image" loading="lazy" />
              <div className="cinematic-gradient-left" />
              <div className="cinematic-gradient-right" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="glass-effect p-4 rounded-lg text-center hover:glow-purple transition-all duration-300 hover:scale-105"
                >
                  <Icon className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium">{feature.label}</p>
                </div>
              );
            })}
          </div>

          <div className="space-y-4 mb-8">
            <div className="glass-effect p-4 rounded-lg">
              <p className="text-sm text-secondary font-bold mb-1">{t('about.degree')}</p>
              <p className="text-muted-foreground">{t('about.university')}</p>
              <p className="text-muted-foreground">{t('about.year')}</p>
            </div>
          </div>

          <p className="text-lg leading-relaxed text-foreground/90 font-cairo">
            {t('about.description')}
          </p>
        </Card>
      </div>
    </section>
  );
};
