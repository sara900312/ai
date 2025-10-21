import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export const Contact = () => {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: Mail,
      label: 'contact.email',
      value: 'neomart.space@gmail.com',
      href: 'mailto:neomart.space@gmail.com',
    },
    {
      icon: Phone,
      label: 'contact.phone',
      value: '+964 0777 684 5909',
      href: 'tel:+9640777684590',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <h2 className="contact-title text-5xl font-bold text-center mb-16 gradient-text font-orbitron">
          {t('contact.title')}
        </h2>

        <Card className="glass-effect border-primary/30 p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-2 gradient-text font-orbitron">
              {t('contact.cta')}
            </h3>
          </div>

          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = (
                <div className="glass-effect p-6 rounded-lg hover:glow-purple transition-all duration-300 hover:scale-105">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-gradient-primary">
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1 text-right">
                      <p className="text-sm text-muted-foreground mb-1 font-cairo">
                        {t(info.label)}
                      </p>
                      {info.label === 'contact.phone' ? (
                        <p className="font-bold font-orbitron first-line-indent">5909 684 0777 +964</p>
                      ) : (
                        <p className="font-bold font-orbitron">
                          {info.value.includes('.') ? info.value : t(info.value)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );

              return info.href ? (
                <a key={index} href={info.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={index}>{content}</div>
              );
            })}
          </div>

          <div className="mt-8 text-center" />
        </Card>
      </div>

      {/* Footer */}
      <div className="text-center mt-16 text-muted-foreground">
        <p className="font-cairo">
          © 2025 {t('about.name')} - {t('about.role').split('|')[0].trim()}
        </p>
      </div>
    </section>
  );
};
