"use client";

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function EducationPage() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('basics');

  const categories = [
    { id: 'basics', name: language === 'ar' ? 'الأساسيات' : language === 'fr' ? 'Fondamentaux' : 'Basics', icon: '📚' },
    { id: 'technical', name: language === 'ar' ? 'التحليل الفني' : language === 'fr' ? 'Analyse technique' : 'Technical Analysis', icon: '📊' },
    { id: 'fundamental', name: language === 'ar' ? 'التحليل الأساسي' : language === 'fr' ? 'Analyse fondamentale' : 'Fundamental Analysis', icon: '📈' },
    { id: 'opcvm', name: 'OPCVM', icon: '💼' },
    { id: 'risk', name: language === 'ar' ? 'إدارة المخاطر' : language === 'fr' ? 'Gestion des risques' : 'Risk Management', icon: '🛡️' },
  ];

  const courses = {
    basics: [
      {
        id: '1',
        title: language === 'ar' ? 'ما هي البورصة؟' : language === 'fr' ? 'Qu\'est-ce que la bourse?' : 'What is the Stock Market?',
        description: language === 'ar' ? 'مقدمة شاملة لفهم كيفية عمل سوق الأسهم' : language === 'fr' ? 'Introduction complète pour comprendre le fonctionnement du marché boursier' : 'Comprehensive introduction to understanding how the stock market works',
        duration: '15 min',
        progress: 100,
        lessons: 5,
      },
      {
        id: '2',
        title: language === 'ar' ? 'بورصة الدار البيضاء' : language === 'fr' ? 'La Bourse de Casablanca' : 'Casablanca Stock Exchange',
        description: language === 'ar' ? 'تعرف على تاريخ وهيكل بورصة الدار البيضاء' : language === 'fr' ? 'Découvrez l\'histoire et la structure de la Bourse de Casablanca' : 'Learn about the history and structure of the Casablanca Stock Exchange',
        duration: '20 min',
        progress: 60,
        lessons: 4,
      },
      {
        id: '3',
        title: language === 'ar' ? 'كيف تقرأ الأسعار' : language === 'fr' ? 'Comment lire les cotations' : 'How to Read Stock Quotes',
        description: language === 'ar' ? 'فهم رموز الأسهم والأسعار والحجم' : language === 'fr' ? 'Comprendre les symboles, prix et volumes' : 'Understanding ticker symbols, prices, and volume',
        duration: '12 min',
        progress: 0,
        lessons: 3,
      },
    ],
    technical: [
      {
        id: '4',
        title: language === 'ar' ? 'مقدمة في التحليل الفني' : language === 'fr' ? 'Introduction à l\'analyse technique' : 'Introduction to Technical Analysis',
        description: language === 'ar' ? 'أساسيات قراءة الرسوم البيانية والأنماط' : language === 'fr' ? 'Bases de la lecture des graphiques et des patterns' : 'Basics of reading charts and patterns',
        duration: '25 min',
        progress: 30,
        lessons: 6,
      },
      {
        id: '5',
        title: language === 'ar' ? 'المؤشرات الفنية' : language === 'fr' ? 'Indicateurs techniques' : 'Technical Indicators',
        description: language === 'ar' ? 'RSI, MACD, المتوسطات المتحركة والمزيد' : language === 'fr' ? 'RSI, MACD, moyennes mobiles et plus' : 'RSI, MACD, Moving Averages and more',
        duration: '30 min',
        progress: 0,
        lessons: 8,
      },
    ],
    fundamental: [
      {
        id: '6',
        title: language === 'ar' ? 'قراءة البيانات المالية' : language === 'fr' ? 'Lecture des états financiers' : 'Reading Financial Statements',
        description: language === 'ar' ? 'تحليل الميزانية العمومية وقائمة الدخل' : language === 'fr' ? 'Analyse du bilan et du compte de résultat' : 'Analyzing balance sheets and income statements',
        duration: '35 min',
        progress: 0,
        lessons: 7,
      },
      {
        id: '7',
        title: language === 'ar' ? 'نسب التقييم' : language === 'fr' ? 'Ratios de valorisation' : 'Valuation Ratios',
        description: language === 'ar' ? 'P/E, P/B, PEG وكيفية استخدامها' : language === 'fr' ? 'P/E, P/B, PEG et comment les utiliser' : 'P/E, P/B, PEG and how to use them',
        duration: '25 min',
        progress: 0,
        lessons: 5,
      },
    ],
    opcvm: [
      {
        id: '8',
        title: language === 'ar' ? 'مقدمة في OPCVM' : language === 'fr' ? 'Introduction aux OPCVM' : 'Introduction to OPCVM',
        description: language === 'ar' ? 'ما هي صناديق الاستثمار وكيف تعمل' : language === 'fr' ? 'Qu\'est-ce que les fonds d\'investissement et comment fonctionnent-ils' : 'What are investment funds and how they work',
        duration: '20 min',
        progress: 0,
        lessons: 4,
      },
      {
        id: '9',
        title: language === 'ar' ? 'أنواع OPCVM' : language === 'fr' ? 'Types d\'OPCVM' : 'Types of OPCVM',
        description: language === 'ar' ? 'أسهم، سندات، نقدي، متنوع' : language === 'fr' ? 'Actions, obligations, monétaire, diversifié' : 'Equity, bonds, money market, diversified',
        duration: '18 min',
        progress: 0,
        lessons: 4,
      },
    ],
    risk: [
      {
        id: '10',
        title: language === 'ar' ? 'مبادئ إدارة المخاطر' : language === 'fr' ? 'Principes de gestion des risques' : 'Risk Management Principles',
        description: language === 'ar' ? 'كيفية حماية محفظتك من الخسائر' : language === 'fr' ? 'Comment protéger votre portefeuille des pertes' : 'How to protect your portfolio from losses',
        duration: '22 min',
        progress: 0,
        lessons: 5,
      },
      {
        id: '11',
        title: language === 'ar' ? 'التنويع' : language === 'fr' ? 'Diversification' : 'Diversification',
        description: language === 'ar' ? 'لا تضع كل البيض في سلة واحدة' : language === 'fr' ? 'Ne mettez pas tous vos œufs dans le même panier' : 'Don\'t put all your eggs in one basket',
        duration: '15 min',
        progress: 0,
        lessons: 3,
      },
    ],
  };

  const faqs = [
    {
      question: language === 'ar' ? 'ما هو الحد الأدنى للاستثمار في بورصة الدار البيضاء؟' : language === 'fr' ? 'Quel est le montant minimum pour investir à la Bourse de Casablanca?' : 'What is the minimum amount to invest in the Casablanca Stock Exchange?',
      answer: language === 'ar' ? 'لا يوجد حد أدنى رسمي، لكن ينصح بالبدء بمبلغ يسمح بتنويع المحفظة. معظم الوسطاء يقبلون مبالغ ابتداءً من 1000 درهم.' : language === 'fr' ? 'Il n\'y a pas de minimum officiel, mais il est conseillé de commencer avec un montant permettant la diversification. La plupart des courtiers acceptent des montants à partir de 1000 MAD.' : 'There is no official minimum, but it\'s advisable to start with an amount that allows diversification. Most brokers accept amounts starting from 1000 MAD.',
    },
    {
      question: language === 'ar' ? 'ما هي ساعات عمل البورصة؟' : language === 'fr' ? 'Quelles sont les heures d\'ouverture de la bourse?' : 'What are the stock exchange trading hours?',
      answer: language === 'ar' ? 'تفتح بورصة الدار البيضاء من الاثنين إلى الجمعة، من 9:30 صباحاً إلى 3:30 مساءً. مرحلة ما قبل الافتتاح من 9:00 إلى 9:30.' : language === 'fr' ? 'La Bourse de Casablanca est ouverte du lundi au vendredi, de 9h30 à 15h30. La phase de pré-ouverture est de 9h00 à 9h30.' : 'The Casablanca Stock Exchange is open Monday to Friday, from 9:30 AM to 3:30 PM. Pre-opening phase is from 9:00 to 9:30 AM.',
    },
    {
      question: language === 'ar' ? 'ما الفرق بين MASI و MADEX؟' : language === 'fr' ? 'Quelle est la différence entre MASI et MADEX?' : 'What is the difference between MASI and MADEX?',
      answer: language === 'ar' ? 'MASI يشمل جميع الأسهم المدرجة، بينما MADEX يشمل فقط الأسهم الأكثر سيولة. MADEX مصمم للمستثمرين الذين يبحثون عن سهولة الدخول والخروج.' : language === 'fr' ? 'Le MASI inclut toutes les actions cotées, tandis que le MADEX n\'inclut que les actions les plus liquides. Le MADEX est conçu pour les investisseurs recherchant une facilité d\'entrée et de sortie.' : 'MASI includes all listed stocks, while MADEX only includes the most liquid stocks. MADEX is designed for investors seeking easy entry and exit.',
    },
    {
      question: language === 'ar' ? 'كيف أفتح حساب استثمار؟' : language === 'fr' ? 'Comment ouvrir un compte d\'investissement?' : 'How do I open an investment account?',
      answer: language === 'ar' ? 'تحتاج للتواصل مع وسيط مرخص من قبل AMMC. ستحتاج لبطاقة التعريف الوطنية، إثبات العنوان، ونموذج فتح الحساب.' : language === 'fr' ? 'Vous devez contacter un courtier agréé par l\'AMMC. Vous aurez besoin d\'une CIN, d\'un justificatif de domicile et d\'un formulaire d\'ouverture de compte.' : 'You need to contact an AMMC-licensed broker. You will need a national ID card, proof of address, and an account opening form.',
    },
  ];

  const currentCourses = courses[activeCategory as keyof typeof courses] || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {language === 'ar' ? 'المحتوى التعليمي' : language === 'fr' ? 'Contenu éducatif' : 'Educational Content'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'تعلم أساسيات الاستثمار في سوق الأسهم المغربي' : language === 'fr' ? 'Apprenez les bases de l\'investissement sur le marché boursier marocain' : 'Learn the basics of investing in the Moroccan stock market'}
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          3/11 {language === 'ar' ? 'مكتملة' : language === 'fr' ? 'terminées' : 'completed'}
        </Badge>
      </div>

      {/* Progress Overview */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <h3 className="font-medium mb-2">
                {language === 'ar' ? 'تقدمك الإجمالي' : language === 'fr' ? 'Votre progression globale' : 'Your Overall Progress'}
              </h3>
              <Progress value={27} className="h-3" />
              <p className="text-sm text-muted-foreground mt-2">27% {language === 'ar' ? 'مكتمل' : language === 'fr' ? 'terminé' : 'complete'}</p>
            </div>
            <div className="flex gap-6 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">3</p>
                <p className="text-xs text-muted-foreground">{language === 'ar' ? 'دورات مكتملة' : language === 'fr' ? 'Cours terminés' : 'Courses Done'}</p>
              </div>
              <div>
                <p className="text-2xl font-bold">8</p>
                <p className="text-xs text-muted-foreground">{language === 'ar' ? 'متبقية' : language === 'fr' ? 'Restants' : 'Remaining'}</p>
              </div>
              <div>
                <p className="text-2xl font-bold">4.5h</p>
                <p className="text-xs text-muted-foreground">{language === 'ar' ? 'الوقت المتبقي' : language === 'fr' ? 'Temps restant' : 'Time Left'}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? "default" : "outline"}
            onClick={() => setActiveCategory(cat.id)}
            className={activeCategory === cat.id ? "btn-gradient" : ""}
          >
            <span className="mr-2">{cat.icon}</span>
            {cat.name}
          </Button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentCourses.map((course) => (
          <Card key={course.id} className="glass-card hover:border-primary/30 transition-all cursor-pointer">
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <Badge variant={course.progress === 100 ? "default" : course.progress > 0 ? "secondary" : "outline"} className="text-xs">
                  {course.progress === 100
                    ? (language === 'ar' ? 'مكتمل' : language === 'fr' ? 'Terminé' : 'Completed')
                    : course.progress > 0
                      ? (language === 'ar' ? 'قيد التقدم' : language === 'fr' ? 'En cours' : 'In Progress')
                      : (language === 'ar' ? 'لم يبدأ' : language === 'fr' ? 'Non commencé' : 'Not Started')}
                </Badge>
                <span className="text-xs text-muted-foreground">{course.duration}</span>
              </div>

              <h3 className="font-semibold mb-2">{course.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{course.description}</p>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>{course.lessons} {language === 'ar' ? 'دروس' : language === 'fr' ? 'leçons' : 'lessons'}</span>
                  <span>{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-1.5" />
              </div>

              <Button variant="ghost" className="w-full mt-4 hover:bg-primary/10">
                {course.progress === 100
                  ? (language === 'ar' ? 'مراجعة' : language === 'fr' ? 'Revoir' : 'Review')
                  : course.progress > 0
                    ? (language === 'ar' ? 'متابعة' : language === 'fr' ? 'Continuer' : 'Continue')
                    : (language === 'ar' ? 'ابدأ' : language === 'fr' ? 'Commencer' : 'Start')}
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FAQ Section */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-lg">
            {language === 'ar' ? 'الأسئلة الشائعة' : language === 'fr' ? 'Questions fréquentes' : 'Frequently Asked Questions'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border/30">
                <AccordionTrigger className="hover:no-underline hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
