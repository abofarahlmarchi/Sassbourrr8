"use client";

import { useState } from 'react';
import { useLanguage, formatNumber } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { stocks } from '@/lib/data';
import Link from 'next/link';
import { toast } from 'sonner';

interface WatchlistItem {
  ticker: string;
  alertPrice?: number;
  notes?: string;
  addedAt: string;
}

interface Watchlist {
  id: string;
  name: string;
  items: WatchlistItem[];
}

export default function WatchlistPage() {
  const { t, language } = useLanguage();
  const [watchlists, setWatchlists] = useState<Watchlist[]>([
    {
      id: '1',
      name: language === 'ar' ? 'المفضلة' : language === 'fr' ? 'Favoris' : 'Favorites',
      items: [
        { ticker: 'IAM', alertPrice: 120, addedAt: '2024-01-15' },
        { ticker: 'ATW', alertPrice: 500, addedAt: '2024-01-10' },
        { ticker: 'HPS', addedAt: '2024-01-08' },
      ]
    },
    {
      id: '2',
      name: language === 'ar' ? 'البنوك' : language === 'fr' ? 'Banques' : 'Banks',
      items: [
        { ticker: 'ATW', addedAt: '2024-01-12' },
        { ticker: 'BCP', addedAt: '2024-01-12' },
        { ticker: 'BOA', addedAt: '2024-01-12' },
        { ticker: 'CIH', addedAt: '2024-01-12' },
      ]
    }
  ]);
  const [activeWatchlist, setActiveWatchlist] = useState<string>('1');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState<string>('');
  const [newListName, setNewListName] = useState('');

  const currentWatchlist = watchlists.find(w => w.id === activeWatchlist);
  const watchlistStocks = currentWatchlist?.items.map(item => {
    const stock = stocks.find(s => s.ticker === item.ticker);
    return { ...item, stock };
  }).filter(item => item.stock) || [];

  const addToWatchlist = () => {
    if (!selectedStock || !currentWatchlist) return;

    const stockData = stocks.find(s => s.ticker === selectedStock);
    const updatedWatchlists = watchlists.map(w => {
      if (w.id === activeWatchlist && !w.items.some(i => i.ticker === selectedStock)) {
        return {
          ...w,
          items: [...w.items, { ticker: selectedStock, addedAt: new Date().toISOString().split('T')[0] }]
        };
      }
      return w;
    });

    setWatchlists(updatedWatchlists);
    setSelectedStock('');
    setIsAddDialogOpen(false);

    toast.success(
      language === 'ar' ? `تمت إضافة ${selectedStock} إلى القائمة` :
      language === 'fr' ? `${selectedStock} ajouté à la liste` :
      `${selectedStock} added to watchlist`,
      {
        description: stockData?.name,
      }
    );
  };

  const removeFromWatchlist = (ticker: string) => {
    const stockData = stocks.find(s => s.ticker === ticker);
    const updatedWatchlists = watchlists.map(w => {
      if (w.id === activeWatchlist) {
        return {
          ...w,
          items: w.items.filter(i => i.ticker !== ticker)
        };
      }
      return w;
    });
    setWatchlists(updatedWatchlists);

    toast.info(
      language === 'ar' ? `تمت إزالة ${ticker} من القائمة` :
      language === 'fr' ? `${ticker} retiré de la liste` :
      `${ticker} removed from watchlist`,
      {
        description: stockData?.name,
      }
    );
  };

  const createNewWatchlist = () => {
    if (!newListName.trim()) return;

    const newWatchlist: Watchlist = {
      id: Date.now().toString(),
      name: newListName,
      items: []
    };

    setWatchlists([...watchlists, newWatchlist]);
    setActiveWatchlist(newWatchlist.id);

    toast.success(
      language === 'ar' ? `تم إنشاء "${newListName}"` :
      language === 'fr' ? `"${newListName}" créée` :
      `"${newListName}" created`,
      {
        description: language === 'ar' ? 'قائمة جديدة جاهزة للاستخدام' :
                     language === 'fr' ? 'Nouvelle liste prête à être utilisée' :
                     'New watchlist ready to use'
      }
    );

    setNewListName('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{t.nav.watchlist}</h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'تتبع الأسهم المفضلة لديك وإعداد التنبيهات' : language === 'fr' ? 'Suivez vos actions favorites et configurez des alertes' : 'Track your favorite stocks and set up alerts'}
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="btn-gradient">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {t.common.add}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {language === 'ar' ? 'إضافة سهم للمتابعة' : language === 'fr' ? 'Ajouter une action au suivi' : 'Add Stock to Watchlist'}
              </DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <Select value={selectedStock} onValueChange={setSelectedStock}>
                <SelectTrigger className="bg-secondary/50 border-transparent">
                  <SelectValue placeholder={language === 'ar' ? 'اختر سهم...' : language === 'fr' ? 'Sélectionner une action...' : 'Select a stock...'} />
                </SelectTrigger>
                <SelectContent>
                  {stocks
                    .filter(s => !currentWatchlist?.items.some(i => i.ticker === s.ticker))
                    .map((stock) => (
                      <SelectItem key={stock.ticker} value={stock.ticker}>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{stock.ticker}</span>
                          <span className="text-sm text-muted-foreground">{stock.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                {t.common.cancel}
              </Button>
              <Button onClick={addToWatchlist} disabled={!selectedStock}>
                {t.common.add}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Watchlist Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {watchlists.map((list) => (
          <Button
            key={list.id}
            variant={activeWatchlist === list.id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveWatchlist(list.id)}
            className={activeWatchlist === list.id ? "btn-gradient" : ""}
          >
            {list.name}
            <Badge variant="secondary" className="ml-2 text-xs">
              {list.items.length}
            </Badge>
          </Button>
        ))}

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {language === 'ar' ? 'قائمة جديدة' : language === 'fr' ? 'Nouvelle liste' : 'New List'}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {language === 'ar' ? 'إنشاء قائمة جديدة' : language === 'fr' ? 'Créer une nouvelle liste' : 'Create New List'}
              </DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <Input
                placeholder={language === 'ar' ? 'اسم القائمة...' : language === 'fr' ? 'Nom de la liste...' : 'List name...'}
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                className="bg-secondary/50 border-transparent"
              />
            </div>
            <DialogFooter>
              <Button onClick={createNewWatchlist} disabled={!newListName.trim()}>
                {language === 'ar' ? 'إنشاء' : language === 'fr' ? 'Créer' : 'Create'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Watchlist Content */}
      {watchlistStocks.length > 0 ? (
        <Card className="glass-card">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/30 hover:bg-transparent">
                    <TableHead>{t.stocks.ticker}</TableHead>
                    <TableHead>{t.stocks.name}</TableHead>
                    <TableHead className="text-right">{t.stocks.price}</TableHead>
                    <TableHead className="text-right">{t.stocks.change}</TableHead>
                    <TableHead className="text-right hidden md:table-cell">{t.stocks.volume}</TableHead>
                    <TableHead className="text-center hidden md:table-cell">
                      {language === 'ar' ? 'تنبيه' : language === 'fr' ? 'Alerte' : 'Alert'}
                    </TableHead>
                    <TableHead className="text-right">{language === 'ar' ? 'إجراءات' : language === 'fr' ? 'Actions' : 'Actions'}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {watchlistStocks.map((item) => (
                    <TableRow key={item.ticker} className="border-border/30 hover:bg-secondary/30">
                      <TableCell className="font-medium">{item.ticker}</TableCell>
                      <TableCell>
                        <span className="truncate max-w-[150px] block">{item.stock?.name}</span>
                      </TableCell>
                      <TableCell className="text-right financial-number font-medium">
                        {item.stock?.price.toFixed(2)} MAD
                      </TableCell>
                      <TableCell className={`text-right financial-number ${(item.stock?.changePercent || 0) >= 0 ? 'positive' : 'negative'}`}>
                        {(item.stock?.changePercent || 0) >= 0 ? '+' : ''}{item.stock?.changePercent.toFixed(2)}%
                      </TableCell>
                      <TableCell className="text-right financial-number hidden md:table-cell">
                        {formatNumber(item.stock?.volume || 0, language)}
                      </TableCell>
                      <TableCell className="text-center hidden md:table-cell">
                        {item.alertPrice ? (
                          <Badge variant="outline" className="text-xs">
                            {item.alertPrice} MAD
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Link href={`/dashboard/stocks/${item.ticker}`}>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            </Button>
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={() => removeFromWatchlist(item.ticker)}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="glass-card">
          <CardContent className="py-12 text-center">
            <svg className="w-12 h-12 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <p className="text-lg font-medium mb-2">
              {language === 'ar' ? 'قائمتك فارغة' : language === 'fr' ? 'Votre liste est vide' : 'Your watchlist is empty'}
            </p>
            <p className="text-muted-foreground mb-4">
              {language === 'ar' ? 'أضف أسهم للبدء في تتبعها' : language === 'fr' ? 'Ajoutez des actions pour commencer à les suivre' : 'Add stocks to start tracking them'}
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {language === 'ar' ? 'إضافة سهم' : language === 'fr' ? 'Ajouter une action' : 'Add Stock'}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Quick Stats */}
      {watchlistStocks.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="glass-card">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">
                {language === 'ar' ? 'إجمالي الأسهم' : language === 'fr' ? 'Total des actions' : 'Total Stocks'}
              </p>
              <p className="text-2xl font-bold">{watchlistStocks.length}</p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">
                {language === 'ar' ? 'متوسط التغير' : language === 'fr' ? 'Variation moyenne' : 'Average Change'}
              </p>
              <p className={`text-2xl font-bold ${(watchlistStocks.reduce((acc, i) => acc + (i.stock?.changePercent || 0), 0) / watchlistStocks.length) >= 0 ? 'positive' : 'negative'}`}>
                {((watchlistStocks.reduce((acc, i) => acc + (i.stock?.changePercent || 0), 0) / watchlistStocks.length) >= 0 ? '+' : '')}
                {(watchlistStocks.reduce((acc, i) => acc + (i.stock?.changePercent || 0), 0) / watchlistStocks.length).toFixed(2)}%
              </p>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">
                {language === 'ar' ? 'التنبيهات النشطة' : language === 'fr' ? 'Alertes actives' : 'Active Alerts'}
              </p>
              <p className="text-2xl font-bold">{watchlistStocks.filter(i => i.alertPrice).length}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
