"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function VerifyEmailPage() {
  const { language } = useLanguage();
  const [resending, setResending] = useState(false);

  const content = {
    ar: {
      title: 'تحقق من بريدك الإلكتروني',
      subtitle: 'لقد أرسلنا رسالة تأكيد إلى بريدك الإلكتروني',
      instruction: 'انقر على الرابط في الرسالة لتفعيل حسابك. إذا لم تجد الرسالة، تحقق من مجلد الرسائل غير المرغوب فيها.',
      resendButton: 'إعادة إرسال الرسالة',
      backToLogin: 'العودة لتسجيل الدخول',
      resendSuccess: 'تم إعادة إرسال الرسالة بنجاح!',
      checkSpam: 'تحقق من مجلد الرسائل غير المرغوب فيها',
    },
    fr: {
      title: 'Vérifiez votre email',
      subtitle: 'Nous avons envoyé un email de confirmation',
      instruction: 'Cliquez sur le lien dans l\'email pour activer votre compte. Si vous ne trouvez pas l\'email, vérifiez votre dossier spam.',
      resendButton: 'Renvoyer l\'email',
      backToLogin: 'Retour à la connexion',
      resendSuccess: 'Email renvoyé avec succès!',
      checkSpam: 'Vérifiez votre dossier spam',
    },
    en: {
      title: 'Verify Your Email',
      subtitle: 'We\'ve sent a confirmation email to your inbox',
      instruction: 'Click the link in the email to activate your account. If you don\'t see it, check your spam folder.',
      resendButton: 'Resend Email',
      backToLogin: 'Back to Login',
      resendSuccess: 'Email resent successfully!',
      checkSpam: 'Check your spam folder',
    },
  };

  const c = content[language];

  const handleResend = async () => {
    setResending(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success(c.resendSuccess);
    setResending(false);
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

        <div className="glass-card p-8 text-center">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold mb-2">{c.title}</h1>
          <p className="text-primary font-medium mb-4">{c.subtitle}</p>
          <p className="text-muted-foreground text-sm mb-8">{c.instruction}</p>

          <div className="space-y-4">
            <Button
              onClick={handleResend}
              variant="outline"
              className="w-full"
              disabled={resending}
            >
              {resending ? (
                <svg className="w-5 h-5 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              )}
              {c.resendButton}
            </Button>

            <div className="flex items-center gap-2 justify-center text-sm text-muted-foreground">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {c.checkSpam}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border">
            <Link href="/login" className="text-sm text-primary hover:underline">
              {c.backToLogin}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
