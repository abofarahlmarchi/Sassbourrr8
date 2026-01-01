"use client";

import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function TermsPage() {
  const { language } = useLanguage();

  const content = {
    ar: {
      title: 'شروط الاستخدام',
      lastUpdated: 'آخر تحديث: 1 يناير 2026',
      sections: [
        {
          title: 'قبول الشروط',
          content: 'باستخدام منصة BlueCedar، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.'
        },
        {
          title: 'وصف الخدمة',
          content: 'BlueCedar هي منصة لتحليل بورصة الدار البيضاء توفر:\n• بيانات السوق والمؤشرات\n• أدوات التحليل الفني والأساسي\n• معلومات صناديق OPCVM\n• تنبيهات وإشعارات مخصصة\n• محتوى تعليمي'
        },
        {
          title: 'حساب المستخدم',
          content: 'يجب أن تكون 18 عاماً أو أكثر لإنشاء حساب. أنت مسؤول عن:\n• الحفاظ على سرية معلومات حسابك\n• جميع الأنشطة التي تحدث تحت حسابك\n• إخطارنا فوراً بأي استخدام غير مصرح به'
        },
        {
          title: 'الاستخدام المقبول',
          content: 'توافق على استخدام المنصة للأغراض القانونية فقط. يُحظر:\n• انتهاك أي قوانين سارية\n• محاولة الوصول غير المصرح به\n• توزيع البرامج الضارة\n• إساءة استخدام الخدمة بأي شكل'
        },
        {
          title: 'إخلاء المسؤولية المالية',
          content: 'المعلومات المقدمة عبر المنصة هي لأغراض إعلامية فقط ولا تشكل نصيحة استثمارية. نحن لسنا مسؤولين عن أي خسائر ناتجة عن قرارات استثمارية تستند إلى معلوماتنا.'
        },
        {
          title: 'الملكية الفكرية',
          content: 'جميع المحتويات والعلامات التجارية والبيانات على المنصة هي ملك لـ BlueCedar أو المرخصين لها. لا يجوز نسخها أو توزيعها دون إذن كتابي.'
        },
        {
          title: 'إنهاء الخدمة',
          content: 'يحق لنا إنهاء أو تعليق حسابك في أي وقت لانتهاك هذه الشروط أو لأي سبب آخر وفقاً لتقديرنا.'
        },
        {
          title: 'التعديلات',
          content: 'نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بالتغييرات المهمة.'
        }
      ]
    },
    fr: {
      title: 'Conditions d\'Utilisation',
      lastUpdated: 'Dernière mise à jour: 1 janvier 2026',
      sections: [
        {
          title: 'Acceptation des conditions',
          content: 'En utilisant la plateforme BlueCedar, vous acceptez ces conditions d\'utilisation. Si vous n\'acceptez pas ces conditions, veuillez ne pas utiliser nos services.'
        },
        {
          title: 'Description du service',
          content: 'BlueCedar est une plateforme d\'analyse de la Bourse de Casablanca offrant:\n• Données de marché et indices\n• Outils d\'analyse technique et fondamentale\n• Informations sur les fonds OPCVM\n• Alertes personnalisées\n• Contenu éducatif'
        },
        {
          title: 'Compte utilisateur',
          content: 'Vous devez avoir 18 ans ou plus pour créer un compte. Vous êtes responsable de:\n• Maintenir la confidentialité de votre compte\n• Toutes les activités sous votre compte\n• Nous notifier de tout accès non autorisé'
        },
        {
          title: 'Utilisation acceptable',
          content: 'Vous acceptez d\'utiliser la plateforme uniquement à des fins légales. Il est interdit de:\n• Violer les lois applicables\n• Tenter un accès non autorisé\n• Distribuer des logiciels malveillants\n• Abuser du service de quelque manière que ce soit'
        },
        {
          title: 'Avertissement financier',
          content: 'Les informations fournies sont à titre informatif uniquement et ne constituent pas un conseil en investissement. Nous ne sommes pas responsables des pertes résultant de décisions d\'investissement.'
        },
        {
          title: 'Propriété intellectuelle',
          content: 'Tout le contenu, les marques et les données sont la propriété de BlueCedar ou de ses concédants. La copie ou distribution sans autorisation est interdite.'
        },
        {
          title: 'Résiliation',
          content: 'Nous pouvons résilier ou suspendre votre compte à tout moment pour violation de ces conditions ou pour toute autre raison.'
        },
        {
          title: 'Modifications',
          content: 'Nous nous réservons le droit de modifier ces conditions à tout moment. Vous serez notifié des changements importants.'
        }
      ]
    },
    en: {
      title: 'Terms of Use',
      lastUpdated: 'Last updated: January 1, 2026',
      sections: [
        {
          title: 'Acceptance of Terms',
          content: 'By using the BlueCedar platform, you agree to be bound by these terms and conditions. If you do not agree to any part of these terms, please do not use our services.'
        },
        {
          title: 'Service Description',
          content: 'BlueCedar is a Casablanca Stock Exchange analysis platform providing:\n• Market data and indices\n• Technical and fundamental analysis tools\n• OPCVM fund information\n• Custom alerts and notifications\n• Educational content'
        },
        {
          title: 'User Account',
          content: 'You must be 18 years or older to create an account. You are responsible for:\n• Maintaining the confidentiality of your account\n• All activities occurring under your account\n• Notifying us immediately of any unauthorized use'
        },
        {
          title: 'Acceptable Use',
          content: 'You agree to use the platform for lawful purposes only. The following is prohibited:\n• Violating any applicable laws\n• Attempting unauthorized access\n• Distributing malicious software\n• Misusing the service in any way'
        },
        {
          title: 'Financial Disclaimer',
          content: 'Information provided through the platform is for informational purposes only and does not constitute investment advice. We are not liable for any losses resulting from investment decisions based on our information.'
        },
        {
          title: 'Intellectual Property',
          content: 'All content, trademarks, and data on the platform are the property of BlueCedar or its licensors. Copying or distribution without written permission is prohibited.'
        },
        {
          title: 'Termination',
          content: 'We reserve the right to terminate or suspend your account at any time for violation of these terms or for any other reason at our discretion.'
        },
        {
          title: 'Modifications',
          content: 'We reserve the right to modify these terms at any time. You will be notified of significant changes.'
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
