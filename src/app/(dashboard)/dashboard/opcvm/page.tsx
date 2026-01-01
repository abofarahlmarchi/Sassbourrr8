"use client";

import { useState } from 'react';
import { useLanguage, formatNumber } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { opcvmFunds } from '@/lib/data';

export default function OPCVMPage() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [riskFilter, setRiskFilter] = useState<string>('all');

  const categories = [
    { id: 'actions', name: t.opcvm.categories.actions, color: 'bg-emerald-500' },
    { id: 'obligations', name: t.opcvm.categories.obligations, color: 'bg-blue-500' },
    { id: 'monetaire', name: t.opcvm.categories.monetaire, color: 'bg-yellow-500' },
    { id: 'diversifie', name: t.opcvm.categories.diversifie, color: 'bg-purple-500' },
  ];

  const filteredFunds = opcvmFunds.filter((fund) => {
    const matchesSearch = fund.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fund.manager.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || fund.category === categoryFilter;
    const matchesRisk = riskFilter === 'all' || fund.riskLevel.toString() === riskFilter;
    return matchesSearch && matchesCategory && matchesRisk;
  });

  const getRiskColor = (level: number) => {
    if (level <= 2) return 'text-emerald-400';
    if (level <= 3) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRiskLabel = (level: number) => {
    if (level <= 2) return language === 'ar' ? 'منخفض' : language === 'fr' ? 'Faible' : 'Low';
    if (level <= 3) return language === 'ar' ? 'متوسط' : language === 'fr' ? 'Moyen' : 'Medium';
    return language === 'ar' ? 'مرتفع' : language === 'fr' ? 'Élevé' : 'High';
  };

  const categoryStats = categories.map((cat) => {
    const funds = opcvmFunds.filter(f => f.category === cat.id);
    const avgPerformance = funds.length > 0
      ? funds.reduce((acc, f) => acc + f.performance1Y, 0) / funds.length
      : 0;
    return { ...cat, count: funds.length, avgPerformance };
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{t.opcvm.title}</h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'تحليل وتتبع صناديق الاستثمار المغربية' : language === 'fr' ? 'Analyse et suivi des fonds d\'investissement marocains' : 'Analysis and tracking of Moroccan investment funds'}
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          {opcvmFunds.length} {language === 'ar' ? 'صندوق' : language === 'fr' ? 'fonds' : 'funds'}
        </Badge>
      </div>

      {/* Category Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categoryStats.map((cat) => (
          <Card
            key={cat.id}
            className={`glass-card cursor-pointer transition-all hover:border-primary/30 ${categoryFilter === cat.id ? 'border-primary' : ''}`}
            onClick={() => setCategoryFilter(categoryFilter === cat.id ? 'all' : cat.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                <span className="font-medium">{cat.name}</span>
              </div>
              <p className="text-2xl font-bold">{cat.count}</p>
              <p className={`text-sm ${cat.avgPerformance >= 0 ? 'positive' : 'negative'}`}>
                {cat.avgPerformance >= 0 ? '+' : ''}{cat.avgPerformance.toFixed(1)}% {language === 'ar' ? 'متوسط' : 'avg'}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="glass-card">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <Input
                  type="search"
                  placeholder={t.common.search + '...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-secondary/50 border-transparent focus:border-primary"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[180px] bg-secondary/50 border-transparent">
                <SelectValue placeholder={t.opcvm.category} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === 'ar' ? 'جميع الفئات' : language === 'fr' ? 'Toutes les catégories' : 'All Categories'}</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-full md:w-[180px] bg-secondary/50 border-transparent">
                <SelectValue placeholder={t.opcvm.riskLevel} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === 'ar' ? 'جميع المستويات' : language === 'fr' ? 'Tous les niveaux' : 'All Levels'}</SelectItem>
                <SelectItem value="1">1 - {language === 'ar' ? 'أدنى' : 'Lowest'}</SelectItem>
                <SelectItem value="2">2 - {language === 'ar' ? 'منخفض' : 'Low'}</SelectItem>
                <SelectItem value="3">3 - {language === 'ar' ? 'متوسط' : 'Medium'}</SelectItem>
                <SelectItem value="4">4 - {language === 'ar' ? 'مرتفع' : 'High'}</SelectItem>
                <SelectItem value="5">5 - {language === 'ar' ? 'أعلى' : 'Highest'}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Funds Table */}
      <Card className="glass-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/30 hover:bg-transparent">
                  <TableHead>{language === 'ar' ? 'اسم الصندوق' : language === 'fr' ? 'Nom du fonds' : 'Fund Name'}</TableHead>
                  <TableHead>{t.opcvm.manager}</TableHead>
                  <TableHead className="text-center">{t.opcvm.category}</TableHead>
                  <TableHead className="text-right">{t.opcvm.nav}</TableHead>
                  <TableHead className="text-right">{t.opcvm.performance} (1Y)</TableHead>
                  <TableHead className="text-center">{t.opcvm.riskLevel}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFunds.map((fund) => {
                  const category = categories.find(c => c.id === fund.category);
                  return (
                    <TableRow key={fund.id} className="border-border/30 hover:bg-secondary/30 cursor-pointer">
                      <TableCell className="font-medium">{fund.name}</TableCell>
                      <TableCell className="text-muted-foreground">{fund.manager}</TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline" className="text-xs">
                          <div className={`w-2 h-2 rounded-full ${category?.color} mr-2`} />
                          {category?.name}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right financial-number font-medium">
                        {fund.nav.toFixed(2)} MAD
                      </TableCell>
                      <TableCell className={`text-right financial-number ${fund.performance1Y >= 0 ? 'positive' : 'negative'}`}>
                        {fund.performance1Y >= 0 ? '+' : ''}{fund.performance1Y.toFixed(1)}%
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((level) => (
                              <div
                                key={level}
                                className={`w-2 h-4 rounded-sm ${level <= fund.riskLevel ? getRiskColor(fund.riskLevel).replace('text-', 'bg-') : 'bg-secondary'}`}
                              />
                            ))}
                          </div>
                          <span className={`text-xs ${getRiskColor(fund.riskLevel)}`}>
                            {getRiskLabel(fund.riskLevel)}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              {language === 'ar' ? 'أفضل الصناديق أداءً' : language === 'fr' ? 'Meilleurs fonds' : 'Top Performing Funds'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[...opcvmFunds]
              .sort((a, b) => b.performance1Y - a.performance1Y)
              .slice(0, 5)
              .map((fund) => (
                <div key={fund.id} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                  <div>
                    <p className="font-medium">{fund.name}</p>
                    <p className="text-xs text-muted-foreground">{fund.manager}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium positive financial-number">+{fund.performance1Y.toFixed(1)}%</p>
                    <p className="text-xs text-muted-foreground">{fund.nav.toFixed(2)} MAD</p>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              {language === 'ar' ? 'أقل المخاطر' : language === 'fr' ? 'Risque le plus faible' : 'Lowest Risk Funds'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[...opcvmFunds]
              .sort((a, b) => a.riskLevel - b.riskLevel)
              .slice(0, 5)
              .map((fund) => (
                <div key={fund.id} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                  <div>
                    <p className="font-medium">{fund.name}</p>
                    <p className="text-xs text-muted-foreground">{fund.manager}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`w-1.5 h-3 rounded-sm ${level <= fund.riskLevel ? 'bg-emerald-400' : 'bg-secondary'}`}
                        />
                      ))}
                    </div>
                    <span className={`text-sm ${fund.performance1Y >= 0 ? 'positive' : 'negative'}`}>
                      {fund.performance1Y >= 0 ? '+' : ''}{fund.performance1Y.toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
