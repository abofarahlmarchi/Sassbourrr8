"use client";

import { useState } from 'react';
import { useLanguage, formatNumber, formatCurrency } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { stocks } from '@/lib/data';

export default function ComparisonPage() {
  const { t, language } = useLanguage();
  const [selectedStocks, setSelectedStocks] = useState<string[]>(['IAM', 'ATW', 'BCP']);

  const addStock = (ticker: string) => {
    if (!selectedStocks.includes(ticker) && selectedStocks.length < 5) {
      setSelectedStocks([...selectedStocks, ticker]);
    }
  };

  const removeStock = (ticker: string) => {
    setSelectedStocks(selectedStocks.filter(t => t !== ticker));
  };

  const comparedStocks = stocks.filter(s => selectedStocks.includes(s.ticker));

  const comparisonMetrics = [
    { key: 'price', label: t.stocks.price, format: (v: number) => `${v.toFixed(2)} MAD` },
    { key: 'changePercent', label: t.stocks.change, format: (v: number) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`, isChange: true },
    { key: 'volume', label: t.stocks.volume, format: (v: number) => formatNumber(v, language) },
    { key: 'marketCap', label: t.stocks.marketCap, format: (v: number) => `${(v / 1000000000).toFixed(1)}B MAD` },
    { key: 'high52Week', label: t.stocks.high52, format: (v: number) => `${v.toFixed(2)} MAD` },
    { key: 'low52Week', label: t.stocks.low52, format: (v: number) => `${v.toFixed(2)} MAD` },
    { key: 'sector', label: t.stocks.sector, format: (v: string) => v },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {language === 'ar' ? 'مقارنة الأسهم' : language === 'fr' ? 'Comparaison des actions' : 'Stock Comparison'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'قارن بين عدة أسهم جنباً إلى جنب' : language === 'fr' ? 'Comparez plusieurs actions côte à côte' : 'Compare multiple stocks side by side'}
          </p>
        </div>
        <Badge variant="outline">
          {selectedStocks.length}/5 {language === 'ar' ? 'أسهم محددة' : language === 'fr' ? 'actions sélectionnées' : 'stocks selected'}
        </Badge>
      </div>

      {/* Stock Selector */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">
            {language === 'ar' ? 'اختر الأسهم للمقارنة' : language === 'fr' ? 'Sélectionnez les actions à comparer' : 'Select stocks to compare'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3 mb-4">
            {selectedStocks.map((ticker) => {
              const stock = stocks.find(s => s.ticker === ticker);
              return (
                <Badge
                  key={ticker}
                  variant="secondary"
                  className="text-sm py-2 px-3 flex items-center gap-2"
                >
                  <span>{ticker}</span>
                  <span className="text-xs text-muted-foreground">({stock?.price.toFixed(2)} MAD)</span>
                  <button
                    onClick={() => removeStock(ticker)}
                    className="ml-1 hover:text-destructive transition-colors"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </Badge>
              );
            })}
          </div>

          {selectedStocks.length < 5 && (
            <Select onValueChange={addStock}>
              <SelectTrigger className="w-full md:w-[300px] bg-secondary/50 border-transparent">
                <SelectValue placeholder={language === 'ar' ? 'أضف سهم للمقارنة...' : language === 'fr' ? 'Ajouter une action à comparer...' : 'Add a stock to compare...'} />
              </SelectTrigger>
              <SelectContent>
                {stocks
                  .filter(s => !selectedStocks.includes(s.ticker))
                  .map((stock) => (
                    <SelectItem key={stock.ticker} value={stock.ticker}>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-medium">{stock.ticker}</span>
                        <span className="text-sm text-muted-foreground">{stock.name}</span>
                      </div>
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          )}
        </CardContent>
      </Card>

      {/* Comparison Table */}
      {comparedStocks.length > 0 && (
        <Card className="glass-card">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/30 hover:bg-transparent">
                    <TableHead className="w-[150px]">
                      {language === 'ar' ? 'المقياس' : language === 'fr' ? 'Métrique' : 'Metric'}
                    </TableHead>
                    {comparedStocks.map((stock) => (
                      <TableHead key={stock.ticker} className="text-center min-w-[140px]">
                        <div>
                          <p className="font-bold">{stock.ticker}</p>
                          <p className="text-xs text-muted-foreground font-normal truncate">{stock.name}</p>
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparisonMetrics.map((metric) => (
                    <TableRow key={metric.key} className="border-border/30">
                      <TableCell className="font-medium text-muted-foreground">
                        {metric.label}
                      </TableCell>
                      {comparedStocks.map((stock) => {
                        const value = stock[metric.key as keyof typeof stock];
                        const isHighest = metric.key !== 'sector' && comparedStocks.every(s =>
                          (s[metric.key as keyof typeof s] as number) <= (value as number)
                        );
                        return (
                          <TableCell
                            key={stock.ticker}
                            className={`text-center financial-number ${
                              metric.isChange
                                ? (value as number) >= 0 ? 'positive' : 'negative'
                                : ''
                            } ${isHighest && metric.key !== 'sector' && metric.key !== 'low52Week' ? 'font-bold text-primary' : ''}`}
                          >
                            {metric.format(value as never)}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Comparison */}
      {comparedStocks.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Price Performance */}
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                {language === 'ar' ? 'أداء السعر' : language === 'fr' ? 'Performance du prix' : 'Price Performance'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {comparedStocks.map((stock) => {
                  const range52 = stock.high52Week - stock.low52Week;
                  const currentPosition = ((stock.price - stock.low52Week) / range52) * 100;
                  return (
                    <div key={stock.ticker}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{stock.ticker}</span>
                        <span className={`text-sm ${stock.changePercent >= 0 ? 'positive' : 'negative'}`}>
                          {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </span>
                      </div>
                      <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="absolute h-full bg-gradient-to-r from-red-500 via-yellow-500 to-emerald-500 rounded-full"
                          style={{ width: '100%' }}
                        />
                        <div
                          className="absolute w-3 h-3 bg-primary rounded-full border-2 border-background -top-0.5"
                          style={{ left: `calc(${currentPosition}% - 6px)` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>{stock.low52Week} MAD</span>
                        <span>{stock.high52Week} MAD</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Market Cap Comparison */}
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">
                {language === 'ar' ? 'القيمة السوقية' : language === 'fr' ? 'Capitalisation boursière' : 'Market Capitalization'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {comparedStocks
                  .sort((a, b) => b.marketCap - a.marketCap)
                  .map((stock) => {
                    const maxMarketCap = Math.max(...comparedStocks.map(s => s.marketCap));
                    const percentage = (stock.marketCap / maxMarketCap) * 100;
                    return (
                      <div key={stock.ticker}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium">{stock.ticker}</span>
                          <span className="text-sm">{(stock.marketCap / 1000000000).toFixed(1)}B MAD</span>
                        </div>
                        <div className="h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Empty State */}
      {comparedStocks.length === 0 && (
        <Card className="glass-card">
          <CardContent className="py-12 text-center">
            <svg className="w-12 h-12 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <p className="text-muted-foreground">
              {language === 'ar' ? 'اختر الأسهم للبدء في المقارنة' : language === 'fr' ? 'Sélectionnez des actions pour commencer la comparaison' : 'Select stocks to start comparing'}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
