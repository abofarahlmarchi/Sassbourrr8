"use client";

import { useState } from 'react';
import { useLanguage, formatNumber, formatCurrency } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { stocks } from '@/lib/data';
import { toast } from 'sonner';

// Mock portfolio data
const portfolioHoldings = [
  { ticker: 'IAM', shares: 150, avgCost: 112.50, currentPrice: 118.50 },
  { ticker: 'ATW', shares: 50, avgCost: 475.00, currentPrice: 485.00 },
  { ticker: 'BCP', shares: 100, avgCost: 255.00, currentPrice: 265.00 },
  { ticker: 'LBV', shares: 5, avgCost: 4100.00, currentPrice: 4250.00 },
  { ticker: 'HPS', shares: 2, avgCost: 6500.00, currentPrice: 6850.00 },
];

const transactions = [
  { id: '1', date: '2025-12-28', type: 'buy', ticker: 'IAM', shares: 50, price: 115.00, total: 5750.00 },
  { id: '2', date: '2025-12-25', type: 'sell', ticker: 'CSR', shares: 100, price: 198.00, total: 19800.00 },
  { id: '3', date: '2025-12-20', type: 'buy', ticker: 'HPS', shares: 2, price: 6500.00, total: 13000.00 },
  { id: '4', date: '2025-12-15', type: 'buy', ticker: 'ATW', shares: 25, price: 480.00, total: 12000.00 },
  { id: '5', date: '2025-12-10', type: 'buy', ticker: 'BCP', shares: 50, price: 260.00, total: 13000.00 },
  { id: '6', date: '2025-12-05', type: 'sell', ticker: 'MNG', shares: 10, price: 2400.00, total: 24000.00 },
];

export default function PortfolioPage() {
  const { language } = useLanguage();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Calculate portfolio metrics
  const holdings = portfolioHoldings.map(h => {
    const stock = stocks.find(s => s.ticker === h.ticker);
    const currentValue = h.shares * h.currentPrice;
    const costBasis = h.shares * h.avgCost;
    const gain = currentValue - costBasis;
    const gainPercent = ((currentValue - costBasis) / costBasis) * 100;
    return { ...h, stock, currentValue, costBasis, gain, gainPercent };
  });

  const totalValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const totalCost = holdings.reduce((sum, h) => sum + h.costBasis, 0);
  const totalGain = totalValue - totalCost;
  const totalGainPercent = ((totalValue - totalCost) / totalCost) * 100;

  // Calculate sector allocation
  const sectorAllocation = holdings.reduce((acc, h) => {
    const sector = h.stock?.sector || 'Other';
    acc[sector] = (acc[sector] || 0) + h.currentValue;
    return acc;
  }, {} as Record<string, number>);

  const sectorColors: Record<string, string> = {
    'Telecommunications': 'bg-blue-500',
    'Banking': 'bg-emerald-500',
    'Retail': 'bg-amber-500',
    'Technology': 'bg-purple-500',
    'Energy': 'bg-red-500',
    'Mining': 'bg-orange-500',
    'Other': 'bg-gray-500',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {language === 'ar' ? 'المحفظة' : language === 'fr' ? 'Portefeuille' : 'Portfolio'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'تتبع استثماراتك وأداء محفظتك' : language === 'fr' ? 'Suivez vos investissements et performances' : 'Track your investments and portfolio performance'}
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="btn-gradient">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {language === 'ar' ? 'إضافة صفقة' : language === 'fr' ? 'Ajouter une transaction' : 'Add Transaction'}
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-border/50">
            <DialogHeader>
              <DialogTitle>
                {language === 'ar' ? 'إضافة صفقة جديدة' : language === 'fr' ? 'Nouvelle transaction' : 'New Transaction'}
              </DialogTitle>
              <DialogDescription>
                {language === 'ar' ? 'أضف صفقة شراء أو بيع لمحفظتك' : language === 'fr' ? 'Ajoutez une transaction d\'achat ou de vente' : 'Add a buy or sell transaction to your portfolio'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'نوع الصفقة' : language === 'fr' ? 'Type' : 'Type'}</Label>
                  <Select defaultValue="buy">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="buy">{language === 'ar' ? 'شراء' : language === 'fr' ? 'Achat' : 'Buy'}</SelectItem>
                      <SelectItem value="sell">{language === 'ar' ? 'بيع' : language === 'fr' ? 'Vente' : 'Sell'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'السهم' : language === 'fr' ? 'Action' : 'Stock'}</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'ar' ? 'اختر سهم' : language === 'fr' ? 'Sélectionner' : 'Select stock'} />
                    </SelectTrigger>
                    <SelectContent>
                      {stocks.map(stock => (
                        <SelectItem key={stock.ticker} value={stock.ticker}>{stock.ticker} - {stock.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'عدد الأسهم' : language === 'fr' ? 'Nombre d\'actions' : 'Shares'}</Label>
                  <Input type="number" placeholder="100" />
                </div>
                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'سعر الشراء' : language === 'fr' ? 'Prix' : 'Price'}</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>{language === 'ar' ? 'التاريخ' : language === 'fr' ? 'Date' : 'Date'}</Label>
                <Input type="date" />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                {language === 'ar' ? 'إلغاء' : language === 'fr' ? 'Annuler' : 'Cancel'}
              </Button>
              <Button className="btn-gradient" onClick={() => {
                setIsAddDialogOpen(false);
                toast.success(
                  language === 'ar' ? 'تمت إضافة الصفقة' :
                  language === 'fr' ? 'Transaction ajoutée' :
                  'Transaction added',
                  {
                    description: language === 'ar' ? 'تم تسجيل الصفقة بنجاح في محفظتك' :
                                 language === 'fr' ? 'La transaction a été enregistrée avec succès' :
                                 'Transaction has been recorded in your portfolio'
                  }
                );
              }}>
                {language === 'ar' ? 'إضافة' : language === 'fr' ? 'Ajouter' : 'Add'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'إجمالي القيمة' : language === 'fr' ? 'Valeur totale' : 'Total Value'}
                </p>
                <p className="text-2xl font-bold financial-number mt-1">
                  {formatNumber(totalValue, language)} <span className="text-sm text-muted-foreground">MAD</span>
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'إجمالي الربح/الخسارة' : language === 'fr' ? 'Gain/Perte total' : 'Total Gain/Loss'}
                </p>
                <p className={`text-2xl font-bold financial-number mt-1 ${totalGain >= 0 ? 'positive' : 'negative'}`}>
                  {totalGain >= 0 ? '+' : ''}{formatNumber(totalGain, language)} <span className="text-sm">MAD</span>
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${totalGain >= 0 ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
                {totalGain >= 0 ? (
                  <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'نسبة العائد' : language === 'fr' ? 'Rendement' : 'Return'}
                </p>
                <p className={`text-2xl font-bold financial-number mt-1 ${totalGainPercent >= 0 ? 'positive' : 'negative'}`}>
                  {totalGainPercent >= 0 ? '+' : ''}{totalGainPercent.toFixed(2)}%
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${totalGainPercent >= 0 ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
                <svg className={`w-6 h-6 ${totalGainPercent >= 0 ? 'text-emerald-400' : 'text-red-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'عدد الأسهم' : language === 'fr' ? 'Positions' : 'Holdings'}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {holdings.length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="holdings" className="w-full">
        <TabsList className="bg-secondary/50 p-1 mb-4">
          <TabsTrigger value="holdings">
            {language === 'ar' ? 'الممتلكات' : language === 'fr' ? 'Positions' : 'Holdings'}
          </TabsTrigger>
          <TabsTrigger value="transactions">
            {language === 'ar' ? 'الصفقات' : language === 'fr' ? 'Transactions' : 'Transactions'}
          </TabsTrigger>
          <TabsTrigger value="allocation">
            {language === 'ar' ? 'التوزيع' : language === 'fr' ? 'Allocation' : 'Allocation'}
          </TabsTrigger>
          <TabsTrigger value="performance">
            {language === 'ar' ? 'الأداء' : language === 'fr' ? 'Performance' : 'Performance'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="holdings" className="space-y-4">
          <Card className="glass-card">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left p-4 font-medium text-muted-foreground">{language === 'ar' ? 'السهم' : language === 'fr' ? 'Action' : 'Stock'}</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">{language === 'ar' ? 'الكمية' : language === 'fr' ? 'Qté' : 'Shares'}</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">{language === 'ar' ? 'متوسط التكلفة' : language === 'fr' ? 'Coût moyen' : 'Avg Cost'}</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">{language === 'ar' ? 'السعر الحالي' : language === 'fr' ? 'Prix actuel' : 'Current'}</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">{language === 'ar' ? 'القيمة' : language === 'fr' ? 'Valeur' : 'Value'}</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">{language === 'ar' ? 'الربح/الخسارة' : language === 'fr' ? 'G/P' : 'Gain/Loss'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holdings.map((holding) => (
                      <tr key={holding.ticker} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                              <span className="text-sm font-bold text-primary">{holding.ticker.substring(0, 2)}</span>
                            </div>
                            <div>
                              <p className="font-medium">{holding.ticker}</p>
                              <p className="text-sm text-muted-foreground">{holding.stock?.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-right font-medium financial-number">{holding.shares}</td>
                        <td className="p-4 text-right font-medium financial-number">{holding.avgCost.toFixed(2)} MAD</td>
                        <td className="p-4 text-right font-medium financial-number">{holding.currentPrice.toFixed(2)} MAD</td>
                        <td className="p-4 text-right font-medium financial-number">{formatNumber(holding.currentValue, language)} MAD</td>
                        <td className="p-4 text-right">
                          <div className={`${holding.gain >= 0 ? 'positive' : 'negative'}`}>
                            <p className="font-medium financial-number">{holding.gain >= 0 ? '+' : ''}{formatNumber(holding.gain, language)} MAD</p>
                            <p className="text-sm financial-number">{holding.gainPercent >= 0 ? '+' : ''}{holding.gainPercent.toFixed(2)}%</p>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          <Card className="glass-card">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left p-4 font-medium text-muted-foreground">{language === 'ar' ? 'التاريخ' : 'Date'}</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">{language === 'ar' ? 'النوع' : 'Type'}</th>
                      <th className="text-left p-4 font-medium text-muted-foreground">{language === 'ar' ? 'السهم' : language === 'fr' ? 'Action' : 'Stock'}</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">{language === 'ar' ? 'الكمية' : language === 'fr' ? 'Qté' : 'Shares'}</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">{language === 'ar' ? 'السعر' : language === 'fr' ? 'Prix' : 'Price'}</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">{language === 'ar' ? 'الإجمالي' : 'Total'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="border-b border-border/30 hover:bg-secondary/30 transition-colors">
                        <td className="p-4 text-muted-foreground">{tx.date}</td>
                        <td className="p-4">
                          <Badge className={tx.type === 'buy' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-400/30' : 'bg-red-500/20 text-red-400 border-red-400/30'}>
                            {tx.type === 'buy' ? (language === 'ar' ? 'شراء' : language === 'fr' ? 'Achat' : 'Buy') : (language === 'ar' ? 'بيع' : language === 'fr' ? 'Vente' : 'Sell')}
                          </Badge>
                        </td>
                        <td className="p-4 font-medium">{tx.ticker}</td>
                        <td className="p-4 text-right font-medium financial-number">{tx.shares}</td>
                        <td className="p-4 text-right font-medium financial-number">{tx.price.toFixed(2)} MAD</td>
                        <td className="p-4 text-right font-medium financial-number">{formatNumber(tx.total, language)} MAD</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="allocation" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg">
                  {language === 'ar' ? 'توزيع القطاعات' : language === 'fr' ? 'Répartition par secteur' : 'Sector Allocation'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(sectorAllocation).map(([sector, value]) => {
                  const percentage = (value / totalValue) * 100;
                  return (
                    <div key={sector} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{sector}</span>
                        <span className="font-medium">{percentage.toFixed(1)}%</span>
                      </div>
                      <Progress value={percentage} className={`h-2 ${sectorColors[sector] || 'bg-gray-500'}`} />
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="text-lg">
                  {language === 'ar' ? 'أكبر الممتلكات' : language === 'fr' ? 'Top positions' : 'Top Holdings'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {holdings
                  .sort((a, b) => b.currentValue - a.currentValue)
                  .slice(0, 5)
                  .map((holding) => {
                    const percentage = (holding.currentValue / totalValue) * 100;
                    return (
                      <div key={holding.ticker} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">{holding.ticker.substring(0, 2)}</span>
                          </div>
                          <div>
                            <p className="font-medium">{holding.ticker}</p>
                            <p className="text-xs text-muted-foreground">{holding.stock?.sector}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium financial-number">{formatNumber(holding.currentValue, language)} MAD</p>
                          <p className="text-xs text-muted-foreground">{percentage.toFixed(1)}%</p>
                        </div>
                      </div>
                    );
                  })}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'أداء المحفظة' : language === 'fr' ? 'Performance du portefeuille' : 'Portfolio Performance'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-secondary/30 rounded-lg flex items-center justify-center relative overflow-hidden">
                {/* Simple visual chart representation */}
                <div className="absolute inset-0 flex items-end px-4 pb-4">
                  {Array.from({ length: 30 }, (_, i) => {
                    const baseHeight = 40 + Math.sin(i * 0.3) * 20 + i * 1.5;
                    return (
                      <div
                        key={i}
                        className="flex-1 mx-0.5"
                        style={{ height: '100%' }}
                      >
                        <div
                          className="w-full rounded-t bg-primary/40"
                          style={{ height: `${Math.min(baseHeight, 100)}%`, marginTop: 'auto' }}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <p className="text-muted-foreground z-10">
                  {language === 'ar' ? 'الرسم البياني للأداء' : language === 'fr' ? 'Graphique de performance' : 'Performance Chart'}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="text-center p-4 rounded-lg bg-secondary/30">
                  <p className="text-sm text-muted-foreground mb-1">1D</p>
                  <p className="text-lg font-bold positive financial-number">+0.85%</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-secondary/30">
                  <p className="text-sm text-muted-foreground mb-1">1W</p>
                  <p className="text-lg font-bold positive financial-number">+2.34%</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-secondary/30">
                  <p className="text-sm text-muted-foreground mb-1">1M</p>
                  <p className="text-lg font-bold positive financial-number">+5.67%</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-secondary/30">
                  <p className="text-sm text-muted-foreground mb-1">YTD</p>
                  <p className="text-lg font-bold positive financial-number">+{totalGainPercent.toFixed(2)}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
