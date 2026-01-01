"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

export default function SignUpPage() {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const content = {
    ar: {
      title: 'إنشاء حساب جديد',
      subtitle: 'انضم إلى آلاف المستثمرين المغاربة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك الكامل',
      emailPlaceholder: 'example@email.com',
      passwordPlaceholder: 'أدخل كلمة المرور',
      confirmPlaceholder: 'أعد إدخال كلمة المرور',
      termsText: 'أوافق على',
      termsLink: 'الشروط والأحكام',
      and: 'و',
      privacyLink: 'سياسة الخصوصية',
      signupButton: 'إنشاء حساب',
      orContinueWith: 'أو التسجيل باستخدام',
      alreadyHaveAccount: 'لديك حساب بالفعل؟',
      loginLink: 'تسجيل الدخول',
      success: 'تم إنشاء الحساب بنجاح! تحقق من بريدك الإلكتروني.',
    },
    fr: {
      title: 'Créer un compte',
      subtitle: 'Rejoignez des milliers d\'investisseurs marocains',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Entrez votre nom complet',
      emailPlaceholder: 'example@email.com',
      passwordPlaceholder: 'Entrez votre mot de passe',
      confirmPlaceholder: 'Confirmez votre mot de passe',
      termsText: 'J\'accepte les',
      termsLink: 'conditions d\'utilisation',
      and: 'et la',
      privacyLink: 'politique de confidentialité',
      signupButton: 'Créer un compte',
      orContinueWith: 'Ou continuer avec',
      alreadyHaveAccount: 'Déjà un compte?',
      loginLink: 'Se connecter',
      success: 'Compte créé avec succès! Vérifiez votre email.',
    },
    en: {
      title: 'Create an Account',
      subtitle: 'Join thousands of Moroccan investors',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      emailPlaceholder: 'example@email.com',
      passwordPlaceholder: 'Enter your password',
      confirmPlaceholder: 'Confirm your password',
      termsText: 'I agree to the',
      termsLink: 'Terms of Service',
      and: 'and',
      privacyLink: 'Privacy Policy',
      signupButton: 'Create Account',
      orContinueWith: 'Or continue with',
      alreadyHaveAccount: 'Already have an account?',
      loginLink: 'Sign in',
      success: 'Account created successfully! Check your email.',
    },
  };

  const c = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptedTerms) {
      toast.error(language === 'ar' ? 'يرجى الموافقة على الشروط' : language === 'fr' ? 'Veuillez accepter les conditions' : 'Please accept the terms');
      return;
    }
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success(c.success);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary/20 via-background to-accent/20 items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            BlueCedar
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' ? 'منصتك الذكية لتحليل بورصة الدار البيضاء' : language === 'fr' ? 'Votre plateforme intelligente pour analyser la Bourse de Casablanca' : 'Your smart platform to analyze the Casablanca Stock Exchange'}
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-2xl font-bold">BlueCedar</span>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">{c.title}</h1>
            <p className="text-muted-foreground">{c.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">{c.nameLabel}</Label>
              <Input
                id="name"
                type="text"
                placeholder={c.namePlaceholder}
                required
                className="bg-card"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t.auth.email}</Label>
              <Input
                id="email"
                type="email"
                placeholder={c.emailPlaceholder}
                required
                className="bg-card"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t.auth.password}</Label>
              <Input
                id="password"
                type="password"
                placeholder={c.passwordPlaceholder}
                required
                className="bg-card"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">{t.auth.confirmPassword}</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder={c.confirmPlaceholder}
                required
                className="bg-card"
              />
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="terms"
                checked={acceptedTerms}
                onCheckedChange={(checked) => setAcceptedTerms(checked as boolean)}
              />
              <label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed">
                {c.termsText}{' '}
                <Link href="/terms" className="text-primary hover:underline">{c.termsLink}</Link>
                {' '}{c.and}{' '}
                <Link href="/privacy" className="text-primary hover:underline">{c.privacyLink}</Link>
              </label>
            </div>

            <Button type="submit" className="w-full btn-gradient" disabled={loading}>
              {loading ? t.common.loading : c.signupButton}
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">{c.orContinueWith}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="w-full">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </Button>
            <Button variant="outline" className="w-full">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Apple
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            {c.alreadyHaveAccount}{' '}
            <Link href="/login" className="text-primary hover:underline font-medium">{c.loginLink}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
