"use client";

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';

export default function EducationPage() {
  const { language, t } = useLanguage();

  const content = {
    ar: {
      title: 'المركز التعليمي',
      subtitle: 'تعلم أساسيات الاستثمار في السوق المغربي',
      startLearning: 'ابدأ التعلم',
      categories: [
        {
          id: 'basics',
          title: 'أساسيات الاستثمار',
          description: 'تعلم المفاهيم الأساسية للاستثمار في البورصة',
          icon: 'book',
          articles: ['ما هي البورصة؟', 'كيف تبدأ الاستثمار', 'فهم المخاطر'],
        },
        {
          id: 'technical',
          title: 'التحليل الفني',
          description: 'أتقن قراءة الرسوم البيانية والمؤشرات الفنية',
          icon: 'chart',
          articles: ['قراءة الشموع اليابانية', 'مؤشر RSI', 'خطوط الاتجاه'],
        },
        {
          id: 'fundamental',
          title: 'التحليل الأساسي',
          description: 'تعلم تقييم الشركات والقوائم المالية',
          icon: 'calculator',
          articles: ['فهم القوائم المالية', 'نسبة P/E', 'تقييم الشركات'],
        },
        {
          id: 'opcvm',
          title: 'صناديق OPCVM',
          description: 'كل ما تحتاج معرفته عن صناديق الاستثمار',
          icon: 'briefcase',
          articles: ['أنواع الصناديق', 'كيفية الاختيار', 'المخاطر والعوائد'],
        },
        {
          id: 'strategies',
          title: 'استراتيجيات الاستثمار',
          description: 'تعرف على أهم استراتيجيات المستثمرين',
          icon: 'lightbulb',
          articles: ['الاستثمار طويل المدى', 'التنويع', 'إدارة المحفظة'],
        },
        {
          id: 'morocco',
          title: 'السوق المغربي',
          description: 'فهم خصائص بورصة الدار البيضاء',
          icon: 'flag',
          articles: ['تاريخ البورصة', 'القطاعات الرئيسية', 'المؤشرات المغربية'],
        },
      ],
      featuredTitle: 'مقالات مميزة',
      featuredArticles: [
        { title: 'دليل المبتدئين للاستثمار في بورصة الدار البيضاء', readTime: '10 دقائق', category: 'أساسيات' },
        { title: 'فهم مؤشر MASI وأهميته', readTime: '8 دقائق', category: 'المؤشرات' },
        { title: 'كيف تختار صندوق OPCVM المناسب لك', readTime: '12 دقيقة', category: 'OPCVM' },
      ],
      readArticle: 'قراءة المقال',
      viewAll: 'عرض الكل',
    },
    fr: {
      title: 'Centre Éducatif',
      subtitle: 'Apprenez les bases de l\'investissement au Maroc',
      startLearning: 'Commencer à apprendre',
      categories: [
        {
          id: 'basics',
          title: 'Bases de l\'investissement',
          description: 'Apprenez les concepts fondamentaux de la bourse',
          icon: 'book',
          articles: ['Qu\'est-ce que la bourse?', 'Comment commencer', 'Comprendre les risques'],
        },
        {
          id: 'technical',
          title: 'Analyse technique',
          description: 'Maîtrisez la lecture des graphiques et indicateurs',
          icon: 'chart',
          articles: ['Chandeliers japonais', 'Indicateur RSI', 'Lignes de tendance'],
        },
        {
          id: 'fundamental',
          title: 'Analyse fondamentale',
          description: 'Apprenez à évaluer les entreprises',
          icon: 'calculator',
          articles: ['États financiers', 'Ratio P/E', 'Évaluation d\'entreprises'],
        },
        {
          id: 'opcvm',
          title: 'Fonds OPCVM',
          description: 'Tout sur les fonds d\'investissement',
          icon: 'briefcase',
          articles: ['Types de fonds', 'Comment choisir', 'Risques et rendements'],
        },
        {
          id: 'strategies',
          title: 'Stratégies d\'investissement',
          description: 'Découvrez les principales stratégies',
          icon: 'lightbulb',
          articles: ['Investissement long terme', 'Diversification', 'Gestion de portefeuille'],
        },
        {
          id: 'morocco',
          title: 'Marché marocain',
          description: 'Comprendre la Bourse de Casablanca',
          icon: 'flag',
          articles: ['Histoire de la bourse', 'Secteurs principaux', 'Indices marocains'],
        },
      ],
      featuredTitle: 'Articles en vedette',
      featuredArticles: [
        { title: 'Guide du débutant pour investir à la Bourse de Casablanca', readTime: '10 min', category: 'Bases' },
        { title: 'Comprendre l\'indice MASI et son importance', readTime: '8 min', category: 'Indices' },
        { title: 'Comment choisir le bon fonds OPCVM', readTime: '12 min', category: 'OPCVM' },
      ],
      readArticle: 'Lire l\'article',
      viewAll: 'Voir tout',
    },
    en: {
      title: 'Education Center',
      subtitle: 'Learn the basics of investing in the Moroccan market',
      startLearning: 'Start Learning',
      categories: [
        {
          id: 'basics',
          title: 'Investment Basics',
          description: 'Learn fundamental concepts of stock market investing',
          icon: 'book',
          articles: ['What is the stock market?', 'How to start investing', 'Understanding risks'],
        },
        {
          id: 'technical',
          title: 'Technical Analysis',
          description: 'Master reading charts and technical indicators',
          icon: 'chart',
          articles: ['Japanese candlesticks', 'RSI indicator', 'Trend lines'],
        },
        {
          id: 'fundamental',
          title: 'Fundamental Analysis',
          description: 'Learn to evaluate companies and financial statements',
          icon: 'calculator',
          articles: ['Financial statements', 'P/E ratio', 'Company valuation'],
        },
        {
          id: 'opcvm',
          title: 'OPCVM Funds',
          description: 'Everything about investment funds',
          icon: 'briefcase',
          articles: ['Types of funds', 'How to choose', 'Risks and returns'],
        },
        {
          id: 'strategies',
          title: 'Investment Strategies',
          description: 'Discover key investment strategies',
          icon: 'lightbulb',
          articles: ['Long-term investing', 'Diversification', 'Portfolio management'],
        },
        {
          id: 'morocco',
          title: 'Moroccan Market',
          description: 'Understand the Casablanca Stock Exchange',
          icon: 'flag',
          articles: ['History of the exchange', 'Main sectors', 'Moroccan indices'],
        },
      ],
      featuredTitle: 'Featured Articles',
      featuredArticles: [
        { title: 'Beginner\'s Guide to Investing in the Casablanca Stock Exchange', readTime: '10 min', category: 'Basics' },
        { title: 'Understanding the MASI Index and Its Importance', readTime: '8 min', category: 'Indices' },
        { title: 'How to Choose the Right OPCVM Fund for You', readTime: '12 min', category: 'OPCVM' },
      ],
      readArticle: 'Read Article',
      viewAll: 'View All',
    },
  };

  const c = content[language];

  const getIcon = (icon: string) => {
    switch (icon) {
      case 'book':
        return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />;
      case 'chart':
        return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />;
      case 'calculator':
        return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />;
      case 'briefcase':
        return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />;
      case 'lightbulb':
        return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />;
      case 'flag':
        return <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{c.title}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">{c.subtitle}</p>
          <Button size="lg" className="btn-gradient">{c.startLearning}</Button>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.categories.map((category) => (
              <div key={category.id} className="feature-card group cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {getIcon(category.icon)}
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2">{category.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                <ul className="space-y-2">
                  {category.articles.map((article, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span className="text-muted-foreground">{article}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">{c.featuredTitle}</h2>
            <Button variant="ghost">{c.viewAll}</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.featuredArticles.map((article, idx) => (
              <div key={idx} className="glass-card p-6 group cursor-pointer hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{article.category}</span>
                  <span className="text-xs text-muted-foreground">{article.readTime}</span>
                </div>
                <h3 className="font-semibold mb-4 group-hover:text-primary transition-colors">{article.title}</h3>
                <Button variant="link" className="p-0 h-auto text-primary">
                  {c.readArticle}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
