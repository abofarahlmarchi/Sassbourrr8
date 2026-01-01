"use client";

import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function RiskDisclaimerPage() {
  const { language } = useLanguage();

  const content = {
    ar: {
      title: 'إخلاء المسؤولية عن المخاطر',
      lastUpdated: 'آخر تحديث: 1 يناير 2026',
      importantNotice: 'تنبيه مهم',
      importantNoticeText: 'يرجى قراءة هذا الإخلاء بعناية قبل استخدام منصة BlueCedar أو اتخاذ أي قرارات استثمارية.',
      sections: [
        {
          title: 'مخاطر الاستثمار',
          content: 'الاستثمار في سوق الأوراق المالية ينطوي على مخاطر كبيرة بما في ذلك:\n• خطر فقدان رأس المال بالكامل\n• تقلبات الأسعار غير المتوقعة\n• مخاطر السيولة\n• مخاطر السوق العامة\n• مخاطر القطاع المحدد'
        },
        {
          title: 'لا نقدم نصائح استثمارية',
          content: 'BlueCedar هي منصة معلوماتية وتحليلية فقط. نحن:\n• لا نقدم نصائح استثمارية شخصية\n• لا نوصي بشراء أو بيع أي أوراق مالية\n• لا نضمن دقة أو اكتمال المعلومات\n• لا نتحمل مسؤولية قراراتك الاستثمارية'
        },
        {
          title: 'الأداء السابق',
          content: 'الأداء السابق لأي ورقة مالية أو صندوق استثماري لا يضمن الأداء المستقبلي. البيانات التاريخية المعروضة هي لأغراض إعلامية فقط ولا ينبغي اعتبارها مؤشراً على العوائد المستقبلية.'
        },
        {
          title: 'دقة البيانات',
          content: 'على الرغم من جهودنا لتوفير بيانات دقيقة ومحدثة:\n• قد تحتوي البيانات على أخطاء أو تأخيرات\n• نحن لسنا مسؤولين عن أي أخطاء في البيانات\n• يجب التحقق من المعلومات من مصادر رسمية قبل اتخاذ القرارات'
        },
        {
          title: 'استشر المختصين',
          content: 'قبل اتخاذ أي قرار استثماري، ننصح بشدة باستشارة:\n• مستشار مالي مرخص\n• مستشار ضريبي\n• مستشار قانوني\n\nيجب أن تتوافق قراراتك الاستثمارية مع أهدافك المالية ومستوى تحملك للمخاطر.'
        },
        {
          title: 'حدود المسؤولية',
          content: 'لن تكون BlueCedar أو موظفوها أو شركاؤها مسؤولين عن:\n• أي خسائر مالية ناتجة عن استخدام المنصة\n• القرارات المتخذة بناءً على معلوماتنا\n• انقطاع الخدمة أو أخطاء النظام\n• أي أضرار مباشرة أو غير مباشرة'
        }
      ],
      acknowledgment: 'بمتابعة استخدام BlueCedar، أنت تقر بأنك قرأت وفهمت هذا الإخلاء من المسؤولية وتوافق على تحمل المسؤولية الكاملة عن قراراتك الاستثمارية.'
    },
    fr: {
      title: 'Avertissement sur les Risques',
      lastUpdated: 'Dernière mise à jour: 1 janvier 2026',
      importantNotice: 'Avis Important',
      importantNoticeText: 'Veuillez lire attentivement cet avertissement avant d\'utiliser BlueCedar ou de prendre des décisions d\'investissement.',
      sections: [
        {
          title: 'Risques d\'investissement',
          content: 'Investir dans les marchés financiers comporte des risques significatifs:\n• Risque de perte totale du capital\n• Volatilité des prix imprévisible\n• Risques de liquidité\n• Risques de marché généraux\n• Risques sectoriels spécifiques'
        },
        {
          title: 'Pas de conseil en investissement',
          content: 'BlueCedar est uniquement une plateforme d\'information et d\'analyse. Nous:\n• Ne fournissons pas de conseils personnalisés\n• Ne recommandons pas l\'achat ou la vente\n• Ne garantissons pas l\'exactitude des informations\n• Ne sommes pas responsables de vos décisions'
        },
        {
          title: 'Performance passée',
          content: 'Les performances passées ne garantissent pas les performances futures. Les données historiques sont uniquement à titre informatif.'
        },
        {
          title: 'Exactitude des données',
          content: 'Malgré nos efforts:\n• Les données peuvent contenir des erreurs ou des retards\n• Nous ne sommes pas responsables des erreurs\n• Vérifiez les informations auprès des sources officielles'
        },
        {
          title: 'Consultez des professionnels',
          content: 'Avant toute décision d\'investissement, consultez:\n• Un conseiller financier agréé\n• Un conseiller fiscal\n• Un conseiller juridique'
        },
        {
          title: 'Limitation de responsabilité',
          content: 'BlueCedar n\'est pas responsable de:\n• Pertes financières résultant de l\'utilisation\n• Décisions basées sur nos informations\n• Interruptions de service\n• Dommages directs ou indirects'
        }
      ],
      acknowledgment: 'En continuant à utiliser BlueCedar, vous reconnaissez avoir lu et compris cet avertissement et acceptez d\'assumer l\'entière responsabilité de vos décisions d\'investissement.'
    },
    en: {
      title: 'Risk Disclaimer',
      lastUpdated: 'Last updated: January 1, 2026',
      importantNotice: 'Important Notice',
      importantNoticeText: 'Please read this disclaimer carefully before using BlueCedar or making any investment decisions.',
      sections: [
        {
          title: 'Investment Risks',
          content: 'Investing in the stock market involves significant risks including:\n• Risk of total capital loss\n• Unpredictable price volatility\n• Liquidity risks\n• General market risks\n• Sector-specific risks'
        },
        {
          title: 'No Investment Advice',
          content: 'BlueCedar is an informational and analytical platform only. We:\n• Do not provide personalized investment advice\n• Do not recommend buying or selling any securities\n• Do not guarantee the accuracy or completeness of information\n• Are not responsible for your investment decisions'
        },
        {
          title: 'Past Performance',
          content: 'Past performance of any security or investment fund does not guarantee future performance. Historical data displayed is for informational purposes only and should not be considered an indicator of future returns.'
        },
        {
          title: 'Data Accuracy',
          content: 'Despite our efforts to provide accurate and up-to-date data:\n• Data may contain errors or delays\n• We are not responsible for any data errors\n• Information should be verified from official sources before making decisions'
        },
        {
          title: 'Consult Professionals',
          content: 'Before making any investment decision, we strongly recommend consulting:\n• A licensed financial advisor\n• A tax advisor\n• A legal advisor\n\nYour investment decisions should align with your financial goals and risk tolerance.'
        },
        {
          title: 'Limitation of Liability',
          content: 'BlueCedar, its employees, or partners shall not be liable for:\n• Any financial losses resulting from platform use\n• Decisions made based on our information\n• Service interruptions or system errors\n• Any direct or indirect damages'
        }
      ],
      acknowledgment: 'By continuing to use BlueCedar, you acknowledge that you have read and understood this disclaimer and agree to assume full responsibility for your investment decisions.'
    }
  };

  const c = content[language];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="pt-32 pb-16 bg-gradient-to-b from-destructive/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{c.title}</h1>
          <p className="text-muted-foreground">{c.lastUpdated}</p>
        </div>
      </section>

      {/* Important Notice Banner */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-destructive/10 border border-destructive/30 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-destructive/20 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h2 className="font-bold text-destructive mb-2">{c.importantNotice}</h2>
                <p className="text-sm text-muted-foreground">{c.importantNoticeText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            {c.sections.map((section, idx) => (
              <div key={idx} className="glass-card p-8">
                <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                <p className="text-muted-foreground whitespace-pre-line">{section.content}</p>
              </div>
            ))}

            {/* Acknowledgment */}
            <div className="bg-card/50 border border-border rounded-xl p-6 text-center">
              <p className="text-sm text-muted-foreground">{c.acknowledgment}</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
