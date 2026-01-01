"use client";

import { useLanguage, formatCurrency, formatNumber } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { marketIndices, stocks, generateChartData } from '@/lib/data';
import Link from 'next/link';

export default function DashboardPage() {
  const { t, language } = useLanguage();

  const topGainers = [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
  const topLosers = [...stocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 5);
  const mostActive = [...stocks].sort((a, b) => b.volume - a.volume).slice(0, 5);

  const quickActions = [
    {
      label: language === 'ar' ? 'إضافة للمتابعة' : language === 'fr' ? 'Ajouter au suivi' : 'Add to Watchlist',
      href: '/dashboard/watchlist',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      )
    },
    {
      label: language === 'ar' ? 'مقارنة الأسهم' : language === 'fr' ? 'Comparer les actions' : 'Compare Stocks',
      href: '/dashboard/comparison',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      label: language === 'ar' ? 'تحليل OPCVM' : language === 'fr' ? 'Analyser OPCVM' : 'Analyze OPCVM',
      href: '/dashboard/opcvm',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      label: language === 'ar' ? 'المؤشرات' : language === 'fr' ? 'Indicateurs' : 'Indicators',
      href: '/dashboard/indicators',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{t.dashboard.welcome}, John!</h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'إليك نظرة عامة على السوق اليوم' : language === 'fr' ? 'Voici un aperçu du marché aujourd\'hui' : 'Here\'s an overview of the market today'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
          <span className="text-sm text-muted-foreground">{t.dashboard.marketOpen}</span>
        </div>
      </div>

      {/* Market Indices */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {marketIndices.map((index) => (
          <Card key={index.name} className="glass-card hover:border-primary/30 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">{index.name}</span>
                <Badge variant={index.changePercent >= 0 ? "default" : "destructive"} className="text-xs">
                  {index.changePercent >= 0 ? '+' : ''}{index.changePercent.toFixed(2)}%
                </Badge>
              </div>
              <p className="text-2xl font-bold financial-number">{formatNumber(index.value, language)}</p>
              <p className={`text-sm mt-1 ${index.change >= 0 ? 'positive' : 'negative'}`}>
                {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">{t.dashboard.quickActions}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <Link key={action.href} href={action.href}>
                <Button variant="outline" className="w-full h-auto py-4 flex flex-col gap-2 hover:bg-primary/5 hover:border-primary/30">
                  {action.icon}
                  <span className="text-xs">{action.label}</span>
                </Button>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Movers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Gainers */}
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              {t.dashboard.topGainers}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topGainers.map((stock) => (
              <Link key={stock.ticker} href={`/dashboard/stocks/${stock.ticker}`}>
                <div className="flex items-center justify-between py-2 border-b border-border/30 last:border-0 hover:bg-secondary/30 rounded px-2 -mx-2 transition-colors cursor-pointer">
                  <div>
                    <p className="font-medium">{stock.ticker}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[120px]">{stock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium financial-number">{stock.price.toFixed(2)}</p>
                    <p className="text-xs positive financial-number">+{stock.changePercent.toFixed(2)}%</p>
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Top Losers */}
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
              </svg>
              {t.dashboard.topLosers}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topLosers.map((stock) => (
              <Link key={stock.ticker} href={`/dashboard/stocks/${stock.ticker}`}>
                <div className="flex items-center justify-between py-2 border-b border-border/30 last:border-0 hover:bg-secondary/30 rounded px-2 -mx-2 transition-colors cursor-pointer">
                  <div>
                    <p className="font-medium">{stock.ticker}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[120px]">{stock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium financial-number">{stock.price.toFixed(2)}</p>
                    <p className="text-xs negative financial-number">{stock.changePercent.toFixed(2)}%</p>
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Most Active */}
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              {t.dashboard.mostActive}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mostActive.map((stock) => (
              <Link key={stock.ticker} href={`/dashboard/stocks/${stock.ticker}`}>
                <div className="flex items-center justify-between py-2 border-b border-border/30 last:border-0 hover:bg-secondary/30 rounded px-2 -mx-2 transition-colors cursor-pointer">
                  <div>
                    <p className="font-medium">{stock.ticker}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[120px]">{stock.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium financial-number">{formatNumber(stock.volume, language)}</p>
                    <p className={`text-xs ${stock.changePercent >= 0 ? 'positive' : 'negative'} financial-number`}>
                      {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">{t.dashboard.recentActivity}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { type: 'alert', message: language === 'ar' ? 'تم تفعيل تنبيه IAM: السعر وصل 118.50 MAD' : language === 'fr' ? 'Alerte IAM déclenchée: Prix atteint 118.50 MAD' : 'IAM alert triggered: Price reached 118.50 MAD', time: '5m' },
              { type: 'watchlist', message: language === 'ar' ? 'تمت إضافة HPS إلى قائمة المتابعة' : language === 'fr' ? 'HPS ajouté à la liste de suivi' : 'HPS added to watchlist', time: '1h' },
              { type: 'market', message: language === 'ar' ? 'فتح السوق - MASI: 14,892.35' : language === 'fr' ? 'Ouverture du marché - MASI: 14,892.35' : 'Market opened - MASI: 14,892.35', time: '3h' },
              { type: 'analysis', message: language === 'ar' ? 'تحليل جديد متاح لـ ATW' : language === 'fr' ? 'Nouvelle analyse disponible pour ATW' : 'New analysis available for ATW', time: '5h' },
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 py-2 border-b border-border/30 last:border-0">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {activity.type === 'alert' && (
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                  )}
                  {activity.type === 'watchlist' && (
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  )}
                  {activity.type === 'market' && (
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  )}
                  {activity.type === 'analysis' && (
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">{activity.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{activity.time} {language === 'ar' ? 'منذ' : language === 'fr' ? 'il y a' : 'ago'}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
