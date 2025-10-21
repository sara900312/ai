import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Trophy, Zap, Music, TrendingUp, Film } from 'lucide-react';

export const Achievements = () => {
  const { t } = useLanguage();

  const achievements = [
    { icon: Trophy, text: 'achievements.websites' },
    { icon: Zap, text: 'achievements.ai' },
    { icon: Music, text: 'achievements.music' },
    { icon: TrendingUp, text: 'achievements.engagement' },
    { icon: Film, text: 'achievements.film' },
  ];

  return (
    <section id="achievements" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="achievements-title text-5xl font-bold text-center mb-16 gradient-text font-orbitron">
          {t('achievements.title')}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <Card
                key={index}
                className="glass-effect border-primary/30 p-6 hover:glow-gold transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-gradient-secondary">
                    <Icon className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <p className="text-foreground/90 leading-relaxed font-cairo flex-1">
                    {t(achievement.text)}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
