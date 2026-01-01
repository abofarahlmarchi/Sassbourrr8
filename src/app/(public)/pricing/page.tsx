"use client";

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { pricingPlans } from '@/lib/data';

export default function PricingPage() {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.pricing.title}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.pricing.subtitle}
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className={`pricing-card ${plan.recommended ? 'featured scale-105' : ''}`}
              >
                {plan.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                    {language === 'ar' ? 'الأكثر شعبية' : language === 'fr' ? 'Plus populaire' : 'Most Popular'}
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name[language]}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold financial-number">
                      {plan.price === 0 ? (language === 'ar' ? 'مجاني' : language === 'fr' ? 'Gratuit' : 'Free') : `${plan.price}`}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-muted-foreground">MAD{t.pricing.perMonth}</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features[language].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm">
                      <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/signup" className="block">
                  <Button
                    className={`w-full ${plan.recommended ? 'btn-gradient' : ''}`}
                    variant={plan.recommended ? 'default' : 'outline'}
                  >
                    {plan.price === 0 ? t.pricing.startFree : plan.id === 'enterprise' ? t.pricing.contact : t.pricing.upgrade}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">
            {language === 'ar' ? 'الأسئلة الشائعة' : language === 'fr' ? 'Questions fréquentes' : 'Frequently Asked Questions'}
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: { ar: 'هل يمكنني تغيير خطتي لاحقاً؟', fr: 'Puis-je changer de forfait plus tard?', en: 'Can I change my plan later?' },
                a: { ar: 'نعم، يمكنك الترقية أو التخفيض في أي وقت. التغييرات تصبح سارية في دورة الفوترة التالية.', fr: 'Oui, vous pouvez upgrader ou downgrader à tout moment. Les changements prennent effet au prochain cycle de facturation.', en: 'Yes, you can upgrade or downgrade at any time. Changes take effect in your next billing cycle.' },
              },
              {
                q: { ar: 'ما هي طرق الدفع المقبولة؟', fr: 'Quels modes de paiement acceptez-vous?', en: 'What payment methods do you accept?' },
                a: { ar: 'نقبل البطاقات البنكية (Visa, Mastercard) والتحويل البنكي.', fr: 'Nous acceptons les cartes bancaires (Visa, Mastercard) et les virements bancaires.', en: 'We accept credit cards (Visa, Mastercard) and bank transfers.' },
              },
              {
                q: { ar: 'هل هناك فترة تجريبية؟', fr: 'Y a-t-il une période d\'essai?', en: 'Is there a free trial?' },
                a: { ar: 'الخطة المجانية متاحة إلى الأبد. للخطط المدفوعة، نقدم ضمان استرداد لمدة 14 يوماً.', fr: 'Le forfait gratuit est disponible pour toujours. Pour les forfaits payants, nous offrons une garantie de remboursement de 14 jours.', en: 'The free plan is available forever. For paid plans, we offer a 14-day money-back guarantee.' },
              },
            ].map((faq, idx) => (
              <div key={idx} className="glass-card p-6">
                <h3 className="font-semibold mb-2">{faq.q[language]}</h3>
                <p className="text-muted-foreground text-sm">{faq.a[language]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
