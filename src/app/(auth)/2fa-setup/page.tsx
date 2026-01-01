"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function TwoFactorSetupPage() {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'setup' | 'verify'>('setup');
  const [code, setCode] = useState('');

  const content = {
    ar: {
      title: 'إعداد المصادقة الثنائية',
      subtitle: 'أضف طبقة حماية إضافية لحسابك',
      step1Title: 'الخطوة 1: تحميل التطبيق',
      step1Desc: 'قم بتحميل تطبيق Google Authenticator أو أي تطبيق مصادقة آخر على هاتفك.',
      step2Title: 'الخطوة 2: مسح الرمز',
      step2Desc: 'امسح رمز QR باستخدام تطبيق المصادقة.',
      step3Title: 'الخطوة 3: إدخال الرمز',
      step3Desc: 'أدخل الرمز المكون من 6 أرقام من التطبيق.',
      manualKey: 'أو أدخل المفتاح يدوياً:',
      continueButton: 'متابعة',
      verifyButton: 'تأكيد',
      backupCodesTitle: 'احفظ رموز النسخ الاحتياطي',
      backupCodesDesc: 'احتفظ بهذه الرموز في مكان آمن. يمكنك استخدامها إذا فقدت الوصول لتطبيق المصادقة.',
      skipButton: 'تخطي الآن',
      doneButton: 'تم',
      success: 'تم تفعيل المصادقة الثنائية بنجاح!',
      codePlaceholder: 'أدخل الرمز المكون من 6 أرقام',
    },
    fr: {
      title: 'Configuration 2FA',
      subtitle: 'Ajoutez une couche de sécurité supplémentaire',
      step1Title: 'Étape 1: Télécharger l\'app',
      step1Desc: 'Téléchargez Google Authenticator ou une autre app d\'authentification.',
      step2Title: 'Étape 2: Scanner le code',
      step2Desc: 'Scannez le code QR avec votre app d\'authentification.',
      step3Title: 'Étape 3: Entrer le code',
      step3Desc: 'Entrez le code à 6 chiffres de l\'app.',
      manualKey: 'Ou entrez la clé manuellement:',
      continueButton: 'Continuer',
      verifyButton: 'Vérifier',
      backupCodesTitle: 'Sauvegardez vos codes de secours',
      backupCodesDesc: 'Gardez ces codes en lieu sûr. Utilisez-les si vous perdez l\'accès à votre app.',
      skipButton: 'Ignorer pour l\'instant',
      doneButton: 'Terminé',
      success: '2FA activé avec succès!',
      codePlaceholder: 'Entrez le code à 6 chiffres',
    },
    en: {
      title: 'Two-Factor Authentication Setup',
      subtitle: 'Add an extra layer of security to your account',
      step1Title: 'Step 1: Download App',
      step1Desc: 'Download Google Authenticator or another authenticator app on your phone.',
      step2Title: 'Step 2: Scan Code',
      step2Desc: 'Scan the QR code with your authenticator app.',
      step3Title: 'Step 3: Enter Code',
      step3Desc: 'Enter the 6-digit code from the app.',
      manualKey: 'Or enter the key manually:',
      continueButton: 'Continue',
      verifyButton: 'Verify',
      backupCodesTitle: 'Save Your Backup Codes',
      backupCodesDesc: 'Keep these codes safe. Use them if you lose access to your authenticator app.',
      skipButton: 'Skip for now',
      doneButton: 'Done',
      success: '2FA enabled successfully!',
      codePlaceholder: 'Enter 6-digit code',
    },
  };

  const c = content[language];
  const mockSecretKey = 'JBSWY3DPEHPK3PXP';
  const mockBackupCodes = ['ABC12345', 'DEF67890', 'GHI11121', 'JKL31415', 'MNO16171'];

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success(c.success);
    setStep('verify');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="w-full max-w-lg">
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
          {step === 'setup' ? (
            <>
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h1 className="text-2xl font-bold mb-2">{c.title}</h1>
                <p className="text-muted-foreground text-sm">{c.subtitle}</p>
              </div>

              {/* Steps */}
              <div className="space-y-6 mb-8">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">1</div>
                  <div>
                    <h3 className="font-semibold">{c.step1Title}</h3>
                    <p className="text-sm text-muted-foreground">{c.step1Desc}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">2</div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-3">{c.step2Title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{c.step2Desc}</p>

                    {/* Mock QR Code */}
                    <div className="bg-white p-4 rounded-xl w-40 h-40 mx-auto mb-4 flex items-center justify-center">
                      <div className="grid grid-cols-5 gap-1">
                        {Array.from({ length: 25 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-5 h-5 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-1">{c.manualKey}</p>
                      <code className="text-sm bg-card px-3 py-1 rounded font-mono">{mockSecretKey}</code>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">3</div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{c.step3Title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{c.step3Desc}</p>

                    <form onSubmit={handleVerify}>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="code">{language === 'ar' ? 'رمز التحقق' : language === 'fr' ? 'Code de vérification' : 'Verification Code'}</Label>
                          <Input
                            id="code"
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            placeholder={c.codePlaceholder}
                            value={code}
                            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                            className="bg-background text-center text-2xl tracking-widest font-mono"
                          />
                        </div>
                        <Button type="submit" className="w-full btn-gradient" disabled={loading || code.length !== 6}>
                          {loading ? t.common.loading : c.verifyButton}
                        </Button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
                  {c.skipButton}
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold mb-2">{c.backupCodesTitle}</h2>
                <p className="text-muted-foreground text-sm">{c.backupCodesDesc}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {mockBackupCodes.map((backupCode, idx) => (
                  <div key={idx} className="bg-card border border-border rounded-lg p-3 text-center font-mono text-sm">
                    {backupCode}
                  </div>
                ))}
              </div>

              <Link href="/dashboard">
                <Button className="w-full btn-gradient">{c.doneButton}</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
