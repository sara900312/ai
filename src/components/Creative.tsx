import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Waves } from 'lucide-react';

export const Creative = () => {
  const { t } = useLanguage();

  return (
    <section id="creative" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="creative-title text-5xl font-bold text-center mb-4 gradient-text font-orbitron">
          {t('creative.title')}
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-xl font-cairo">
          {t('creative.subtitle')}
        </p>

        <Card className="glass-effect border-primary/30 p-12 relative overflow-hidden">
          {/* Audio Visualizer Placeholder */}
          <div className="relative h-64 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center gap-2">
              {[...Array(40)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 bg-gradient-primary rounded-full animate-pulse"
                  style={{
                    height: Math.random() * 100 + 50 + 'px',
                    animationDelay: Math.random() * 1 + 's',
                    animationDuration: Math.random() * 1 + 0.5 + 's',
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 text-center">
              <Waves className="h-16 w-16 text-primary mx-auto mb-4 animate-glow" />
              <p className="text-2xl font-bold gradient-text font-orbitron">
                Audio Visualizer
              </p>
              <p className="text-muted-foreground mt-2 font-cairo">
                Interactive sound wave visualization
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
