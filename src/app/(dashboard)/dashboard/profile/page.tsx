"use client";

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';

export default function ProfilePage() {
  const { language } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+212 6 12 34 56 78',
    city: language === 'ar' ? 'الدار البيضاء' : 'Casablanca',
    country: language === 'ar' ? 'المغرب' : 'Morocco',
    bio: language === 'ar' ? 'مستثمر نشط في سوق الأسهم المغربي' : language === 'fr' ? 'Investisseur actif sur le marché boursier marocain' : 'Active investor in the Moroccan stock market',
  });

  const subscription = {
    plan: 'Premium',
    status: 'active',
    renewalDate: '2026-02-15',
    daysRemaining: 45,
  };

  const stats = {
    watchlistItems: 12,
    activeAlerts: 5,
    coursesCompleted: 3,
    totalCourses: 11,
    memberSince: '2024-01-15',
    lastActive: language === 'ar' ? 'الآن' : language === 'fr' ? 'Maintenant' : 'Now',
  };

  const recentActivity = [
    { type: 'watchlist', action: language === 'ar' ? 'أضاف HPS للمتابعة' : language === 'fr' ? 'Ajouté HPS au suivi' : 'Added HPS to watchlist', time: '2h' },
    { type: 'alert', action: language === 'ar' ? 'أنشأ تنبيه سعر لـ IAM' : language === 'fr' ? 'Créé une alerte pour IAM' : 'Created price alert for IAM', time: '1d' },
    { type: 'education', action: language === 'ar' ? 'أكمل دورة التحليل الفني' : language === 'fr' ? 'Terminé le cours d\'analyse technique' : 'Completed Technical Analysis course', time: '3d' },
    { type: 'comparison', action: language === 'ar' ? 'قارن ATW, BCP, CIH' : language === 'fr' ? 'Comparé ATW, BCP, CIH' : 'Compared ATW, BCP, CIH', time: '5d' },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Save logic here
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">
            {language === 'ar' ? 'الملف الشخصي' : language === 'fr' ? 'Profil' : 'Profile'}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'ar' ? 'إدارة معلومات حسابك' : language === 'fr' ? 'Gérez les informations de votre compte' : 'Manage your account information'}
          </p>
        </div>
        <Link href="/dashboard/settings">
          <Button variant="outline">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {language === 'ar' ? 'الإعدادات' : language === 'fr' ? 'Paramètres' : 'Settings'}
          </Button>
        </Link>
      </div>

      {/* Profile Overview Card */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex flex-col items-center md:items-start gap-4">
              <Avatar className="w-24 h-24">
                <AvatarImage src="" />
                <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                  {profile.firstName[0]}{profile.lastName[0]}
                </AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">
                {language === 'ar' ? 'تغيير الصورة' : language === 'fr' ? 'Changer la photo' : 'Change Photo'}
              </Button>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold">{profile.firstName} {profile.lastName}</h2>
                <Badge className="bg-primary/20 text-primary border-primary/30">
                  {subscription.plan}
                </Badge>
              </div>
              <p className="text-muted-foreground mb-4">{profile.bio}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</p>
                  <p className="font-medium truncate">{profile.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'الهاتف' : language === 'fr' ? 'Téléphone' : 'Phone'}</p>
                  <p className="font-medium">{profile.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'الموقع' : 'Location'}</p>
                  <p className="font-medium">{profile.city}, {profile.country}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{language === 'ar' ? 'عضو منذ' : language === 'fr' ? 'Membre depuis' : 'Member Since'}</p>
                  <p className="font-medium">{stats.memberSince}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-secondary/50 p-1 mb-4">
          <TabsTrigger value="overview">
            {language === 'ar' ? 'نظرة عامة' : language === 'fr' ? 'Aperçu' : 'Overview'}
          </TabsTrigger>
          <TabsTrigger value="edit">
            {language === 'ar' ? 'تعديل الملف' : language === 'fr' ? 'Modifier le profil' : 'Edit Profile'}
          </TabsTrigger>
          <TabsTrigger value="activity">
            {language === 'ar' ? 'النشاط' : language === 'fr' ? 'Activité' : 'Activity'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <p className="text-2xl font-bold">{stats.watchlistItems}</p>
                <p className="text-xs text-muted-foreground">{language === 'ar' ? 'في المتابعة' : language === 'fr' ? 'En suivi' : 'In Watchlist'}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center mx-auto mb-2">
                  <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <p className="text-2xl font-bold">{stats.activeAlerts}</p>
                <p className="text-xs text-muted-foreground">{language === 'ar' ? 'تنبيهات نشطة' : language === 'fr' ? 'Alertes actives' : 'Active Alerts'}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-2">
                  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-2xl font-bold">{stats.coursesCompleted}/{stats.totalCourses}</p>
                <p className="text-xs text-muted-foreground">{language === 'ar' ? 'دورات مكتملة' : language === 'fr' ? 'Cours terminés' : 'Courses Done'}</p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-2xl font-bold">{stats.lastActive}</p>
                <p className="text-xs text-muted-foreground">{language === 'ar' ? 'آخر نشاط' : language === 'fr' ? 'Dernière activité' : 'Last Active'}</p>
              </CardContent>
            </Card>
          </div>

          {/* Subscription Card */}
          <Card className="glass-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                {language === 'ar' ? 'الاشتراك' : language === 'fr' ? 'Abonnement' : 'Subscription'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-primary/20 text-primary border-primary/30">
                      {subscription.plan}
                    </Badge>
                    <Badge variant="outline" className="text-emerald-400 border-emerald-400/30">
                      {language === 'ar' ? 'نشط' : language === 'fr' ? 'Actif' : 'Active'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'يتجدد في' : language === 'fr' ? 'Renouvellement le' : 'Renews on'} {subscription.renewalDate}
                  </p>
                </div>
                <div className="flex-1 max-w-xs">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{subscription.daysRemaining} {language === 'ar' ? 'يوم متبقي' : language === 'fr' ? 'jours restants' : 'days remaining'}</span>
                  </div>
                  <Progress value={(subscription.daysRemaining / 30) * 100} className="h-2" />
                </div>
                <Link href="/pricing">
                  <Button variant="outline">
                    {language === 'ar' ? 'إدارة الاشتراك' : language === 'fr' ? 'Gérer l\'abonnement' : 'Manage Subscription'}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="edit" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'المعلومات الشخصية' : language === 'fr' ? 'Informations personnelles' : 'Personal Information'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">{language === 'ar' ? 'الاسم الأول' : language === 'fr' ? 'Prénom' : 'First Name'}</Label>
                  <Input
                    id="firstName"
                    value={profile.firstName}
                    onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">{language === 'ar' ? 'اسم العائلة' : language === 'fr' ? 'Nom' : 'Last Name'}</Label>
                  <Input
                    id="lastName"
                    value={profile.lastName}
                    onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{language === 'ar' ? 'الهاتف' : language === 'fr' ? 'Téléphone' : 'Phone'}</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">{language === 'ar' ? 'المدينة' : language === 'fr' ? 'Ville' : 'City'}</Label>
                  <Input
                    id="city"
                    value={profile.city}
                    onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">{language === 'ar' ? 'البلد' : language === 'fr' ? 'Pays' : 'Country'}</Label>
                  <Input
                    id="country"
                    value={profile.country}
                    onChange={(e) => setProfile({ ...profile, country: e.target.value })}
                    className="bg-secondary/50 border-transparent"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">{language === 'ar' ? 'نبذة' : 'Bio'}</Label>
                <Input
                  id="bio"
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="bg-secondary/50 border-transparent"
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">{language === 'ar' ? 'إلغاء' : language === 'fr' ? 'Annuler' : 'Cancel'}</Button>
                <Button className="btn-gradient" onClick={handleSave}>
                  {language === 'ar' ? 'حفظ التغييرات' : language === 'fr' ? 'Enregistrer' : 'Save Changes'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-lg">
                {language === 'ar' ? 'النشاط الأخير' : language === 'fr' ? 'Activité récente' : 'Recent Activity'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 py-3 border-b border-border/30 last:border-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activity.type === 'watchlist' ? 'bg-primary/10' :
                      activity.type === 'alert' ? 'bg-yellow-500/10' :
                      activity.type === 'education' ? 'bg-emerald-500/10' :
                      'bg-blue-500/10'
                    }`}>
                      {activity.type === 'watchlist' && (
                        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      )}
                      {activity.type === 'alert' && (
                        <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                      )}
                      {activity.type === 'education' && (
                        <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      )}
                      {activity.type === 'comparison' && (
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.time} {language === 'ar' ? 'منذ' : language === 'fr' ? 'il y a' : 'ago'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
