"use client";

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function ContactPage() {
  const { language, t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const content = {
    ar: {
      title: 'تواصل معنا',
      subtitle: 'نحن هنا للمساعدة',
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      subject: 'الموضوع',
      message: 'رسالتك',
      send: 'إرسال الرسالة',
      success: 'تم إرسال رسالتك بنجاح!',
      info: 'معلومات التواصل',
      address: 'العنوان',
      addressValue: 'الدار البيضاء، المغرب',
      phone: 'الهاتف',
      hours: 'ساعات العمل',
      hoursValue: 'الاثنين - الجمعة: 9:00 - 18:00',
    },
    fr: {
      title: 'Contactez-nous',
      subtitle: 'Nous sommes là pour vous aider',
      name: 'Nom complet',
      email: 'Email',
      subject: 'Sujet',
      message: 'Votre message',
      send: 'Envoyer',
      success: 'Votre message a été envoyé avec succès!',
      info: 'Informations de contact',
      address: 'Adresse',
      addressValue: 'Casablanca, Maroc',
      phone: 'Téléphone',
      hours: 'Heures d\'ouverture',
      hoursValue: 'Lundi - Vendredi: 9h00 - 18h00',
    },
    en: {
      title: 'Contact Us',
      subtitle: 'We\'re here to help',
      name: 'Full Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Your Message',
      send: 'Send Message',
      success: 'Your message has been sent successfully!',
      info: 'Contact Information',
      address: 'Address',
      addressValue: 'Casablanca, Morocco',
      phone: 'Phone',
      hours: 'Business Hours',
      hoursValue: 'Monday - Friday: 9:00 AM - 6:00 PM',
    },
  };

  const c = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success(c.success);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{c.title}</h1>
          <p className="text-xl text-muted-foreground">{c.subtitle}</p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <div className="glass-card p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{c.name}</Label>
                  <Input id="name" required className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{c.email}</Label>
                  <Input id="email" type="email" required className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">{c.subject}</Label>
                  <Input id="subject" required className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">{c.message}</Label>
                  <Textarea id="message" rows={5} required className="bg-background resize-none" />
                </div>
                <Button type="submit" className="w-full btn-gradient" disabled={loading}>
                  {loading ? t.common.loading : c.send}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-2xl font-bold">{c.info}</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">{c.address}</h3>
                    <p className="text-muted-foreground">{c.addressValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">{c.email}</h3>
                    <p className="text-muted-foreground">contact@bluecedar.ma</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">{c.phone}</h3>
                    <p className="text-muted-foreground">+212 5XX-XXXXXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">{c.hours}</h3>
                    <p className="text-muted-foreground">{c.hoursValue}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
