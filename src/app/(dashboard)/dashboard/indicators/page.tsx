"use client";

import { useLanguage, formatNumber } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { marketIndices, stocks, sectors } from '@/lib/data';

export default function IndicatorsPage() {
  const { t, language } = useLanguage();

  const sectorPerformance = sectors.map((sector) => {
    const sectorStocks = stocks.filter(s => s.sector === sector.name);
    const avgChange = sectorStocks.length > 0
      ? sectorStocks.reduce((acc, s) => acc + s.changePercent, 0) / sectorStocks.length
      : 0;
    const totalVolume = sectorStocks.reduce((acc, s) => acc + s.volume, 0);
    const totalMarketCap = sectorStocks.reduce((acc, s) => acc + s.marketCap, 0);
    return {
      ...sector,
      stockCount: sectorStocks.length,
      avgChange,
      totalVolume,
      totalMarketCap,
    };
  }).filter(s => s.stockCount > 0).sort((a, b) => b.avgChange - a.avgChange);

  const marketStats = {
    totalMarketCap: stocks.reduce((acc, s) => acc + s.marketCap, 0),
    totalVolume: stocks.reduce((acc, s) => acc + s.volume, 0),
    advancers: stocks.filter(s => s.changePercent > 0).length,
    decliners: stocks.filter(s => s.changePercent < 0).length,
    unchanged: stocks.filter(s => s.changePercent === 0).length,
  };

  const technicalIndicators = [
    {
      name: language === 'ar' ? 'مؤشر القوة النسبية (RSI)' : language === 'fr' ? 'RSI (Relative Strength Index)' : 'RSI (Relative Strength Index)',
      value: 58.5,
      signal: 'neutral',
      description: language === 'ar' ? 'منطقة محايدة' : language === 'fr' ? 'Zone neutre' : 'Neutral zone'
    },
    {
      name: language === 'ar' ? 'المتوسط المتحرك (50)' : language === 'fr' ? 'Moyenne Mobile (50)' : 'Moving Average (50)',
      value: 14750.25,
      signal: 'bullish',
      description: language === 'ar' ? 'السعر فوق المتوسط' : language === 'fr' ? 'Prix au-dessus de la moyenne' : 'Price above average'
    },
    {
      name: language === 'ar' ? 'المتوسط المتحرك (200)' : language === 'fr' ? 'Moyenne Mobile (200)' : 'Moving Average (200)',
      value: 14200.80,
      signal: 'bullish',
      description: language === 'ar' ? 'اتجاه صاعد طويل المدى' : language === 'fr' ? 'Tendance haussière long terme' : 'Long-term bullish trend'
    },
    {
      name: 'MACD',
      value: 45.32,
      signal: 'bullish',
      description: language === 'ar' ? 'تقاطع إيجابي' : language === 'fr' ? 'Croisement positif' : 'Positive crossover'
    },
    {
      name: language === 'ar' ? 'البولينجر باند' : language === 'fr' ? 'Bandes de Bollinger' : 'Bollinger Bands',
      value: 0,
      signal: 'neutral',
      description: language === 'ar' ? 'ضمن النطاق' : language === 'fr' ? 'Dans la plage' : 'Within range'
    },
  ];

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case 'bullish': return 'text-emerald-400';
      case 'bearish': return 'text-red-400';
      default: return 'text-yellow-400';
    }
  };

  const getSignalLabel = (signal: string) => {
    switch (signal) {
      case 'bullish': return language === 'ar' ? 'صاعد' : language === 'fr' ? 'Haussier' : 'Bullish';
      case 'bearish': return language === 'ar' ? 'هابط' : language === 'fr' ? 'Baissier' : 'Bearish';
      default: return language === 'ar' ? 'محايد' : language === 'fr' ? 'Neutre' : 'Neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{t.nav.indicators}</h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'نظرة شاملة على مؤشرات السوق والأداء' : language === 'fr' ? 'Vue d\'ensemble des indicateurs et performances du marché' : 'Comprehensive view of market indicators and performance'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
          <span className="text-sm text-muted-foreground">{t.dashboard.marketOpen}</span>
        </div>
      </div>

      {/* Main Indices */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {marketIndices.map((index) => (
          <Card key={index.name} className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">{index.name}</span>
                <Badge variant={index.changePercent >= 0 ? "default" : "destructive"} className="text-xs">
                  {index.changePercent >= 0 ? '+' : ''}{index.changePercent.toFixed(2)}%
                </Badge>
              </div>
              <p className="text-2xl font-bold financial-number">{formatNumber(index.value, language)}</p>
              <div className="flex items-center gap-2 mt-2">
                {index.change >= 0 ? (
                  <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                )}
                <span className={`text-sm ${index.change >= 0 ? 'positive' : 'negative'}`}>
                  {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Market Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">
              {language === 'ar' ? 'ملخص السوق' : language === 'fr' ? 'Résumé du marché' : 'Market Summary'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">{t.market.marketCap}</span>
                <span className="font-medium financial-number">
                  {(marketStats.totalMarketCap / 1000000000).toFixed(0)}B MAD
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">{t.market.volume}</span>
                <span className="font-medium financial-number">
                  {formatNumber(marketStats.totalVolume, language)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">{t.market.trades}</span>
                <span className="font-medium financial-number">
                  {formatNumber(Math.floor(Math.random() * 5000) + 8000, language)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">
              {language === 'ar' ? 'الرابحون vs الخاسرون' : language === 'fr' ? 'Hausse vs Baisse' : 'Advancers vs Decliners'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-emerald-400">
                    {language === 'ar' ? 'الرابحون' : language === 'fr' ? 'Hausse' : 'Advancers'}: {marketStats.advancers}
                  </span>
                  <span className="text-sm text-red-400">
                    {language === 'ar' ? 'الخاسرون' : language === 'fr' ? 'Baisse' : 'Decliners'}: {marketStats.decliners}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-secondary flex overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full"
                    style={{ width: `${(marketStats.advancers / stocks.length) * 100}%` }}
                  />
                  <div
                    className="bg-red-500 h-full"
                    style={{ width: `${(marketStats.decliners / stocks.length) * 100}%` }}
                  />
                </div>
              </div>
              <div className="text-center text-sm text-muted-foreground">
                {language === 'ar' ? 'بدون تغيير' : language === 'fr' ? 'Inchangé' : 'Unchanged'}: {marketStats.unchanged}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">
              {language === 'ar' ? 'اتجاه السوق' : language === 'fr' ? 'Tendance du marché' : 'Market Trend'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center h-full">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 ${marketStats.advancers > marketStats.decliners ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                {marketStats.advancers > marketStats.decliners ? (
                  <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ) : (
                  <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                )}
              </div>
              <p className={`font-bold text-lg ${marketStats.advancers > marketStats.decliners ? 'text-emerald-400' : 'text-red-400'}`}>
                {marketStats.advancers > marketStats.decliners
                  ? (language === 'ar' ? 'صاعد' : language === 'fr' ? 'Haussier' : 'Bullish')
                  : (language === 'ar' ? 'هابط' : language === 'fr' ? 'Baissier' : 'Bearish')}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sector Performance */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">
            {language === 'ar' ? 'أداء القطاعات' : language === 'fr' ? 'Performance des secteurs' : 'Sector Performance'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sectorPerformance.map((sector) => (
              <div key={sector.id} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{sector.name}</span>
                    <span className={`font-medium ${sector.avgChange >= 0 ? 'positive' : 'negative'}`}>
                      {sector.avgChange >= 0 ? '+' : ''}{sector.avgChange.toFixed(2)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className={`h-full rounded-full ${sector.avgChange >= 0 ? 'bg-emerald-500' : 'bg-red-500'}`}
                      style={{ width: `${Math.min(Math.abs(sector.avgChange) * 20, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                    <span>{sector.stockCount} {language === 'ar' ? 'سهم' : 'stocks'}</span>
                    <span>{formatNumber(sector.totalVolume, language)} {language === 'ar' ? 'حجم' : 'vol'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Technical Indicators */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">
            {language === 'ar' ? 'المؤشرات الفنية (MASI)' : language === 'fr' ? 'Indicateurs techniques (MASI)' : 'Technical Indicators (MASI)'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {technicalIndicators.map((indicator) => (
              <div key={indicator.name} className="p-4 rounded-lg bg-secondary/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">{indicator.name}</span>
                  <Badge className={`${getSignalColor(indicator.signal).replace('text-', 'bg-').replace('-400', '-500/20')} ${getSignalColor(indicator.signal)} border-0`}>
                    {getSignalLabel(indicator.signal)}
                  </Badge>
                </div>
                {indicator.value > 0 && (
                  <p className="text-xl font-bold financial-number mb-1">{indicator.value.toFixed(2)}</p>
                )}
                <p className="text-xs text-muted-foreground">{indicator.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
