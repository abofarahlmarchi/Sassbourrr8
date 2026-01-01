"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ForgotPasswordPage() {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const content = {
    ar: {
      title: 'نسيت كلمة المرور؟',
      subtitle: 'أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور',
      emailPlaceholder: 'example@email.com',
      sendButton: 'إرسال رابط إعادة التعيين',
      backToLogin: 'العودة لتسجيل الدخول',
      successTitle: 'تحقق من بريدك الإلكتروني',
      successMessage: 'إذا كان هناك حساب مرتبط بهذا البريد، ستتلقى رابطاً لإعادة تعيين كلمة المرور.',
      tryAgain: 'إعادة الإرسال',
    },
    fr: {
      title: 'Mot de passe oublié?',
      subtitle: 'Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe',
      emailPlaceholder: 'example@email.com',
      sendButton: 'Envoyer le lien',
      backToLogin: 'Retour à la connexion',
      successTitle: 'Vérifiez votre email',
      successMessage: 'Si un compte est associé à cet email, vous recevrez un lien pour réinitialiser votre mot de passe.',
      tryAgain: 'Renvoyer',
    },
    en: {
      title: 'Forgot Password?',
      subtitle: 'Enter your email and we\'ll send you a link to reset your password',
      emailPlaceholder: 'example@email.com',
      sendButton: 'Send Reset Link',
      backToLogin: 'Back to Login',
      successTitle: 'Check Your Email',
      successMessage: 'If an account is associated with this email, you\'ll receive a password reset link.',
      tryAgain: 'Resend',
    },
  };

  const c = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setEmailSent(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-2xl font-bold">BlueCedar</span>
          </Link>
        </div>

        <div className="glass-card p-8">
          {!emailSent ? (
            <>
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <h1 className="text-2xl font-bold mb-2">{c.title}</h1>
                <p className="text-muted-foreground text-sm">{c.subtitle}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">{t.auth.email}</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={c.emailPlaceholder}
                    required
                    className="bg-background"
                  />
                </div>

                <Button type="submit" className="w-full btn-gradient" disabled={loading}>
                  {loading ? t.common.loading : c.sendButton}
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold mb-2">{c.successTitle}</h2>
              <p className="text-muted-foreground text-sm mb-6">{c.successMessage}</p>
              <Button variant="outline" onClick={() => setEmailSent(false)} className="w-full">
                {c.tryAgain}
              </Button>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/login" className="text-sm text-primary hover:underline">
              {c.backToLogin}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
