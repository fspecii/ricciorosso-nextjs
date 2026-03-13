'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Home as HomeIcon, Activity, UserPlus, Phone, Star, CheckCircle, Shield, Clock } from 'lucide-react';
import { AIImage } from '@/components/AIImage';

export default function Home() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <div className="animate-fade-in font-sans">
      {/* High-Impact Hero Section */}
      <section className="relative min-h-[90vh] lg:h-screen flex items-center overflow-hidden">
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <AIImage
            imageKey="home-hero-v3-real"
            prompt="Close up emotion shot, an Italian female nurse (40s) gently holding the wrinkled hands of an elderly woman, eye contact, genuine warm smile, natural window light hitting faces, highly detailed skin texture, cozy home background, depth of field."
            alt="Assistenza Domiciliare RiccioRosso"
            className="w-full h-full object-cover"
            aspectRatio="h-full"
          />
          {/* Professional Gradient Overlay - Enhanced for large screens */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/75 via-50% to-gray-900/30 lg:via-gray-900/70 lg:to-transparent z-10"></div>
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 lg:px-8 xl:px-12 relative z-20 w-full">
          <div className="max-w-4xl lg:max-w-5xl xl:max-w-6xl animate-slide-up pl-0 md:pl-8 lg:pl-12 border-l-4 border-brand-red/0 md:border-brand-red py-4">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-6 shadow-lg tracking-wide uppercase">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Operativi a Perugia e comuni limitrofi
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-serif font-bold mb-6 lg:mb-8 leading-[1.1] text-white drop-shadow-2xl">
              RiccioRosso: <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-400">la cura che meriti</span>
            </h1>

            <p className="text-xl md:text-2xl lg:text-3xl mb-10 lg:mb-12 text-gray-200 leading-relaxed font-light max-w-2xl lg:max-w-3xl xl:max-w-4xl drop-shadow-md border-l-4 border-brand-red pl-6 md:border-0 md:pl-0">
              Il tuo partner di fiducia per servizi di assistenza qualificata, a domicilio e in struttura. Offriamo professionalità, empatia e supporto personalizzato per garantire benessere e serenità a ogni persona assistita.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 lg:gap-6">
              <Link href="/servizi" className="group bg-brand-red hover:bg-red-700 text-white px-8 lg:px-10 py-5 lg:py-6 rounded-full font-bold text-lg lg:text-xl text-center transition-all shadow-[0_10px_20px_rgba(198,40,40,0.4)] hover:shadow-[0_15px_30px_rgba(198,40,40,0.6)] flex items-center justify-center gap-3 transform hover:-translate-y-1">
                I Nostri Servizi
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="tel:0758507617" className="group bg-white hover:bg-gray-100 text-gray-900 px-8 lg:px-10 py-5 lg:py-6 rounded-full font-bold text-lg lg:text-xl text-center transition-all shadow-xl flex items-center justify-center gap-3 transform hover:-translate-y-1">
                <Phone size={24} className="text-brand-red group-hover:rotate-12 transition-transform" />
                0758507617
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">RiccioRosso: la cura che meriti</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Benvenuti in RiccioRosso Soc. Coop. Soc., il vostro partner di fiducia per servizi di assistenza qualificata a domicilio e in struttura a Perugia e nei comuni limitrofi. Ci impegniamo ogni giorno a offrire professionalità, empatia e supporto personalizzato ad anziani, persone malate e persone con disabilità. Il nostro obiettivo è garantire cura, serenità e benessere, mettendo sempre la persona al centro. Scoprite come possiamo aiutarvi a migliorare la qualità della vita vostra e dei vostri cari.
            </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">Servizi dedicati al vostro benessere</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Offriamo una gamma completa di servizi socio-sanitari e assistenziali, pensati per rispondere con professionalità e sensibilità a ogni esigenza. Il nostro team di esperti è pronto a fornire supporto qualificato e umano.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <Link href="/servizi" className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 group overflow-hidden border border-gray-100 h-full flex flex-col">
              <div className="h-56 overflow-hidden relative shrink-0">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
                <AIImage
                  imageKey="home-service-care-real"
                  prompt="Candid shot of a caregiver pouring tea for an elderly lady in a kitchen, warm steam rising, natural lighting, highly detailed hands and faces, realistic everyday life scene."
                  alt="Assistenza Domiciliare"
                  className="group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-brand-red text-white p-3 rounded-xl shadow-lg mb-4 flex items-center justify-center">
                  <HomeIcon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-brand-red transition-colors">Assistenza domiciliare qualificata</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                  Dalle badanti per assistenza quotidiana, al supporto nelle attività igienico-sanitarie e nella gestione della casa. Offriamo presenza costante e un aiuto concreto per garantire serenità e autonomia a domicilio.
                </p>
              </div>
            </Link>

             {/* Service 2 */}
             <Link href="/servizi" className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 group overflow-hidden border border-gray-100 h-full flex flex-col">
              <div className="h-56 overflow-hidden relative shrink-0">
                 <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
                <AIImage
                  imageKey="home-service-nurse-real"
                  prompt="Close up of a nurse checking blood pressure, focus on the medical device and the patient's arm, shallow depth of field, professional medical setting at home, photorealistic."
                  alt="Infermieri a domicilio"
                  className="group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                 <div className="w-12 h-12 bg-brand-red text-white p-3 rounded-xl shadow-lg mb-4 flex items-center justify-center">
                  <Activity size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-brand-red transition-colors">Operatori sanitari e infermieri a domicilio</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                  Il nostro team di OSS e infermieri qualificati fornisce cure mediche, monitoraggio dello stato di salute, somministrazione terapie e supporto specialistico direttamente a casa vostra, con professionalità e rispetto.
                </p>
              </div>
            </Link>

            {/* Service 3 */}
            <Link href="/servizi" className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 group overflow-hidden border border-gray-100 h-full flex flex-col">
              <div className="h-56 overflow-hidden relative shrink-0">
                 <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
                <AIImage
                  imageKey="home-service-physio-real"
                  prompt="Physiotherapist hands helping a patient with arm movement, close up detail on the interaction, natural light, professional care, authentic rehabilitation scene."
                  alt="Fisioterapia"
                  className="group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-brand-red text-white p-3 rounded-xl shadow-lg mb-4 flex items-center justify-center">
                  <UserPlus size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-brand-red transition-colors">Fisioterapia personalizzata a domicilio</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                  Recuperare la mobilità e migliorare la qualità della vita con i nostri fisioterapisti qualificati. Programmi di riabilitazione personalizzati, comodamente a domicilio, per anziani, malati e disabili.
                </p>
              </div>
            </Link>

             {/* Service 4 */}
             <Link href="/servizi" className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 group overflow-hidden border border-gray-100 h-full flex flex-col">
              <div className="h-56 overflow-hidden relative shrink-0">
                 <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors z-10"></div>
                <AIImage
                  imageKey="home-service-hospital-real"
                  prompt="A caring hand holding a patient's hand on a hospital bed sheet, emotional support, soft light, close up macro shot, blurred hospital background, high quality."
                  alt="Supporto in ospedale"
                  className="group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="w-12 h-12 bg-brand-red text-white p-3 rounded-xl shadow-lg mb-4 flex items-center justify-center">
                  <Heart size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-brand-red transition-colors">Supporto in ospedale e strutture</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                  Non solo a domicilio: offriamo assistenza e compagnia anche in ospedali e strutture riabilitative. Un aiuto prezioso per malati e disabili durante la degenza, garantendo serenità e continuità nella cura.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Added Value Section */}
      <section className="py-20 bg-brand-dark text-white">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                <div className="p-6">
                    <Shield size={48} className="mx-auto mb-4 text-white/80" />
                    <h3 className="text-xl font-bold mb-3">Sicurezza Garantita</h3>
                    <p className="text-brand-light/80">Ogni operatore è accuratamente selezionato e formato per garantire la massima sicurezza ai vostri cari.</p>
                </div>
                <div className="p-6">
                    <Clock size={48} className="mx-auto mb-4 text-white/80" />
                    <h3 className="text-xl font-bold mb-3">Reperibilità Continua</h3>
                    <p className="text-brand-light/80">Siamo sempre disponibili per rispondere alle urgenze e adattare i nostri servizi alle vostre necessità.</p>
                </div>
                <div className="p-6">
                    <Heart size={48} className="mx-auto mb-4 text-white/80" />
                    <h3 className="text-xl font-bold mb-3">Empatia e Rispetto</h3>
                    <p className="text-brand-light/80">Oltre alla professionalità tecnica, portiamo calore umano e rispetto in ogni casa in cui entriamo.</p>
                </div>
            </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 relative z-10">
            <div className="bg-brand-cream rounded-[3rem] p-12 md:p-20 shadow-xl text-center border border-brand-red/10">
                <div className="mb-8 flex justify-center space-x-1">
                    {[1,2,3,4,5].map(i => <Star key={i} fill="#C62828" stroke="none" size={28} />)}
                </div>
                <blockquote className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-10 text-gray-800">
                "Il servizio di Ricciorosso ha superato ogni aspettativa. La badante ha assistito mia madre con una professionalità e un'umanità straordinarie, portando pace nella nostra famiglia. Siamo profondamente grati."
                </blockquote>
                <div className="flex items-center justify-center gap-4">
                    <div className="text-center">
                        <cite className="not-italic font-bold text-xl text-gray-900 block">Famiglia Bianchi</cite>
                        <span className="text-gray-500 text-sm">Perugia</span>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gray-900 text-white" id="contact">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contattaci</h2>

              <div className="space-y-8 mt-8">
                 <div className="flex items-start gap-6">
                    <div className="bg-brand-red p-3 rounded-full text-white shrink-0"><CheckCircle size={24} /></div>
                    <div>
                        <h4 className="text-lg font-bold mb-1">Indirizzo</h4>
                        <p className="text-gray-300">Via Antonio Gramsci 121<br/>06073 Corciano PG<br/>Italia</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-6">
                    <div className="bg-brand-red p-3 rounded-full text-white shrink-0"><Clock size={24} /></div>
                    <div>
                        <h4 className="text-lg font-bold mb-1">Orari di apertura</h4>
                        <p className="text-gray-300">Dal lunedì al venerdì: 9:00 - 19:00</p>
                        <p className="text-gray-300">Sabato: 9:00 - 13:00</p>
                        <p className="text-gray-300">Domenica: chiuso</p>
                    </div>
                 </div>

                 <div className="flex items-start gap-6">
                    <div className="bg-brand-red p-3 rounded-full text-white shrink-0"><Phone size={24} /></div>
                    <div>
                        <h4 className="text-lg font-bold mb-1">Contatti</h4>
                        <p className="text-2xl font-bold text-white mb-2">0758507617</p>
                        <a href="mailto:ricciorosso.corciano@gmail.com" className="text-gray-300 hover:text-white underline">ricciorosso.corciano@gmail.com</a>
                    </div>
                 </div>
              </div>
            </div>

            <div className="bg-white text-gray-900 p-10 rounded-3xl shadow-2xl relative">
              <h3 className="text-3xl font-bold mb-6">Scrivici un messaggio</h3>

              {formStatus === 'success' ? (
                <div className="bg-green-50 text-green-700 p-8 rounded-2xl text-center animate-fade-in border border-green-200">
                  <CheckCircle size={56} className="mx-auto mb-4 text-green-600" />
                  <p className="font-bold text-2xl mb-2">Messaggio Inviato!</p>
                  <p className="text-lg">Grazie. Un nostro operatore ti contatterà a breve.</p>
                  <button onClick={() => setFormStatus('idle')} className="mt-8 text-sm font-bold underline hover:text-green-900 uppercase tracking-wide">Invia nuova richiesta</button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Nome e Cognome</label>
                    <input type="text" required className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-red focus:ring-0 outline-none transition-all font-medium" placeholder="Es. Mario Rossi" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Telefono</label>
                    <input type="tel" required className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-red focus:ring-0 outline-none transition-all font-medium" placeholder="Es. 333 123 4567" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Messaggio</label>
                    <textarea required rows={3} className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-brand-red focus:ring-0 outline-none transition-all font-medium" placeholder="Come possiamo aiutarti?"></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className={`w-full bg-brand-red text-white font-bold text-xl py-5 rounded-xl hover:bg-red-700 transition-all transform hover:-translate-y-1 shadow-lg ${formStatus === 'submitting' ? 'opacity-75 cursor-not-allowed' : ''}`}
                  >
                    {formStatus === 'submitting' ? 'Invio in corso...' : 'Invia Messaggio'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
