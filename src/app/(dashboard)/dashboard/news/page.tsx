"use client";

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

// Mock news data
const newsArticles = [
  {
    id: '1',
    title: {
      ar: 'اتصالات المغرب تعلن عن نتائج الربع الثالث',
      fr: 'Maroc Telecom annonce ses résultats T3',
      en: 'Maroc Telecom Announces Q3 Results'
    },
    summary: {
      ar: 'أعلنت اتصالات المغرب عن ارتفاع في الأرباح بنسبة 5% خلال الربع الثالث من عام 2025',
      fr: 'Maroc Telecom a annoncé une hausse de 5% de ses bénéfices au T3 2025',
      en: 'Maroc Telecom reported a 5% increase in profits for Q3 2025'
    },
    category: 'earnings',
    source: 'MarketWatch',
    time: '2h',
    ticker: 'IAM',
    sentiment: 'positive'
  },
  {
    id: '2',
    title: {
      ar: 'محللون يرفعون التوصية لسهم التجاري وفا بنك',
      fr: 'Les analystes relèvent leur recommandation sur Attijariwafa bank',
      en: 'Analysts Upgrade Attijariwafa Bank'
    },
    summary: {
      ar: 'رفع المحللون توصيتهم للسهم إلى "شراء" مع سعر مستهدف 520 درهم',
      fr: 'Les analystes ont relevé leur recommandation à "Achat" avec un objectif de 520 MAD',
      en: 'Analysts upgraded the stock to "Buy" with a price target of 520 MAD'
    },
    category: 'analysis',
    source: 'Reuters',
    time: '4h',
    ticker: 'ATW',
    sentiment: 'positive'
  },
  {
    id: '3',
    title: {
      ar: 'مؤشر مازي يسجل أعلى مستوى في 3 أشهر',
      fr: 'L\'indice MASI atteint son plus haut niveau en 3 mois',
      en: 'MASI Index Reaches 3-Month High'
    },
    summary: {
      ar: 'ارتفع مؤشر مازي بنسبة 0.30% ليغلق عند 14,892 نقطة',
      fr: 'Le MASI a progressé de 0,30% pour clôturer à 14 892 points',
      en: 'MASI rose 0.30% to close at 14,892 points'
    },
    category: 'market',
    source: 'Bloomberg',
    time: '5h',
    ticker: null,
    sentiment: 'positive'
  },
  {
    id: '4',
    title: {
      ar: 'شركة كوسومار تتراجع بعد تقرير الأرباح',
      fr: 'Cosumar recule après son rapport de résultats',
      en: 'Cosumar Declines After Earnings Report'
    },
    summary: {
      ar: 'تراجع سهم كوسومار بنسبة 1.27% بعد نتائج أقل من التوقعات',
      fr: 'L\'action Cosumar a reculé de 1,27% après des résultats inférieurs aux attentes',
      en: 'Cosumar shares fell 1.27% after results missed expectations'
    },
    category: 'earnings',
    source: 'Financial Times',
    time: '6h',
    ticker: 'CSR',
    sentiment: 'negative'
  },
  {
    id: '5',
    title: {
      ar: 'قطاع البنوك يقود مكاسب السوق اليوم',
      fr: 'Le secteur bancaire mène les gains du marché',
      en: 'Banking Sector Leads Market Gains'
    },
    summary: {
      ar: 'ارتفعت أسهم البنوك بشكل جماعي مع توقعات إيجابية للقطاع في 2026',
      fr: 'Les valeurs bancaires ont progressé collectivement avec des perspectives positives pour 2026',
      en: 'Banking stocks rose collectively with positive outlook for 2026'
    },
    category: 'sector',
    source: 'Reuters',
    time: '1d',
    ticker: null,
    sentiment: 'positive'
  },
  {
    id: '6',
    title: {
      ar: 'TAQA المغرب تعلن عن استثمار في الطاقة المتجددة',
      fr: 'TAQA Maroc annonce un investissement dans les énergies renouvelables',
      en: 'TAQA Morocco Announces Renewable Energy Investment'
    },
    summary: {
      ar: 'أعلنت TAQA المغرب عن خطة استثمارية بقيمة 2 مليار درهم في مشاريع الطاقة الشمسية',
      fr: 'TAQA Maroc a annoncé un plan d\'investissement de 2 milliards MAD dans des projets solaires',
      en: 'TAQA Morocco announced a 2 billion MAD investment plan in solar projects'
    },
    category: 'company',
    source: 'Local Press',
    time: '1d',
    ticker: 'TQM',
    sentiment: 'positive'
  },
  {
    id: '7',
    title: {
      ar: 'تقرير: توقعات النمو الاقتصادي المغربي لعام 2026',
      fr: 'Rapport: Perspectives de croissance économique du Maroc pour 2026',
      en: 'Report: Morocco Economic Growth Outlook for 2026'
    },
    summary: {
      ar: 'يتوقع صندوق النقد الدولي نمو الاقتصاد المغربي بنسبة 3.5% في عام 2026',
      fr: 'Le FMI prévoit une croissance de l\'économie marocaine de 3,5% en 2026',
      en: 'IMF forecasts Morocco\'s economy to grow 3.5% in 2026'
    },
    category: 'economy',
    source: 'IMF',
    time: '2d',
    ticker: null,
    sentiment: 'positive'
  },
  {
    id: '8',
    title: {
      ar: 'Label Vie توسع شبكة متاجرها في المغرب',
      fr: 'Label Vie étend son réseau de magasins au Maroc',
      en: 'Label Vie Expands Store Network in Morocco'
    },
    summary: {
      ar: 'أعلنت Label Vie عن افتتاح 15 متجر جديد في مختلف المدن المغربية',
      fr: 'Label Vie a annoncé l\'ouverture de 15 nouveaux magasins dans diverses villes marocaines',
      en: 'Label Vie announced opening 15 new stores in various Moroccan cities'
    },
    category: 'company',
    source: 'Company Release',
    time: '3d',
    ticker: 'LBV',
    sentiment: 'positive'
  }
];

const categories = [
  { id: 'all', label: { ar: 'الكل', fr: 'Tout', en: 'All' } },
  { id: 'market', label: { ar: 'السوق', fr: 'Marché', en: 'Market' } },
  { id: 'earnings', label: { ar: 'الأرباح', fr: 'Résultats', en: 'Earnings' } },
  { id: 'analysis', label: { ar: 'التحليل', fr: 'Analyse', en: 'Analysis' } },
  { id: 'company', label: { ar: 'الشركات', fr: 'Entreprises', en: 'Company' } },
  { id: 'sector', label: { ar: 'القطاعات', fr: 'Secteurs', en: 'Sector' } },
  { id: 'economy', label: { ar: 'الاقتصاد', fr: 'Économie', en: 'Economy' } },
];

export default function NewsPage() {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredNews = newsArticles.filter(article => {
    const matchesSearch = article.title[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.summary[language].toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getSentimentColor = (sentiment: string) => {
    if (sentiment === 'positive') return 'bg-emerald-500/20 text-emerald-400 border-emerald-400/30';
    if (sentiment === 'negative') return 'bg-red-500/20 text-red-400 border-red-400/30';
    return 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30';
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      market: 'bg-blue-500/20 text-blue-400 border-blue-400/30',
      earnings: 'bg-purple-500/20 text-purple-400 border-purple-400/30',
      analysis: 'bg-amber-500/20 text-amber-400 border-amber-400/30',
      company: 'bg-emerald-500/20 text-emerald-400 border-emerald-400/30',
      sector: 'bg-cyan-500/20 text-cyan-400 border-cyan-400/30',
      economy: 'bg-orange-500/20 text-orange-400 border-orange-400/30',
    };
    return colors[category] || 'bg-gray-500/20 text-gray-400 border-gray-400/30';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {language === 'ar' ? 'الأخبار' : language === 'fr' ? 'Actualités' : 'News'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'آخر أخبار السوق والشركات' : language === 'fr' ? 'Dernières actualités du marché et des entreprises' : 'Latest market and company news'}
          </p>
        </div>
        <div className="relative w-full md:w-80">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <Input
            placeholder={language === 'ar' ? 'بحث في الأخبار...' : language === 'fr' ? 'Rechercher...' : 'Search news...'}
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
            className={selectedCategory === category.id ? "btn-gradient" : ""}
          >
            {category.label[language]}
          </Button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Featured News */}
        {filteredNews.length > 0 && (
          <Card className="glass-card lg:col-span-2">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-64 h-48 md:h-auto rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-16 h-16 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className={getCategoryColor(filteredNews[0].category)}>
                      {categories.find(c => c.id === filteredNews[0].category)?.label[language]}
                    </Badge>
                    {filteredNews[0].ticker && (
                      <Badge variant="outline">{filteredNews[0].ticker}</Badge>
                    )}
                    <Badge className={getSentimentColor(filteredNews[0].sentiment)}>
                      {filteredNews[0].sentiment === 'positive' ? (language === 'ar' ? 'إيجابي' : language === 'fr' ? 'Positif' : 'Positive') :
                       filteredNews[0].sentiment === 'negative' ? (language === 'ar' ? 'سلبي' : language === 'fr' ? 'Négatif' : 'Negative') :
                       (language === 'ar' ? 'محايد' : language === 'fr' ? 'Neutre' : 'Neutral')}
                    </Badge>
                  </div>
                  <h2 className="text-xl font-bold mb-3">{filteredNews[0].title[language]}</h2>
                  <p className="text-muted-foreground mb-4">{filteredNews[0].summary[language]}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="text-primary font-medium">{filteredNews[0].source}</span>
                    <span>{filteredNews[0].time} {language === 'ar' ? 'منذ' : language === 'fr' ? 'il y a' : 'ago'}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* News List */}
        {filteredNews.slice(1).map((article) => (
          <Card key={article.id} className="glass-card hover:border-primary/50 transition-colors cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                  {article.ticker ? (
                    <span className="text-lg font-bold text-primary">{article.ticker}</span>
                  ) : (
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getCategoryColor(article.category)} variant="outline">
                      {categories.find(c => c.id === article.category)?.label[language]}
                    </Badge>
                    <Badge className={getSentimentColor(article.sentiment)} variant="outline">
                      {article.sentiment === 'positive' ? '+' : article.sentiment === 'negative' ? '-' : '='}
                    </Badge>
                  </div>
                  <h3 className="font-medium mb-2 line-clamp-2">{article.title[language]}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{article.summary[language]}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="text-primary">{article.source}</span>
                    <span>{article.time}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredNews.length === 0 && (
        <Card className="glass-card">
          <CardContent className="p-12 text-center">
            <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <h3 className="text-xl font-bold mb-2">
              {language === 'ar' ? 'لا توجد أخبار' : language === 'fr' ? 'Aucune actualité' : 'No News Found'}
            </h3>
            <p className="text-muted-foreground">
              {language === 'ar' ? 'جرب تغيير معايير البحث أو الفئة' : language === 'fr' ? 'Essayez de modifier vos critères de recherche' : 'Try adjusting your search criteria or category'}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Market Summary Card */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-lg">
            {language === 'ar' ? 'ملخص السوق' : language === 'fr' ? 'Résumé du marché' : 'Market Summary'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-secondary/30">
              <p className="text-sm text-muted-foreground mb-1">MASI</p>
              <p className="text-lg font-bold financial-number">14,892.35</p>
              <p className="text-sm positive financial-number">+0.30%</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-secondary/30">
              <p className="text-sm text-muted-foreground mb-1">MADEX</p>
              <p className="text-lg font-bold financial-number">12,045.67</p>
              <p className="text-sm negative financial-number">-0.10%</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-secondary/30">
              <p className="text-sm text-muted-foreground mb-1">{language === 'ar' ? 'حجم التداول' : language === 'fr' ? 'Volume' : 'Volume'}</p>
              <p className="text-lg font-bold financial-number">125M</p>
              <p className="text-sm text-muted-foreground">MAD</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-secondary/30">
              <p className="text-sm text-muted-foreground mb-1">{language === 'ar' ? 'الصفقات' : language === 'fr' ? 'Transactions' : 'Trades'}</p>
              <p className="text-lg font-bold financial-number">3,456</p>
              <p className="text-sm positive financial-number">+12%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
