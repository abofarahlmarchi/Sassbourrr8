"use client";

import { useState, useMemo } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { useLanguage, formatNumber, formatCurrency } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { stocks, generateChartData } from '@/lib/data';

export default function StockDetailPage() {
  const params = useParams();
  const ticker = params.ticker as string;
  const { language } = useLanguage();
  const [timeRange, setTimeRange] = useState<'1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL'>('1M');
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  const stock = stocks.find(s => s.ticker.toUpperCase() === ticker.toUpperCase());

  // Move useMemo before conditional return to satisfy rules of hooks
  const chartData = useMemo(() => {
    const days = timeRange === '1D' ? 1 : timeRange === '1W' ? 7 : timeRange === '1M' ? 30 : timeRange === '3M' ? 90 : timeRange === '1Y' ? 365 : 730;
    return generateChartData(days);
  }, [timeRange]);

  if (!stock) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <svg className="w-16 h-16 text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-xl font-bold mb-2">
          {language === 'ar' ? 'السهم غير موجود' : language === 'fr' ? 'Action non trouvée' : 'Stock Not Found'}
        </h2>
        <p className="text-muted-foreground mb-4">
          {language === 'ar' ? `السهم ${ticker} غير موجود في قاعدة البيانات` : language === 'fr' ? `L'action ${ticker} n'existe pas dans notre base de données` : `The stock ${ticker} doesn't exist in our database`}
        </p>
        <Link href="/dashboard/stocks">
          <Button>
            {language === 'ar' ? 'العودة للأسهم' : language === 'fr' ? 'Retour aux actions' : 'Back to Stocks'}
          </Button>
        </Link>
      </div>
    );
  }

  const pricePosition = ((stock.price - stock.low52Week) / (stock.high52Week - stock.low52Week)) * 100;

  const technicalIndicators = [
    { name: 'RSI (14)', value: 58.5, signal: 'neutral' },
    { name: 'MACD', value: 2.34, signal: 'bullish' },
    { name: 'SMA (20)', value: stock.price * 0.98, signal: 'bullish' },
    { name: 'SMA (50)', value: stock.price * 0.95, signal: 'bullish' },
    { name: 'SMA (200)', value: stock.price * 0.92, signal: 'bullish' },
    { name: 'Bollinger', value: 0, signal: 'neutral' },
  ];

  const getSignalBadge = (signal: string) => {
    if (signal === 'bullish') {
      return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-400/30">{language === 'ar' ? 'صاعد' : language === 'fr' ? 'Haussier' : 'Bullish'}</Badge>;
    }
    if (signal === 'bearish') {
      return <Badge className="bg-red-500/20 text-red-400 border-red-400/30">{language === 'ar' ? 'هابط' : language === 'fr' ? 'Baissier' : 'Bearish'}</Badge>;
    }
    return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-400/30">{language === 'ar' ? 'محايد' : language === 'fr' ? 'Neutre' : 'Neutral'}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Link href="/dashboard/stocks" className="text-muted-foreground hover:text-foreground transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold">{stock.ticker}</h1>
            <Badge variant="outline">{stock.sector}</Badge>
          </div>
          <p className="text-lg text-muted-foreground">{stock.name}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            variant={isInWatchlist ? "default" : "outline"}
            onClick={() => setIsInWatchlist(!isInWatchlist)}
            className={isInWatchlist ? "btn-gradient" : ""}
          >
            <svg className={`w-4 h-4 mr-2 ${isInWatchlist ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            {isInWatchlist
              ? (language === 'ar' ? 'في المتابعة' : language === 'fr' ? 'Suivi' : 'Watching')
              : (language === 'ar' ? 'إضافة للمتابعة' : language === 'fr' ? 'Ajouter au suivi' : 'Add to Watchlist')}
          </Button>
          <Link href={`/dashboard/comparison?stocks=${stock.ticker}`}>
            <Button variant="outline">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              {language === 'ar' ? 'مقارنة' : language === 'fr' ? 'Comparer' : 'Compare'}
            </Button>
          </Link>
          <Button variant="outline">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {language === 'ar' ? 'تنبيه' : language === 'fr' ? 'Alerte' : 'Alert'}
          </Button>
        </div>
      </div>

      {/* Price Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card lg:col-span-2">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-4xl font-bold financial-number">{stock.price.toFixed(2)} <span className="text-lg text-muted-foreground">MAD</span></p>
                <div className="flex items-center gap-2 mt-2">
                  {stock.changePercent >= 0 ? (
                    <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                    </svg>
                  )}
                  <span className={`text-lg font-medium ${stock.changePercent >= 0 ? 'positive' : 'negative'}`}>
                    {stock.changePercent >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                  </span>
                </div>
              </div>

              {/* Time Range Selector */}
              <div className="flex gap-1 bg-secondary/50 rounded-lg p-1">
                {(['1D', '1W', '1M', '3M', '1Y', 'ALL'] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      timeRange === range ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart Placeholder */}
            <div className="h-64 bg-secondary/30 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Simple visual chart representation */}
              <div className="absolute inset-0 flex items-end px-4 pb-4">
                {chartData.slice(-30).map((point, index) => {
                  const maxVal = Math.max(...chartData.slice(-30).map(p => p.value));
                  const minVal = Math.min(...chartData.slice(-30).map(p => p.value));
                  const height = ((point.value - minVal) / (maxVal - minVal)) * 100;
                  return (
                    <div
                      key={index}
                      className="flex-1 mx-0.5"
                      style={{ height: '100%' }}
                    >
                      <div
                        className={`w-full rounded-t transition-all ${stock.changePercent >= 0 ? 'bg-emerald-500/40' : 'bg-red-500/40'}`}
                        style={{ height: `${height}%`, marginTop: 'auto' }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <p className="text-muted-foreground z-10">
                {language === 'ar' ? 'الرسم البياني التفاعلي' : language === 'fr' ? 'Graphique interactif' : 'Interactive Chart'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Key Stats */}
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">
              {language === 'ar' ? 'إحصائيات رئيسية' : language === 'fr' ? 'Statistiques clés' : 'Key Statistics'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between py-2 border-b border-border/30">
              <span className="text-muted-foreground">{language === 'ar' ? 'الافتتاح' : language === 'fr' ? 'Ouverture' : 'Open'}</span>
              <span className="font-medium financial-number">{(stock.price - stock.change).toFixed(2)} MAD</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border/30">
              <span className="text-muted-foreground">{language === 'ar' ? 'أعلى' : language === 'fr' ? 'Plus haut' : 'High'}</span>
              <span className="font-medium financial-number">{(stock.price * 1.02).toFixed(2)} MAD</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border/30">
              <span className="text-muted-foreground">{language === 'ar' ? 'أدنى' : language === 'fr' ? 'Plus bas' : 'Low'}</span>
              <span className="font-medium financial-number">{(stock.price * 0.98).toFixed(2)} MAD</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border/30">
              <span className="text-muted-foreground">{language === 'ar' ? 'الحجم' : 'Volume'}</span>
              <span className="font-medium financial-number">{formatNumber(stock.volume, language)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border/30">
              <span className="text-muted-foreground">{language === 'ar' ? 'القيمة السوقية' : language === 'fr' ? 'Cap. boursière' : 'Market Cap'}</span>
              <span className="font-medium financial-number">{(stock.marketCap / 1000000000).toFixed(1)}B MAD</span>
            </div>

            {/* 52 Week Range */}
            <div className="pt-2">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">{language === 'ar' ? 'نطاق 52 أسبوع' : language === 'fr' ? 'Plage 52 sem.' : '52 Week Range'}</span>
              </div>
              <div className="relative">
                <Progress value={pricePosition} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>{stock.low52Week.toFixed(2)}</span>
                  <span>{stock.high52Week.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-secondary/50 p-1 mb-4">
          <TabsTrigger value="overview">
            {language === 'ar' ? 'نظرة عامة' : language === 'fr' ? 'Aperçu' : 'Overview'}
          </TabsTrigger>
          <TabsTrigger value="technical">
            {language === 'ar' ? 'التحليل الفني' : language === 'fr' ? 'Analyse technique' : 'Technical'}
          </TabsTrigger>
          <TabsTrigger value="fundamentals">
            {language === 'ar' ? 'الأساسيات' : language === 'fr' ? 'Fondamentaux' : 'Fundamentals'}
          </TabsTrigger>
          <TabsTrigger value="news">
            {language === 'ar' ? 'الأخبار' : language === 'fr' ? 'Actualités' : 'News'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="glass-card">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">{language === 'ar' ? 'أعلى 52 أسبوع' : language === 'fr' ? 'Plus haut 52 sem.' : '52W High'}</p>
                <p className="text-xl font-bold financial-number">{stock.high52Week.toFixed(2)} MAD</p>
                <p className={`text-xs mt-1 ${stock.price >= stock.high52Week * 0.95 ? 'positive' : 'text-muted-foreground'}`}>
                  {((stock.price / stock.high52Week - 1) * 100).toFixed(1)}% {language === 'ar' ? 'من الأعلى' : language === 'fr' ? 'du plus haut' : 'from high'}
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">{language === 'ar' ? 'أدنى 52 أسبوع' : language === 'fr' ? 'Plus bas 52 sem.' : '52W Low'}</p>
                <p className="text-xl font-bold financial-number">{stock.low52Week.toFixed(2)} MAD</p>
                <p className={`text-xs mt-1 ${stock.price <= stock.low52Week * 1.05 ? 'negative' : 'positive'}`}>
                  +{((stock.price / stock.low52Week - 1) * 100).toFixed(1)}% {language === 'ar' ? 'من الأدنى' : language === 'fr' ? 'du plus bas' : 'from low'}
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">{language === 'ar' ? 'متوسط الحجم' : language === 'fr' ? 'Volume moyen' : 'Avg Volume'}</p>
                <p className="text-xl font-bold financial-number">{formatNumber(Math.floor(stock.volume * 0.85), language)}</p>
                <p className={`text-xs mt-1 ${stock.volume > stock.volume * 0.85 ? 'positive' : 'negative'}`}>
                  {stock.volume > stock.volume * 0.85 ? '+' : ''}{((stock.volume / (stock.volume * 0.85) - 1) * 100).toFixed(0)}% {language === 'ar' ? 'اليوم' : language === 'fr' ? 'aujourd\'hui' : 'today'}
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground mb-1">{language === 'ar' ? 'القطاع' : 'Sector'}</p>
                <p className="text-xl font-bold">{stock.sector}</p>
                <p className="text-xs mt-1 text-muted-foreground">
                  Casablanca Stock Exchange
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Company Info */}
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                {language === 'ar' ? 'عن الشركة' : language === 'fr' ? 'À propos' : 'About Company'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {stock.ticker === 'IAM' && (language === 'ar' ? 'اتصالات المغرب (مروك تيليكوم) هي شركة اتصالات رائدة في المغرب وأفريقيا، تقدم خدمات الهاتف الثابت والمحمول والإنترنت. تأسست عام 1998 وهي مدرجة في بورصة الدار البيضاء وباريس.' : language === 'fr' ? 'Maroc Telecom est un opérateur de télécommunications leader au Maroc et en Afrique, offrant des services de téléphonie fixe, mobile et Internet. Fondée en 1998, elle est cotée à la Bourse de Casablanca et de Paris.' : 'Maroc Telecom is a leading telecommunications operator in Morocco and Africa, offering fixed, mobile, and Internet services. Founded in 1998, it is listed on the Casablanca and Paris stock exchanges.')}
                {stock.ticker === 'ATW' && (language === 'ar' ? 'التجاري وفا بنك هو أكبر مجموعة مصرفية في المغرب ومن أكبر البنوك في أفريقيا. يقدم خدمات مصرفية متنوعة للأفراد والشركات عبر شبكة واسعة من الفروع.' : language === 'fr' ? 'Attijariwafa bank est le plus grand groupe bancaire du Maroc et l\'une des plus grandes banques d\'Afrique. Elle offre des services bancaires diversifiés aux particuliers et aux entreprises.' : 'Attijariwafa bank is the largest banking group in Morocco and one of the largest banks in Africa. It offers diverse banking services to individuals and businesses.')}
                {!['IAM', 'ATW'].includes(stock.ticker) && (language === 'ar' ? `${stock.name} هي شركة مغربية رائدة في قطاع ${stock.sector}، مدرجة في بورصة الدار البيضاء.` : language === 'fr' ? `${stock.name} est une entreprise marocaine leader dans le secteur ${stock.sector}, cotée à la Bourse de Casablanca.` : `${stock.name} is a leading Moroccan company in the ${stock.sector} sector, listed on the Casablanca Stock Exchange.`)}
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technical" className="space-y-6">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                {language === 'ar' ? 'المؤشرات الفنية' : language === 'fr' ? 'Indicateurs techniques' : 'Technical Indicators'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {technicalIndicators.map((indicator) => (
                  <div key={indicator.name} className="p-4 rounded-lg bg-secondary/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{indicator.name}</span>
                      {getSignalBadge(indicator.signal)}
                    </div>
                    {indicator.value > 0 && (
                      <p className="text-xl font-bold financial-number">{indicator.value.toFixed(2)}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                {language === 'ar' ? 'ملخص الإشارات' : language === 'fr' ? 'Résumé des signaux' : 'Signal Summary'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <p className="text-3xl font-bold text-emerald-400">4</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'شراء' : language === 'fr' ? 'Achat' : 'Buy'}</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-400">2</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'محايد' : language === 'fr' ? 'Neutre' : 'Neutral'}</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-400">0</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'بيع' : language === 'fr' ? 'Vente' : 'Sell'}</p>
                </div>
              </div>
              <div className="mt-4 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center">
                <p className="font-bold text-emerald-400">
                  {language === 'ar' ? 'التوصية: شراء' : language === 'fr' ? 'Recommandation: Achat' : 'Recommendation: Buy'}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fundamentals" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">
                  {language === 'ar' ? 'نسب التقييم' : language === 'fr' ? 'Ratios de valorisation' : 'Valuation Ratios'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted-foreground">P/E Ratio</span>
                  <span className="font-medium financial-number">15.8</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted-foreground">P/B Ratio</span>
                  <span className="font-medium financial-number">2.1</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted-foreground">EPS</span>
                  <span className="font-medium financial-number">{(stock.price / 15.8).toFixed(2)} MAD</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted-foreground">{language === 'ar' ? 'عائد التوزيعات' : language === 'fr' ? 'Rendement div.' : 'Dividend Yield'}</span>
                  <span className="font-medium financial-number">3.2%</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">PEG Ratio</span>
                  <span className="font-medium financial-number">1.2</span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">
                  {language === 'ar' ? 'الأداء المالي' : language === 'fr' ? 'Performance financière' : 'Financial Performance'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted-foreground">{language === 'ar' ? 'الإيرادات' : language === 'fr' ? 'Revenus' : 'Revenue'}</span>
                  <span className="font-medium financial-number">{(stock.marketCap / 5 / 1000000000).toFixed(1)}B MAD</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted-foreground">{language === 'ar' ? 'صافي الربح' : language === 'fr' ? 'Bénéfice net' : 'Net Income'}</span>
                  <span className="font-medium financial-number">{(stock.marketCap / 25 / 1000000000).toFixed(2)}B MAD</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted-foreground">ROE</span>
                  <span className="font-medium financial-number">12.5%</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/30">
                  <span className="text-muted-foreground">ROA</span>
                  <span className="font-medium financial-number">4.8%</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">{language === 'ar' ? 'هامش الربح' : language === 'fr' ? 'Marge bénéficiaire' : 'Profit Margin'}</span>
                  <span className="font-medium financial-number">18.5%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="news" className="space-y-6">
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                {language === 'ar' ? 'آخر الأخبار' : language === 'fr' ? 'Dernières actualités' : 'Latest News'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: language === 'ar' ? `${stock.name} تعلن عن نتائج الربع الثالث` : language === 'fr' ? `${stock.name} annonce ses résultats T3` : `${stock.name} announces Q3 results`,
                    source: 'MarketWatch',
                    time: '2h',
                  },
                  {
                    title: language === 'ar' ? 'محللون يرفعون التوصية للشراء' : language === 'fr' ? 'Les analystes relèvent leur recommandation à l\'achat' : 'Analysts upgrade to buy',
                    source: 'Reuters',
                    time: '1d',
                  },
                  {
                    title: language === 'ar' ? 'تقرير القطاع: نظرة إيجابية لعام 2026' : language === 'fr' ? 'Rapport sectoriel: perspectives positives pour 2026' : 'Sector report: Positive outlook for 2026',
                    source: 'Bloomberg',
                    time: '3d',
                  },
                ].map((news, index) => (
                  <div key={index} className="flex items-start gap-4 py-3 border-b border-border/30 last:border-0 hover:bg-secondary/30 rounded-lg px-3 -mx-3 cursor-pointer transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">{news.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-primary">{news.source}</span>
                        <span className="text-xs text-muted-foreground">
                          {news.time} {language === 'ar' ? 'منذ' : language === 'fr' ? 'il y a' : 'ago'}
                        </span>
                      </div>
                    </div>
                    <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Related Stocks */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">
            {language === 'ar' ? 'أسهم مشابهة' : language === 'fr' ? 'Actions similaires' : 'Similar Stocks'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stocks
              .filter(s => s.sector === stock.sector && s.ticker !== stock.ticker)
              .slice(0, 4)
              .map((relatedStock) => (
                <Link key={relatedStock.ticker} href={`/dashboard/stocks/${relatedStock.ticker}`}>
                  <div className="p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">{relatedStock.ticker}</span>
                      <Badge variant={relatedStock.changePercent >= 0 ? "default" : "destructive"} className="text-xs">
                        {relatedStock.changePercent >= 0 ? '+' : ''}{relatedStock.changePercent.toFixed(1)}%
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{relatedStock.name}</p>
                    <p className="text-sm font-medium financial-number mt-1">{relatedStock.price.toFixed(2)} MAD</p>
                  </div>
                </Link>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
