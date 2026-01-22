'use client';

import React from 'react';
import { Heart, Users, Award, Target, Shield } from 'lucide-react';
import { AIImage } from '@/components/AIImage';

export default function ChiSiamo() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-red to-red-700 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Chi Siamo</h1>
            <p className="text-xl md:text-2xl leading-relaxed opacity-90">
              La cooperativa che mette al centro la persona
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Mission Section with Image */}
          <div className="flex flex-col md:flex-row gap-16 items-center mb-28">
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-dark mb-8">La nostra storia</h2>
              <div className="prose prose-lg text-gray-600">
                <p className="mb-6">
                  RiccioRosso nasce dall'esigenza di creare un'agenzia qualificata e seria, un vero punto di riferimento per l'assistenza agli anziani e alle loro famiglie.
                </p>
                <p>
                  Il nostro lavoro è guidato dalla profonda motivazione di offrire cura professionale, disponibilità e sicurezza, contribuendo al benessere e alla serenità di chi ci affida i propri cari.
                </p>
              </div>
            </div>
            <div className="md:w-1/2 w-full h-[500px] relative">
              <div className="absolute top-4 left-4 w-full h-full border-2 border-brand-red/20 rounded-2xl z-0 transform translate-x-4 translate-y-4"></div>
              <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden shadow-2xl">
                <AIImage
                  imageKey="about-mission-v3"
                  prompt="Portrait of a diverse team of professional Italian nurses and caregivers standing confidently in a modern bright medical office, wearing uniforms, smiling, trustworthy, high resolution."
                  alt="Il Team RiccioRosso"
                  className="h-full w-full"
                  aspectRatio="h-full"
                />
              </div>
            </div>
          </div>

          {/* Values Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-28">
            <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-20 h-20 bg-brand-light rounded-2xl flex items-center justify-center text-brand-red mx-auto mb-8">
                <Target size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center text-gray-900">Professionalità</h3>
              <p className="text-gray-600 text-center leading-relaxed">Selezioniamo con attenzione ogni membro del nostro team, garantendo competenza tecnica e preparazione continua.</p>
            </div>

            <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-20 h-20 bg-brand-light rounded-2xl flex items-center justify-center text-brand-red mx-auto mb-8">
                <Shield size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center text-gray-900">Sicurezza</h3>
              <p className="text-gray-600 text-center leading-relaxed">Alla base di ogni servizio c'è la garanzia di un supporto affidabile, sicuro e monitorato costantemente.</p>
            </div>

            <div className="bg-white p-10 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="w-20 h-20 bg-brand-light rounded-2xl flex items-center justify-center text-brand-red mx-auto mb-8">
                <Heart size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center text-gray-900">Umanità</h3>
              <p className="text-gray-600 text-center leading-relaxed">Dedizione e sensibilità sono al centro di ogni interazione, per un supporto che va oltre il semplice servizio tecnico.</p>
            </div>
          </div>

          {/* Uniqueness */}
          <div className="bg-brand-dark text-white rounded-[2.5rem] p-10 md:p-24 text-center shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8">La nostra unicità</h2>
              <p className="text-lg md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12 font-light">
                Ciò che rende RiccioRosso Soc. Coop. Soc. speciale è la nostra profonda capacità di ascolto e comprensione. Ci impegniamo a cogliere e soddisfare le esigenze specifiche di ogni assistito e della sua famiglia.
              </p>

              <div className="inline-block border border-brand-red bg-brand-red/10 px-8 py-4 rounded-full">
                <p className="italic text-brand-light text-xl font-medium">
                  "La tua tranquillità è la nostra priorità."
                </p>
              </div>
            </div>
          </div>

          {/* Quote */}
          <div className="mt-28 text-center max-w-3xl mx-auto pb-12">
            <div className="mb-8 relative">
              <div className="text-6xl text-brand-red/20 font-serif mb-4">"</div>
              <p className="text-2xl text-gray-800 italic font-serif leading-relaxed">
                RiccioRosso ha portato serenità nella nostra famiglia. La professionalità e l'umanità del loro team sono state un supporto inestimabile, sempre attenti e disponibili.
              </p>
            </div>
            <p className="font-bold text-gray-900 text-lg">— La famiglia Rossi, Corciano</p>
          </div>

        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold mb-6 text-gray-900">Dove Siamo</h2>
              <p className="text-lg text-gray-600 mb-8">
                La nostra sede si trova a Corciano, in provincia di Perugia, ma operiamo in tutta l'area circostante.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col justify-center">
                <p className="text-xl font-bold text-gray-900 mb-2">RiccioRosso Soc. Coop. Soc.</p>
                <p className="text-gray-600">Via Antonio Gramsci 121</p>
                <p className="text-gray-600 mb-6">06073 Corciano PG, Italia</p>
                <p className="text-brand-red font-bold text-2xl mt-4">0758507617</p>
                <p className="text-gray-600 mt-2">ricciorosso.corciano@gmail.com</p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Via+Antonio+Gramsci+121,+06073+Corciano+PG,+Italia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-block bg-brand-red hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold text-center transition-all shadow-lg"
                >
                  Ottieni Indicazioni
                </a>
              </div>

              {/* Map */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-[400px] lg:h-auto">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2909.9445678!2d12.2876543!3d43.1347222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132ca0e5c8f8b7b7%3A0x5f5f5f5f5f5f5f5f!2sVia%20Antonio%20Gramsci%2C%20121%2C%2006073%20Corciano%20PG%2C%20Italy!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="RiccioRosso Location Map"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
