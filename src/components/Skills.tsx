import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Code2, Palette, Users } from 'lucide-react';

export const Skills = () => {
  const { t } = useLanguage();

  const skillCategories = [
    {
      icon: Code2,
      title: 'skills.technical',
      description: 'skills.technical.desc',
      color: 'from-primary to-purple-400',
    },
    {
      icon: Palette,
      title: 'skills.creative',
      description: 'skills.creative.desc',
      color: 'from-secondary to-amber-400',
    },
    {
      icon: Users,
      title: 'skills.soft',
      description: 'skills.soft.desc',
      color: 'from-pink-500 to-primary',
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="skills-title text-5xl font-bold text-center mb-16 gradient-text font-orbitron">
          {t('skills.title')}
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className="glass-effect border-primary/30 p-8 hover:glow-purple transition-all duration-300 hover:scale-105 text-center"
              >
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-br ${category.color} mb-6`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 font-orbitron">{t(category.title)}</h3>
                <p className="text-foreground/80 leading-relaxed font-cairo">
                  {t(category.description)}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
