"use client";

import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { features } from '@/lib/data';

export default function FeaturesPage() {
  const { t, language } = useLanguage();

  const detailedFeatures = [
    {
      id: 'realtime',
      icon: 'activity',
      title: { ar: 'بيانات السوق الفورية', fr: 'Données de marché en temps réel', en: 'Real-time Market Data' },
      description: { ar: 'تتبع جميع أسعار أسهم بورصة الدار البيضاء ومؤشرات السوق في الوقت الفعلي مع تحديثات فورية', fr: 'Suivez tous les prix des actions de la Bourse de Casablanca et les indices du marché en temps réel', en: 'Track all Casablanca Stock Exchange prices and market indices in real-time with instant updates' },
      items: {
        ar: ['أسعار الأسهم المباشرة', 'مؤشرات MASI و MADEX', 'حجم التداول اليومي', 'أوامر البيع والشراء'],
        fr: ['Prix des actions en direct', 'Indices MASI et MADEX', 'Volume de trading quotidien', 'Carnet d\'ordres'],
        en: ['Live stock prices', 'MASI & MADEX indices', 'Daily trading volume', 'Order book data'],
      },
    },
    {
      id: 'analysis',
      icon: 'chart',
      title: { ar: 'أدوات التحليل المتقدم', fr: 'Outils d\'analyse avancés', en: 'Advanced Analysis Tools' },
      description: { ar: 'استخدم أدوات التحليل الفني والأساسي الاحترافية لاتخاذ قرارات استثمارية مدروسة', fr: 'Utilisez des outils d\'analyse technique et fondamentale professionnels', en: 'Use professional technical and fundamental analysis tools for informed investment decisions' },
      items: {
        ar: ['رسوم بيانية تفاعلية', 'مؤشرات فنية (RSI, MACD, BB)', 'مقارنة الأسهم', 'تحليل القطاعات'],
        fr: ['Graphiques interactifs', 'Indicateurs techniques (RSI, MACD, BB)', 'Comparaison d\'actions', 'Analyse sectorielle'],
        en: ['Interactive charts', 'Technical indicators (RSI, MACD, BB)', 'Stock comparison', 'Sector analysis'],
      },
    },
    {
      id: 'opcvm',
      icon: 'briefcase',
      title: { ar: 'تحليل صناديق OPCVM', fr: 'Analyse des fonds OPCVM', en: 'OPCVM Fund Analysis' },
      description: { ar: 'تحليل شامل لجميع صناديق الاستثمار المغربية مع مقارنة الأداء والمخاطر', fr: 'Analyse complète de tous les fonds d\'investissement marocains avec comparaison des performances', en: 'Comprehensive analysis of all Moroccan investment funds with performance comparison' },
      items: {
        ar: ['450+ صندوق OPCVM', 'مقارنة الأداء', 'تصنيف المخاطر', 'معلومات مدير الصندوق'],
        fr: ['450+ fonds OPCVM', 'Comparaison des performances', 'Classification des risques', 'Info gestionnaire'],
        en: ['450+ OPCVM funds', 'Performance comparison', 'Risk classification', 'Fund manager info'],
      },
    },
    {
      id: 'alerts',
      icon: 'bell',
      title: { ar: 'تنبيهات ذكية مخصصة', fr: 'Alertes intelligentes personnalisées', en: 'Smart Custom Alerts' },
      description: { ar: 'أنشئ تنبيهات مخصصة للأسعار والأحجام واحصل على إشعارات فورية', fr: 'Créez des alertes personnalisées sur les prix et volumes et recevez des notifications instantanées', en: 'Create custom price and volume alerts and receive instant notifications' },
      items: {
        ar: ['تنبيهات السعر', 'تنبيهات الحجم', 'إشعارات البريد والموبايل', 'تنبيهات افتتاح/إغلاق السوق'],
        fr: ['Alertes de prix', 'Alertes de volume', 'Notifications email/mobile', 'Alertes ouverture/clôture'],
        en: ['Price alerts', 'Volume alerts', 'Email/mobile notifications', 'Market open/close alerts'],
      },
    },
    {
      id: 'watchlist',
      icon: 'star',
      title: { ar: 'قوائم المتابعة', fr: 'Listes de suivi', en: 'Watchlists' },
      description: { ar: 'أنشئ قوائم متابعة مخصصة لتتبع أسهمك وصناديقك المفضلة', fr: 'Créez des listes personnalisées pour suivre vos actions et fonds préférés', en: 'Create custom watchlists to track your favorite stocks and funds' },
      items: {
        ar: ['قوائم غير محدودة', 'ترتيب مخصص', 'تصدير البيانات', 'مزامنة عبر الأجهزة'],
        fr: ['Listes illimitées', 'Tri personnalisé', 'Export de données', 'Sync multi-appareils'],
        en: ['Unlimited lists', 'Custom sorting', 'Data export', 'Cross-device sync'],
      },
    },
    {
      id: 'ai',
      icon: 'brain',
      title: { ar: 'رؤى الذكاء الاصطناعي', fr: 'Insights IA', en: 'AI Insights' },
      description: { ar: 'توصيات وتحليلات مدعومة بالذكاء الاصطناعي للسوق المغربي', fr: 'Recommandations et analyses alimentées par l\'IA pour le marché marocain', en: 'AI-powered recommendations and analysis for the Moroccan market' },
      items: {
        ar: ['تحليل اتجاهات السوق', 'توقعات الأداء', 'كشف الأنماط', 'ملخصات يومية'],
        fr: ['Analyse des tendances', 'Prévisions de performance', 'Détection de patterns', 'Résumés quotidiens'],
        en: ['Trend analysis', 'Performance forecasts', 'Pattern detection', 'Daily summaries'],
      },
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.nav.features}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.landing.features.subtitle}
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {detailedFeatures.map((feature, idx) => (
              <div key={feature.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{feature.title[language]}</h2>
                  <p className="text-muted-foreground mb-6">{feature.description[language]}</p>
                  <ul className="space-y-3">
                    {feature.items[language].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`glass-card p-8 aspect-video flex items-center justify-center ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="text-6xl text-primary/20">
                    <svg className="w-32 h-32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
