"use client";

import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function AboutPage() {
  const { language } = useLanguage();

  const content = {
    ar: {
      title: 'من نحن',
      subtitle: 'قصة BlueCedar',
      mission: 'مهمتنا',
      missionText: 'نسعى لجعل التحليل المالي في متناول كل مستثمر مغربي، من المبتدئين إلى المحترفين. نؤمن بأن الوصول إلى البيانات والأدوات المالية الاحترافية يجب أن يكون سهلاً وميسوراً للجميع.',
      vision: 'رؤيتنا',
      visionText: 'أن نصبح المنصة الرائدة لتحليل الأسواق المالية في المغرب وشمال أفريقيا، مع التركيز على الابتكار والجودة وخدمة المستثمرين.',
      values: 'قيمنا',
      valuesList: [
        { title: 'الشفافية', desc: 'نؤمن بالوضوح والصدق في كل ما نقدمه' },
        { title: 'الابتكار', desc: 'نسعى دائماً لتقديم حلول جديدة ومبتكرة' },
        { title: 'الجودة', desc: 'نلتزم بأعلى معايير الجودة في بياناتنا وأدواتنا' },
        { title: 'خدمة العملاء', desc: 'نضع رضا عملائنا في صميم كل قراراتنا' },
      ],
      team: 'فريقنا',
      teamText: 'فريق متنوع من الخبراء في المالية والتكنولوجيا والذكاء الاصطناعي، يعملون معاً لتقديم أفضل تجربة استثمارية.',
    },
    fr: {
      title: 'À propos',
      subtitle: 'L\'histoire de BlueCedar',
      mission: 'Notre mission',
      missionText: 'Rendre l\'analyse financière accessible à chaque investisseur marocain, des débutants aux professionnels. Nous croyons que l\'accès aux données et outils financiers professionnels doit être facile et abordable pour tous.',
      vision: 'Notre vision',
      visionText: 'Devenir la plateforme leader d\'analyse des marchés financiers au Maroc et en Afrique du Nord, en mettant l\'accent sur l\'innovation, la qualité et le service aux investisseurs.',
      values: 'Nos valeurs',
      valuesList: [
        { title: 'Transparence', desc: 'Nous croyons en la clarté et l\'honnêteté' },
        { title: 'Innovation', desc: 'Nous cherchons toujours des solutions nouvelles' },
        { title: 'Qualité', desc: 'Nous nous engageons aux plus hauts standards' },
        { title: 'Service client', desc: 'La satisfaction client est au cœur de nos décisions' },
      ],
      team: 'Notre équipe',
      teamText: 'Une équipe diversifiée d\'experts en finance, technologie et IA, travaillant ensemble pour offrir la meilleure expérience d\'investissement.',
    },
    en: {
      title: 'About Us',
      subtitle: 'The BlueCedar Story',
      mission: 'Our Mission',
      missionText: 'To make financial analysis accessible to every Moroccan investor, from beginners to professionals. We believe that access to professional financial data and tools should be easy and affordable for everyone.',
      vision: 'Our Vision',
      visionText: 'To become the leading platform for financial market analysis in Morocco and North Africa, with a focus on innovation, quality, and investor service.',
      values: 'Our Values',
      valuesList: [
        { title: 'Transparency', desc: 'We believe in clarity and honesty in everything we do' },
        { title: 'Innovation', desc: 'We constantly seek new and innovative solutions' },
        { title: 'Quality', desc: 'We commit to the highest standards in our data and tools' },
        { title: 'Customer Service', desc: 'Customer satisfaction is at the heart of our decisions' },
      ],
      team: 'Our Team',
      teamText: 'A diverse team of experts in finance, technology, and AI, working together to deliver the best investment experience.',
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h1>
          <p className="text-xl text-muted-foreground">{t.subtitle}</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold mb-4">{t.mission}</h2>
              <p className="text-muted-foreground">{t.missionText}</p>
            </div>
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold mb-4">{t.vision}</h2>
              <p className="text-muted-foreground">{t.visionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">{t.values}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {t.valuesList.map((value, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">{t.team}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t.teamText}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
