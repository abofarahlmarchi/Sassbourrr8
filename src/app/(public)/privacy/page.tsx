"use client";

import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function PrivacyPage() {
  const { language } = useLanguage();

  const content = {
    ar: {
      title: 'سياسة الخصوصية',
      lastUpdated: 'آخر تحديث: 1 يناير 2026',
      sections: [
        {
          title: 'مقدمة',
          content: 'نحن في BlueCedar نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح سياسة الخصوصية هذه كيفية جمعنا واستخدامنا وحمايتنا لمعلوماتك عند استخدام منصتنا.'
        },
        {
          title: 'المعلومات التي نجمعها',
          content: 'نجمع أنواعاً مختلفة من المعلومات بما في ذلك:\n• معلومات الحساب (الاسم، البريد الإلكتروني، كلمة المرور)\n• بيانات الاستخدام (الصفحات التي تزورها، الميزات التي تستخدمها)\n• معلومات الجهاز (نوع المتصفح، عنوان IP)\n• تفضيلات المستخدم (اللغة، الإعدادات)'
        },
        {
          title: 'كيف نستخدم معلوماتك',
          content: 'نستخدم معلوماتك لـ:\n• تقديم وتحسين خدماتنا\n• تخصيص تجربتك\n• إرسال التحديثات والإشعارات المهمة\n• تحليل استخدام المنصة لتحسين الأداء\n• ضمان أمان المنصة'
        },
        {
          title: 'مشاركة المعلومات',
          content: 'لا نبيع معلوماتك الشخصية. قد نشارك بياناتك مع:\n• مقدمي الخدمات الذين يساعدوننا في تشغيل المنصة\n• السلطات القانونية عند الطلب القانوني\n• شركاء الأعمال بموافقتك'
        },
        {
          title: 'حماية البيانات',
          content: 'نتخذ إجراءات أمنية قوية لحماية بياناتك بما في ذلك التشفير، جدران الحماية، والمراقبة المستمرة.'
        },
        {
          title: 'حقوقك',
          content: 'لديك الحق في:\n• الوصول إلى بياناتك\n• تصحيح معلوماتك\n• حذف حسابك\n• الاعتراض على معالجة بياناتك\n• نقل بياناتك'
        },
        {
          title: 'اتصل بنا',
          content: 'لأي استفسارات حول سياسة الخصوصية، تواصل معنا على: privacy@bluecedar.ma'
        }
      ]
    },
    fr: {
      title: 'Politique de Confidentialité',
      lastUpdated: 'Dernière mise à jour: 1 janvier 2026',
      sections: [
        {
          title: 'Introduction',
          content: 'Chez BlueCedar, nous respectons votre vie privée et nous nous engageons à protéger vos données personnelles. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations.'
        },
        {
          title: 'Informations que nous collectons',
          content: 'Nous collectons différents types d\'informations:\n• Informations de compte (nom, email, mot de passe)\n• Données d\'utilisation (pages visitées, fonctionnalités utilisées)\n• Informations sur l\'appareil (type de navigateur, adresse IP)\n• Préférences utilisateur (langue, paramètres)'
        },
        {
          title: 'Comment nous utilisons vos informations',
          content: 'Nous utilisons vos informations pour:\n• Fournir et améliorer nos services\n• Personnaliser votre expérience\n• Envoyer des mises à jour importantes\n• Analyser l\'utilisation de la plateforme\n• Assurer la sécurité'
        },
        {
          title: 'Partage des informations',
          content: 'Nous ne vendons pas vos informations. Nous pouvons partager vos données avec:\n• Les prestataires de services\n• Les autorités légales sur demande\n• Les partenaires commerciaux avec votre consentement'
        },
        {
          title: 'Protection des données',
          content: 'Nous prenons des mesures de sécurité robustes incluant le cryptage, les pare-feu et la surveillance continue.'
        },
        {
          title: 'Vos droits',
          content: 'Vous avez le droit de:\n• Accéder à vos données\n• Corriger vos informations\n• Supprimer votre compte\n• Vous opposer au traitement\n• Transférer vos données'
        },
        {
          title: 'Nous contacter',
          content: 'Pour toute question sur notre politique de confidentialité: privacy@bluecedar.ma'
        }
      ]
    },
    en: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: January 1, 2026',
      sections: [
        {
          title: 'Introduction',
          content: 'At BlueCedar, we respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and protect your information when using our platform.'
        },
        {
          title: 'Information We Collect',
          content: 'We collect various types of information including:\n• Account information (name, email, password)\n• Usage data (pages visited, features used)\n• Device information (browser type, IP address)\n• User preferences (language, settings)'
        },
        {
          title: 'How We Use Your Information',
          content: 'We use your information to:\n• Provide and improve our services\n• Personalize your experience\n• Send important updates and notifications\n• Analyze platform usage to improve performance\n• Ensure platform security'
        },
        {
          title: 'Information Sharing',
          content: 'We do not sell your personal information. We may share your data with:\n• Service providers who help operate our platform\n• Legal authorities when legally required\n• Business partners with your consent'
        },
        {
          title: 'Data Protection',
          content: 'We implement robust security measures to protect your data including encryption, firewalls, and continuous monitoring.'
        },
        {
          title: 'Your Rights',
          content: 'You have the right to:\n• Access your data\n• Correct your information\n• Delete your account\n• Object to data processing\n• Port your data'
        },
        {
          title: 'Contact Us',
          content: 'For any questions about our privacy policy, contact us at: privacy@bluecedar.ma'
        }
      ]
    }
  };

  const c = content[language];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{c.title}</h1>
          <p className="text-muted-foreground">{c.lastUpdated}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            {c.sections.map((section, idx) => (
              <div key={idx} className="glass-card p-8">
                <h2 className="text-xl font-bold mb-4">{section.title}</h2>
                <p className="text-muted-foreground whitespace-pre-line">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
