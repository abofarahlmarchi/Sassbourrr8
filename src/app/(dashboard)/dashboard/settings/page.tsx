"use client";

import { useState } from 'react';
import { useLanguage, languages } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import type { Language } from '@/lib/types';

export default function SettingsPage() {
  const { language, setLanguage } = useLanguage();

  const [settings, setSettings] = useState({
    // Display Settings
    theme: 'dark',
    defaultCurrency: 'MAD',
    dateFormat: 'DD/MM/YYYY',
    numberFormat: 'european',
    defaultView: 'dashboard',
    compactMode: false,
    showTicker: true,

    // Security
    twoFactorEnabled: true,
    sessionTimeout: '30',
    loginNotifications: true,
    deviceManagement: true,

    // Privacy
    shareActivity: false,
    marketingEmails: false,
    analyticsTracking: true,

    // Data
    autoRefresh: true,
    refreshInterval: '30',
    cacheData: true,
  });

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang as Language);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {language === 'ar' ? 'الإعدادات' : language === 'fr' ? 'Paramètres' : 'Settings'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'إدارة تفضيلات حسابك وإعدادات الأمان' : language === 'fr' ? 'Gérez vos préférences et paramètres de sécurité' : 'Manage your account preferences and security settings'}
          </p>
        </div>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="bg-secondary/50 p-1 mb-4 flex-wrap h-auto">
          <TabsTrigger value="general">
            {language === 'ar' ? 'عام' : language === 'fr' ? 'Général' : 'General'}
          </TabsTrigger>
          <TabsTrigger value="display">
            {language === 'ar' ? 'العرض' : language === 'fr' ? 'Affichage' : 'Display'}
          </TabsTrigger>
          <TabsTrigger value="security">
            {language === 'ar' ? 'الأمان' : language === 'fr' ? 'Sécurité' : 'Security'}
          </TabsTrigger>
          <TabsTrigger value="privacy">
            {language === 'ar' ? 'الخصوصية' : language === 'fr' ? 'Confidentialité' : 'Privacy'}
          </TabsTrigger>
          <TabsTrigger value="data">
            {language === 'ar' ? 'البيانات' : language === 'fr' ? 'Données' : 'Data'}
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'إعدادات اللغة والمنطقة' : language === 'fr' ? 'Langue et région' : 'Language & Region'}
              </CardTitle>
              <CardDescription>
                {language === 'ar' ? 'اختر لغة العرض وتفضيلات المنطقة' : language === 'fr' ? 'Choisissez la langue et les préférences régionales' : 'Choose your display language and regional preferences'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'اللغة' : language === 'fr' ? 'Langue' : 'Language'}</Label>
                  <Select value={language} onValueChange={handleLanguageChange}>
                    <SelectTrigger className="bg-secondary/50 border-transparent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          {lang.nativeName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'العملة الافتراضية' : language === 'fr' ? 'Devise par défaut' : 'Default Currency'}</Label>
                  <Select value={settings.defaultCurrency} onValueChange={(v) => setSettings({...settings, defaultCurrency: v})}>
                    <SelectTrigger className="bg-secondary/50 border-transparent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MAD">MAD (Dirham)</SelectItem>
                      <SelectItem value="USD">USD (Dollar)</SelectItem>
                      <SelectItem value="EUR">EUR (Euro)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'تنسيق التاريخ' : language === 'fr' ? 'Format de date' : 'Date Format'}</Label>
                  <Select value={settings.dateFormat} onValueChange={(v) => setSettings({...settings, dateFormat: v})}>
                    <SelectTrigger className="bg-secondary/50 border-transparent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>{language === 'ar' ? 'تنسيق الأرقام' : language === 'fr' ? 'Format des nombres' : 'Number Format'}</Label>
                  <Select value={settings.numberFormat} onValueChange={(v) => setSettings({...settings, numberFormat: v})}>
                    <SelectTrigger className="bg-secondary/50 border-transparent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="european">1.234,56 (European)</SelectItem>
                      <SelectItem value="american">1,234.56 (American)</SelectItem>
                      <SelectItem value="arabic">1,234.56 (Arabic)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'الصفحة الرئيسية' : language === 'fr' ? 'Page d\'accueil' : 'Default Landing'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label>{language === 'ar' ? 'العرض الافتراضي عند تسجيل الدخول' : language === 'fr' ? 'Vue par défaut après connexion' : 'Default view after login'}</Label>
                <Select value={settings.defaultView} onValueChange={(v) => setSettings({...settings, defaultView: v})}>
                  <SelectTrigger className="w-full md:w-[300px] bg-secondary/50 border-transparent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dashboard">{language === 'ar' ? 'لوحة التحكم' : language === 'fr' ? 'Tableau de bord' : 'Dashboard'}</SelectItem>
                    <SelectItem value="stocks">{language === 'ar' ? 'الأسهم' : language === 'fr' ? 'Actions' : 'Stocks'}</SelectItem>
                    <SelectItem value="watchlist">{language === 'ar' ? 'قائمة المتابعة' : language === 'fr' ? 'Liste de suivi' : 'Watchlist'}</SelectItem>
                    <SelectItem value="indicators">{language === 'ar' ? 'المؤشرات' : language === 'fr' ? 'Indicateurs' : 'Indicators'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Display Settings */}
        <TabsContent value="display" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'المظهر' : language === 'fr' ? 'Apparence' : 'Appearance'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>{language === 'ar' ? 'السمة' : language === 'fr' ? 'Thème' : 'Theme'}</Label>
                <div className="flex gap-3">
                  {['light', 'dark', 'system'].map((theme) => (
                    <Button
                      key={theme}
                      variant={settings.theme === theme ? "default" : "outline"}
                      onClick={() => setSettings({...settings, theme})}
                      className={settings.theme === theme ? "btn-gradient" : ""}
                    >
                      {theme === 'light' && (
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      )}
                      {theme === 'dark' && (
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                      )}
                      {theme === 'system' && (
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      )}
                      {language === 'ar' ? (theme === 'light' ? 'فاتح' : theme === 'dark' ? 'داكن' : 'تلقائي') :
                       language === 'fr' ? (theme === 'light' ? 'Clair' : theme === 'dark' ? 'Sombre' : 'Système') :
                       theme.charAt(0).toUpperCase() + theme.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              <Separator className="bg-border/30" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'الوضع المضغوط' : language === 'fr' ? 'Mode compact' : 'Compact Mode'}</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'عرض المزيد من المحتوى بمساحة أقل' : language === 'fr' ? 'Afficher plus de contenu dans moins d\'espace' : 'Display more content in less space'}</p>
                  </div>
                  <Switch
                    checked={settings.compactMode}
                    onCheckedChange={(checked) => setSettings({...settings, compactMode: checked})}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'شريط الأسعار' : language === 'fr' ? 'Ticker des prix' : 'Price Ticker'}</p>
                    <p className="text-sm text-muted-foreground">{language === 'ar' ? 'عرض شريط الأسعار المتحرك' : language === 'fr' ? 'Afficher le ticker de prix défilant' : 'Show scrolling price ticker'}</p>
                  </div>
                  <Switch
                    checked={settings.showTicker}
                    onCheckedChange={(checked) => setSettings({...settings, showTicker: checked})}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'كلمة المرور' : language === 'fr' ? 'Mot de passe' : 'Password'}
              </CardTitle>
              <CardDescription>
                {language === 'ar' ? 'تغيير كلمة المرور الخاصة بك' : language === 'fr' ? 'Changer votre mot de passe' : 'Change your password'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="current">{language === 'ar' ? 'كلمة المرور الحالية' : language === 'fr' ? 'Mot de passe actuel' : 'Current Password'}</Label>
                  <Input
                    id="current"
                    type="password"
                    value={passwords.current}
                    onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new">{language === 'ar' ? 'كلمة المرور الجديدة' : language === 'fr' ? 'Nouveau mot de passe' : 'New Password'}</Label>
                  <Input
                    id="new"
                    type="password"
                    value={passwords.new}
                    onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm">{language === 'ar' ? 'تأكيد كلمة المرور' : language === 'fr' ? 'Confirmer le mot de passe' : 'Confirm Password'}</Label>
                  <Input
                    id="confirm"
                    type="password"
                    value={passwords.confirm}
                    onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
              </div>
              <Button className="btn-gradient">
                {language === 'ar' ? 'تحديث كلمة المرور' : language === 'fr' ? 'Mettre à jour' : 'Update Password'}
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'المصادقة الثنائية' : language === 'fr' ? 'Authentification à deux facteurs' : 'Two-Factor Authentication'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'تفعيل المصادقة الثنائية' : language === 'fr' ? 'Activer 2FA' : 'Enable 2FA'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'أضف طبقة أمان إضافية لحسابك' : language === 'fr' ? 'Ajoutez une couche de sécurité supplémentaire' : 'Add an extra layer of security to your account'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={settings.twoFactorEnabled ? "default" : "secondary"} className={settings.twoFactorEnabled ? "bg-emerald-500/20 text-emerald-400 border-emerald-400/30" : ""}>
                    {settings.twoFactorEnabled
                      ? (language === 'ar' ? 'مفعل' : language === 'fr' ? 'Activé' : 'Enabled')
                      : (language === 'ar' ? 'معطل' : language === 'fr' ? 'Désactivé' : 'Disabled')}
                  </Badge>
                  <Switch
                    checked={settings.twoFactorEnabled}
                    onCheckedChange={(checked) => setSettings({...settings, twoFactorEnabled: checked})}
                  />
                </div>
              </div>

              <Separator className="bg-border/30" />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'إشعارات تسجيل الدخول' : language === 'fr' ? 'Notifications de connexion' : 'Login Notifications'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'تلقي إشعار عند تسجيل الدخول من جهاز جديد' : language === 'fr' ? 'Recevoir une notification lors d\'une nouvelle connexion' : 'Get notified when logging in from a new device'}</p>
                </div>
                <Switch
                  checked={settings.loginNotifications}
                  onCheckedChange={(checked) => setSettings({...settings, loginNotifications: checked})}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'انتهاء صلاحية الجلسة' : language === 'fr' ? 'Expiration de session' : 'Session Timeout'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'تسجيل الخروج تلقائياً بعد فترة من عدم النشاط' : language === 'fr' ? 'Déconnexion automatique après inactivité' : 'Auto logout after period of inactivity'}</p>
                </div>
                <Select value={settings.sessionTimeout} onValueChange={(v) => setSettings({...settings, sessionTimeout: v})}>
                  <SelectTrigger className="w-[150px] bg-secondary/50 border-transparent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 {language === 'ar' ? 'دقيقة' : 'min'}</SelectItem>
                    <SelectItem value="30">30 {language === 'ar' ? 'دقيقة' : 'min'}</SelectItem>
                    <SelectItem value="60">1 {language === 'ar' ? 'ساعة' : language === 'fr' ? 'heure' : 'hour'}</SelectItem>
                    <SelectItem value="never">{language === 'ar' ? 'أبداً' : language === 'fr' ? 'Jamais' : 'Never'}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Settings */}
        <TabsContent value="privacy" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'إعدادات الخصوصية' : language === 'fr' ? 'Paramètres de confidentialité' : 'Privacy Settings'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'مشاركة النشاط' : language === 'fr' ? 'Partager l\'activité' : 'Share Activity'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'السماح للآخرين برؤية نشاطك' : language === 'fr' ? 'Permettre aux autres de voir votre activité' : 'Allow others to see your activity'}</p>
                </div>
                <Switch
                  checked={settings.shareActivity}
                  onCheckedChange={(checked) => setSettings({...settings, shareActivity: checked})}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'رسائل التسويق' : language === 'fr' ? 'Emails marketing' : 'Marketing Emails'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'تلقي عروض ترويجية ونصائح' : language === 'fr' ? 'Recevoir des offres et conseils' : 'Receive promotional offers and tips'}</p>
                </div>
                <Switch
                  checked={settings.marketingEmails}
                  onCheckedChange={(checked) => setSettings({...settings, marketingEmails: checked})}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'تحليلات الاستخدام' : language === 'fr' ? 'Analytiques d\'utilisation' : 'Usage Analytics'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'المساعدة في تحسين المنصة' : language === 'fr' ? 'Aider à améliorer la plateforme' : 'Help improve the platform'}</p>
                </div>
                <Switch
                  checked={settings.analyticsTracking}
                  onCheckedChange={(checked) => setSettings({...settings, analyticsTracking: checked})}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Settings */}
        <TabsContent value="data" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'تحديث البيانات' : language === 'fr' ? 'Mise à jour des données' : 'Data Refresh'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'التحديث التلقائي' : language === 'fr' ? 'Actualisation automatique' : 'Auto Refresh'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'تحديث البيانات تلقائياً' : language === 'fr' ? 'Actualiser les données automatiquement' : 'Automatically refresh data'}</p>
                </div>
                <Switch
                  checked={settings.autoRefresh}
                  onCheckedChange={(checked) => setSettings({...settings, autoRefresh: checked})}
                />
              </div>

              {settings.autoRefresh && (
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium">{language === 'ar' ? 'فترة التحديث' : language === 'fr' ? 'Intervalle de rafraîchissement' : 'Refresh Interval'}</p>
                  </div>
                  <Select value={settings.refreshInterval} onValueChange={(v) => setSettings({...settings, refreshInterval: v})}>
                    <SelectTrigger className="w-[150px] bg-secondary/50 border-transparent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 {language === 'ar' ? 'ثانية' : 'sec'}</SelectItem>
                      <SelectItem value="30">30 {language === 'ar' ? 'ثانية' : 'sec'}</SelectItem>
                      <SelectItem value="60">1 {language === 'ar' ? 'دقيقة' : 'min'}</SelectItem>
                      <SelectItem value="300">5 {language === 'ar' ? 'دقائق' : 'min'}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'تخزين البيانات محلياً' : language === 'fr' ? 'Mise en cache locale' : 'Cache Data Locally'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'تحميل أسرع مع التخزين المؤقت' : language === 'fr' ? 'Chargement plus rapide avec la mise en cache' : 'Faster loading with local caching'}</p>
                </div>
                <Switch
                  checked={settings.cacheData}
                  onCheckedChange={(checked) => setSettings({...settings, cacheData: checked})}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'تصدير البيانات' : language === 'fr' ? 'Exporter les données' : 'Export Data'}
              </CardTitle>
              <CardDescription>
                {language === 'ar' ? 'تحميل نسخة من بياناتك' : language === 'fr' ? 'Télécharger une copie de vos données' : 'Download a copy of your data'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {language === 'ar' ? 'تصدير قوائم المتابعة' : language === 'fr' ? 'Exporter les listes' : 'Export Watchlists'}
                </Button>
                <Button variant="outline">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {language === 'ar' ? 'تصدير التنبيهات' : language === 'fr' ? 'Exporter les alertes' : 'Export Alerts'}
                </Button>
                <Button variant="outline">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {language === 'ar' ? 'تصدير كل البيانات' : language === 'fr' ? 'Exporter tout' : 'Export All Data'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-destructive/30">
            <CardHeader>
              <CardTitle className="text-lg text-destructive">
                {language === 'ar' ? 'منطقة الخطر' : language === 'fr' ? 'Zone de danger' : 'Danger Zone'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <p className="font-medium">{language === 'ar' ? 'حذف الحساب' : language === 'fr' ? 'Supprimer le compte' : 'Delete Account'}</p>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'حذف حسابك وجميع بياناتك نهائياً' : language === 'fr' ? 'Supprimer définitivement votre compte et toutes vos données' : 'Permanently delete your account and all your data'}</p>
                </div>
                <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                  <DialogTrigger asChild>
                    <Button variant="destructive">
                      {language === 'ar' ? 'حذف الحساب' : language === 'fr' ? 'Supprimer le compte' : 'Delete Account'}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{language === 'ar' ? 'هل أنت متأكد؟' : language === 'fr' ? 'Êtes-vous sûr?' : 'Are you sure?'}</DialogTitle>
                      <DialogDescription>
                        {language === 'ar' ? 'هذا الإجراء لا يمكن التراجع عنه. سيتم حذف حسابك وجميع بياناتك نهائياً.' : language === 'fr' ? 'Cette action est irréversible. Votre compte et toutes vos données seront supprimés définitivement.' : 'This action cannot be undone. Your account and all your data will be permanently deleted.'}
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
                        {language === 'ar' ? 'إلغاء' : language === 'fr' ? 'Annuler' : 'Cancel'}
                      </Button>
                      <Button variant="destructive">
                        {language === 'ar' ? 'نعم، احذف حسابي' : language === 'fr' ? 'Oui, supprimer mon compte' : 'Yes, delete my account'}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Save Button */}
      <div className="flex justify-end gap-3 pt-4 border-t border-border/30">
        <Button variant="outline">
          {language === 'ar' ? 'إلغاء' : language === 'fr' ? 'Annuler' : 'Cancel'}
        </Button>
        <Button className="btn-gradient">
          {language === 'ar' ? 'حفظ التغييرات' : language === 'fr' ? 'Enregistrer' : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
}
