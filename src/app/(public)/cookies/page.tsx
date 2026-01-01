"use client";

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function CookiesPage() {
  const { t, language } = useLanguage();
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: true,
    marketing: false,
    preferences: true,
  });

  const content = {
    ar: {
      title: 'تفضيلات ملفات تعريف الارتباط',
      subtitle: 'تحكم في كيفية استخدامنا لملفات تعريف الارتباط',
      description: 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك على منصتنا. يمكنك اختيار الأنواع التي تريد السماح بها.',
      categories: [
        {
          id: 'necessary',
          name: 'ضرورية',
          description: 'ملفات تعريف الارتباط الضرورية لعمل الموقع بشكل صحيح. لا يمكن تعطيلها.',
          required: true,
        },
        {
          id: 'analytics',
          name: 'التحليلات',
          description: 'تساعدنا على فهم كيفية استخدام الزوار للموقع لتحسين تجربة المستخدم.',
          required: false,
        },
        {
          id: 'marketing',
          name: 'التسويق',
          description: 'تُستخدم لتتبع الزوار عبر المواقع لعرض إعلانات ذات صلة.',
          required: false,
        },
        {
          id: 'preferences',
          name: 'التفضيلات',
          description: 'تحفظ تفضيلاتك مثل اللغة والإعدادات الأخرى.',
          required: false,
        },
      ],
      saveButton: 'حفظ التفضيلات',
      acceptAll: 'قبول الكل',
      rejectAll: 'رفض الكل (باستثناء الضرورية)',
      saved: 'تم حفظ تفضيلاتك!',
    },
    fr: {
      title: 'Préférences de Cookies',
      subtitle: 'Contrôlez comment nous utilisons les cookies',
      description: 'Nous utilisons des cookies pour améliorer votre expérience. Vous pouvez choisir les types que vous souhaitez autoriser.',
      categories: [
        {
          id: 'necessary',
          name: 'Nécessaires',
          description: 'Cookies essentiels au fonctionnement du site. Ne peuvent pas être désactivés.',
          required: true,
        },
        {
          id: 'analytics',
          name: 'Analytiques',
          description: 'Nous aident à comprendre l\'utilisation du site pour améliorer l\'expérience.',
          required: false,
        },
        {
          id: 'marketing',
          name: 'Marketing',
          description: 'Utilisés pour suivre les visiteurs et afficher des publicités pertinentes.',
          required: false,
        },
        {
          id: 'preferences',
          name: 'Préférences',
          description: 'Sauvegardent vos préférences comme la langue et autres paramètres.',
          required: false,
        },
      ],
      saveButton: 'Enregistrer les préférences',
      acceptAll: 'Tout accepter',
      rejectAll: 'Tout refuser (sauf nécessaires)',
      saved: 'Vos préférences ont été enregistrées!',
    },
    en: {
      title: 'Cookie Preferences',
      subtitle: 'Control how we use cookies',
      description: 'We use cookies to improve your experience on our platform. You can choose which types you want to allow.',
      categories: [
        {
          id: 'necessary',
          name: 'Necessary',
          description: 'Cookies essential for the website to function properly. Cannot be disabled.',
          required: true,
        },
        {
          id: 'analytics',
          name: 'Analytics',
          description: 'Help us understand how visitors use the site to improve user experience.',
          required: false,
        },
        {
          id: 'marketing',
          name: 'Marketing',
          description: 'Used to track visitors across websites to display relevant advertisements.',
          required: false,
        },
        {
          id: 'preferences',
          name: 'Preferences',
          description: 'Save your preferences like language and other settings.',
          required: false,
        },
      ],
      saveButton: 'Save Preferences',
      acceptAll: 'Accept All',
      rejectAll: 'Reject All (except necessary)',
      saved: 'Your preferences have been saved!',
    },
  };

  const c = content[language];

  const handleToggle = (id: string) => {
    if (id === 'necessary') return;
    setPreferences(prev => ({
      ...prev,
      [id]: !prev[id as keyof typeof prev],
    }));
  };

  const handleAcceptAll = () => {
    setPreferences({
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
    });
  };

  const handleRejectAll = () => {
    setPreferences({
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
    });
  };

  const handleSave = () => {
    toast.success(c.saved);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{c.title}</h1>
          <p className="text-muted-foreground">{c.subtitle}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <p className="text-muted-foreground mb-8 text-center">{c.description}</p>

            <div className="space-y-4 mb-8">
              {c.categories.map((category) => (
                <div key={category.id} className="glass-card p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{category.name}</h3>
                    <Switch
                      checked={preferences[category.id as keyof typeof preferences]}
                      onCheckedChange={() => handleToggle(category.id)}
                      disabled={category.required}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="outline" onClick={handleRejectAll} className="flex-1">
                {c.rejectAll}
              </Button>
              <Button variant="outline" onClick={handleAcceptAll} className="flex-1">
                {c.acceptAll}
              </Button>
              <Button onClick={handleSave} className="flex-1 btn-gradient">
                {c.saveButton}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
