"use client";

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Notification {
  id: string;
  type: 'alert' | 'market' | 'system' | 'news';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export default function NotificationsPage() {
  const { language } = useLanguage();
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', type: 'alert', title: 'IAM +2.5%', message: language === 'ar' ? 'مروك تيليكوم وصل لأعلى مستوى' : language === 'fr' ? 'Maroc Telecom a atteint un nouveau sommet' : 'Maroc Telecom reached new high', time: '5m', read: false },
    { id: '2', type: 'market', title: language === 'ar' ? 'السوق مفتوح' : language === 'fr' ? 'Marché ouvert' : 'Market Open', message: language === 'ar' ? 'بورصة الدار البيضاء مفتوحة الآن' : language === 'fr' ? 'La Bourse de Casablanca est maintenant ouverte' : 'Casablanca Stock Exchange is now open', time: '1h', read: false },
    { id: '3', type: 'alert', title: 'ATW Alert', message: language === 'ar' ? 'تجاوز ATW سعر 480 درهم' : language === 'fr' ? 'ATW a dépassé 480 MAD' : 'ATW crossed 480 MAD', time: '2h', read: true },
    { id: '4', type: 'news', title: language === 'ar' ? 'تحديث السوق' : language === 'fr' ? 'Mise à jour du marché' : 'Market Update', message: language === 'ar' ? 'MASI يسجل ارتفاعاً بنسبة 0.3%' : language === 'fr' ? 'Le MASI enregistre une hausse de 0,3%' : 'MASI records 0.3% increase', time: '3h', read: true },
    { id: '5', type: 'system', title: language === 'ar' ? 'تحديث النظام' : language === 'fr' ? 'Mise à jour système' : 'System Update', message: language === 'ar' ? 'تم إضافة ميزات جديدة للمنصة' : language === 'fr' ? 'De nouvelles fonctionnalités ont été ajoutées' : 'New features have been added to the platform', time: '1d', read: true },
    { id: '6', type: 'alert', title: 'HPS +1.8%', message: language === 'ar' ? 'HPS في ارتفاع مستمر' : language === 'fr' ? 'HPS en hausse continue' : 'HPS continues to rise', time: '1d', read: true },
  ]);

  const [notificationSettings, setNotificationSettings] = useState({
    priceAlerts: true,
    marketUpdates: true,
    newsAlerts: false,
    systemUpdates: true,
    emailNotifications: true,
    pushNotifications: false,
  });

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return (
          <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
        );
      case 'market':
        return (
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        );
      case 'news':
        return (
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {language === 'ar' ? 'الإشعارات' : language === 'fr' ? 'Notifications' : 'Notifications'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'إدارة التنبيهات والإشعارات' : language === 'fr' ? 'Gérer les alertes et notifications' : 'Manage your alerts and notifications'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {language === 'ar' ? 'تحديد الكل كمقروء' : language === 'fr' ? 'Tout marquer comme lu' : 'Mark all as read'}
            </Button>
          )}
          <Badge variant={unreadCount > 0 ? "default" : "secondary"}>
            {unreadCount} {language === 'ar' ? 'غير مقروء' : language === 'fr' ? 'non lu' : 'unread'}
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-secondary/50 p-1 mb-4">
          <TabsTrigger value="all">
            {language === 'ar' ? 'الكل' : language === 'fr' ? 'Tous' : 'All'}
          </TabsTrigger>
          <TabsTrigger value="unread">
            {language === 'ar' ? 'غير مقروء' : language === 'fr' ? 'Non lu' : 'Unread'}
          </TabsTrigger>
          <TabsTrigger value="settings">
            {language === 'ar' ? 'الإعدادات' : language === 'fr' ? 'Paramètres' : 'Settings'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {notifications.length > 0 ? (
            <Card className="glass-card">
              <CardContent className="p-0 divide-y divide-border/30">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-secondary/30 transition-colors ${!notification.read ? 'bg-primary/5' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      {getTypeIcon(notification.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{notification.title}</h4>
                          {!notification.read && (
                            <span className="w-2 h-2 rounded-full bg-primary" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification.time} {language === 'ar' ? 'منذ' : language === 'fr' ? 'il y a' : 'ago'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {!notification.read && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => markAsRead(notification.id)}
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : (
            <Card className="glass-card">
              <CardContent className="py-12 text-center">
                <svg className="w-12 h-12 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <p className="text-muted-foreground">
                  {language === 'ar' ? 'لا توجد إشعارات' : language === 'fr' ? 'Aucune notification' : 'No notifications'}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          {notifications.filter(n => !n.read).length > 0 ? (
            <Card className="glass-card">
              <CardContent className="p-0 divide-y divide-border/30">
                {notifications.filter(n => !n.read).map((notification) => (
                  <div
                    key={notification.id}
                    className="p-4 hover:bg-secondary/30 transition-colors bg-primary/5"
                  >
                    <div className="flex items-start gap-4">
                      {getTypeIcon(notification.type)}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{notification.title}</h4>
                          <span className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification.time} {language === 'ar' ? 'منذ' : language === 'fr' ? 'il y a' : 'ago'}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ) : (
            <Card className="glass-card">
              <CardContent className="py-12 text-center">
                <svg className="w-12 h-12 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-muted-foreground">
                  {language === 'ar' ? 'لا توجد إشعارات غير مقروءة' : language === 'fr' ? 'Aucune notification non lue' : 'No unread notifications'}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'إعدادات الإشعارات' : language === 'fr' ? 'Paramètres des notifications' : 'Notification Settings'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-muted-foreground">
                  {language === 'ar' ? 'أنواع الإشعارات' : language === 'fr' ? 'Types de notifications' : 'Notification Types'}
                </h4>

                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'تنبيهات الأسعار' : language === 'fr' ? 'Alertes de prix' : 'Price Alerts'}</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'إشعارات عند تحقق شروط الأسعار' : language === 'fr' ? 'Notifications lorsque les conditions de prix sont remplies' : 'Notifications when price conditions are met'}</p>
                  </div>
                  <Switch
                    checked={notificationSettings.priceAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, priceAlerts: checked})}
                  />
                </div>

                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'تحديثات السوق' : language === 'fr' ? 'Mises à jour du marché' : 'Market Updates'}</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'إشعارات فتح وإغلاق السوق' : language === 'fr' ? 'Notifications d\'ouverture et de fermeture du marché' : 'Market open and close notifications'}</p>
                  </div>
                  <Switch
                    checked={notificationSettings.marketUpdates}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, marketUpdates: checked})}
                  />
                </div>

                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'تنبيهات الأخبار' : language === 'fr' ? 'Alertes actualités' : 'News Alerts'}</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'أخبار السوق والتحليلات' : language === 'fr' ? 'Actualités du marché et analyses' : 'Market news and analysis'}</p>
                  </div>
                  <Switch
                    checked={notificationSettings.newsAlerts}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, newsAlerts: checked})}
                  />
                </div>

                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'تحديثات النظام' : language === 'fr' ? 'Mises à jour système' : 'System Updates'}</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'ميزات جديدة وتحسينات' : language === 'fr' ? 'Nouvelles fonctionnalités et améliorations' : 'New features and improvements'}</p>
                  </div>
                  <Switch
                    checked={notificationSettings.systemUpdates}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, systemUpdates: checked})}
                  />
                </div>
              </div>

              <div className="border-t border-border/30 pt-6 space-y-4">
                <h4 className="text-sm font-medium text-muted-foreground">
                  {language === 'ar' ? 'قنوات الإشعارات' : language === 'fr' ? 'Canaux de notification' : 'Notification Channels'}
                </h4>

                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'البريد الإلكتروني' : language === 'fr' ? 'Email' : 'Email'}</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'تلقي الإشعارات عبر البريد' : language === 'fr' ? 'Recevoir des notifications par email' : 'Receive notifications via email'}</p>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, emailNotifications: checked})}
                  />
                </div>

                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'إشعارات الدفع' : language === 'fr' ? 'Notifications push' : 'Push Notifications'}</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'إشعارات فورية على المتصفح' : language === 'fr' ? 'Notifications instantanées sur le navigateur' : 'Instant browser notifications'}</p>
                  </div>
                  <Switch
                    checked={notificationSettings.pushNotifications}
                    onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, pushNotifications: checked})}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
