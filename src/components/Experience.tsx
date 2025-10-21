import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Briefcase, Calendar } from 'lucide-react';

export const Experience = () => {
  const { t } = useLanguage();

  const experiences = [
    {
      period: '2019 – الآن / Now',
      role: 'experience.babel',
      company: 'experience.babel.company',
      description: 'experience.babel.desc',
    },
    {
      period: '2021 – الآن / Now',
      role: 'experience.freelancer',
      description: 'experience.freelancer.desc',
    },
    {
      period: '2023 – الآن / Now',
      role: 'experience.ai',
      description: 'experience.ai.desc',
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <h2 className="experience-title text-5xl font-bold text-center mb-16 gradient-text font-orbitron">
          {t('experience.title')}
        </h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-primary hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1" />
                
                {/* Timeline Dot */}
                <div className="hidden md:flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-primary glow-purple relative">
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  </div>
                </div>

                <Card className="flex-1 glass-effect border-primary/30 p-6 hover:glow-purple transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-2 text-secondary mb-2">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm font-bold">{exp.period}</span>
                  </div>
                  
                  <div className="flex items-start gap-3 mb-3">
                    <Briefcase className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <h3 className="text-xl font-bold font-orbitron">{t(exp.role)}</h3>
                      {exp.company && (
                        <p className="text-sm text-muted-foreground font-cairo">{t(exp.company)}</p>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-foreground/80 font-cairo">{t(exp.description)}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
