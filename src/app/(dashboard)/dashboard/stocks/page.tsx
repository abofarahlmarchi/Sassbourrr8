"use client";

import { useState } from 'react';
import { useLanguage, formatNumber, formatCurrency } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { stocks, sectors } from '@/lib/data';
import Link from 'next/link';

export default function StocksPage() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [sectorFilter, setSectorFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('ticker');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const filteredStocks = stocks
    .filter((stock) => {
      const matchesSearch = stock.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSector = sectorFilter === 'all' || stock.sector === sectorFilter;
      return matchesSearch && matchesSector;
    })
    .sort((a, b) => {
      const aVal = a[sortBy as keyof typeof a];
      const bVal = b[sortBy as keyof typeof b];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });

  const uniqueSectors = [...new Set(stocks.map(s => s.sector))];

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{t.stocks.title}</h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'تحليل شامل لجميع أسهم بورصة الدار البيضاء' : language === 'fr' ? 'Analyse complète de toutes les actions de la Bourse de Casablanca' : 'Comprehensive analysis of all Casablanca Stock Exchange stocks'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">
            {stocks.length} {language === 'ar' ? 'سهم' : language === 'fr' ? 'actions' : 'stocks'}
          </Badge>
        </div>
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
            <Select value={sectorFilter} onValueChange={setSectorFilter}>
              <SelectTrigger className="w-full md:w-[200px] bg-secondary/50 border-transparent">
                <SelectValue placeholder={t.stocks.sector} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === 'ar' ? 'جميع القطاعات' : language === 'fr' ? 'Tous les secteurs' : 'All Sectors'}</SelectItem>
                {uniqueSectors.map((sector) => (
                  <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Link href="/dashboard/comparison">
              <Button variant="outline" className="w-full md:w-auto">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                {t.stocks.compare}
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Sector Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {uniqueSectors.slice(0, 6).map((sector) => {
          const sectorStocks = stocks.filter(s => s.sector === sector);
          const avgChange = sectorStocks.reduce((acc, s) => acc + s.changePercent, 0) / sectorStocks.length;
          return (
            <Card
              key={sector}
              className={`glass-card cursor-pointer transition-all hover:border-primary/30 ${sectorFilter === sector ? 'border-primary' : ''}`}
              onClick={() => setSectorFilter(sectorFilter === sector ? 'all' : sector)}
            >
              <CardContent className="p-3">
                <p className="text-xs text-muted-foreground truncate">{sector}</p>
                <p className="text-sm font-medium mt-1">{sectorStocks.length} {language === 'ar' ? 'سهم' : 'stocks'}</p>
                <p className={`text-xs mt-1 ${avgChange >= 0 ? 'positive' : 'negative'}`}>
                  {avgChange >= 0 ? '+' : ''}{avgChange.toFixed(2)}%
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Stock Table */}
      <Card className="glass-card">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/30 hover:bg-transparent">
                  <TableHead
                    className="cursor-pointer hover:text-foreground"
                    onClick={() => handleSort('ticker')}
                  >
                    {t.stocks.ticker}
                    {sortBy === 'ticker' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
                  </TableHead>
                  <TableHead
                    className="cursor-pointer hover:text-foreground"
                    onClick={() => handleSort('name')}
                  >
                    {t.stocks.name}
                    {sortBy === 'name' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
                  </TableHead>
                  <TableHead
                    className="cursor-pointer hover:text-foreground text-right"
                    onClick={() => handleSort('price')}
                  >
                    {t.stocks.price}
                    {sortBy === 'price' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
                  </TableHead>
                  <TableHead
                    className="cursor-pointer hover:text-foreground text-right"
                    onClick={() => handleSort('changePercent')}
                  >
                    {t.stocks.change}
                    {sortBy === 'changePercent' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
                  </TableHead>
                  <TableHead
                    className="cursor-pointer hover:text-foreground text-right hidden md:table-cell"
                    onClick={() => handleSort('volume')}
                  >
                    {t.stocks.volume}
                    {sortBy === 'volume' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
                  </TableHead>
                  <TableHead className="hidden lg:table-cell">{t.stocks.sector}</TableHead>
                  <TableHead className="text-right">{language === 'ar' ? 'إجراءات' : language === 'fr' ? 'Actions' : 'Actions'}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStocks.map((stock) => (
                  <TableRow key={stock.ticker} className="border-border/30 hover:bg-secondary/30 cursor-pointer">
                    <TableCell className="font-medium">{stock.ticker}</TableCell>
                    <TableCell>
                      <span className="truncate max-w-[150px] block">{stock.name}</span>
                    </TableCell>
                    <TableCell className="text-right financial-number font-medium">
                      {stock.price.toFixed(2)} MAD
                    </TableCell>
                    <TableCell className={`text-right financial-number ${stock.changePercent >= 0 ? 'positive' : 'negative'}`}>
                      {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </TableCell>
                    <TableCell className="text-right financial-number hidden md:table-cell">
                      {formatNumber(stock.volume, language)}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant="outline" className="text-xs">{stock.sector}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8" title={t.stocks.addToWatchlist}>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                          </svg>
                        </Button>
                        <Link href={`/dashboard/stocks/${stock.ticker}`}>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </Button>
                        </Link>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
