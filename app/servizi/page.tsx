'use client';

import React from 'react';
import { ShieldCheck, HeartPulse, UserCheck, Home } from 'lucide-react';
import { AIImage } from '@/components/AIImage';

export default function Servizi() {
  return (
    <div className="animate-fade-in font-sans">
      {/* Visual Header */}
      <div className="relative bg-brand-dark text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <AIImage
            imageKey="services-header-bg-real"
            prompt="Blurred abstract view of a clean, modern medical facility, white and soft red tones, bokeh, professional healthcare background."
            alt="Background"
            className="w-full h-full object-cover"
            aspectRatio="h-full"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 to-brand-dark/90"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">I Nostri Servizi</h1>
          <p className="text-xl md:text-2xl max-w-2xl mx-auto opacity-90 font-light">La tua serenità, la nostra missione</p>
        </div>
      </div>

      {/* Intro Text */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Assistenza specializzata per ogni esigenza</h2>
          <p className="text-gray-600 leading-relaxed mb-8 text-lg">
            Benvenuti in RiccioRosso Soc. Coop. Soc. Offriamo servizi di assistenza professionale con personale qualificato per anziani e persone con disabilità, garantendo tranquillità e sicurezza alle famiglie. Il nostro viaggio inizia qui, scopri come possiamo supportarti.
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">

          {/* Service Block 1 */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-16 flex flex-col md:flex-row gap-12 items-center transform hover:scale-[1.01] transition-transform duration-500">
            <div className="md:w-1/2 w-full">
              <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
                <AIImage
                  imageKey="services-page-homecare-real"
                  prompt="Candid shot of a caregiver reading a book to an elderly person on a sofa, natural soft window light, highly detailed textures, realistic home setting, authentic expression."
                  alt="Assistenza Domiciliare"
                  className="w-full h-full"
                  aspectRatio="h-full"
                />
              </div>
            </div>
            <div className="md:w-1/2 w-full space-y-6">
              <div className="flex items-center gap-4 mb-2">
                <div className="bg-brand-red/10 p-4 rounded-full text-brand-red"><Home size={32} /></div>
                <h3 className="text-3xl font-serif font-bold text-gray-900">Assistenza Domiciliare</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Servizi di badanti, operatrici socio-sanitarie e infermieri per supporto quotidiano e cure specialistiche, nel comfort e nella sicurezza della propria abitazione.
              </p>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-4">Cosa includiamo:</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Igiene personale e cura della persona</li>
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Preparazione pasti e aiuto domestico</li>
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Compagnia e sorveglianza h24</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Service Block 2 */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl mb-16 flex flex-col md:flex-row-reverse gap-12 items-center transform hover:scale-[1.01] transition-transform duration-500">
            <div className="md:w-1/2 w-full">
              <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
                <AIImage
                  imageKey="services-page-rehab-real"
                  prompt="Close up of physical therapy session, hands of therapist guiding patient leg movement, shallow depth of field, focus on hands, natural lighting, realistic medical scene."
                  alt="Supporto Riabilitativo"
                  className="w-full h-full"
                  aspectRatio="h-full"
                />
              </div>
            </div>
            <div className="md:w-1/2 w-full space-y-6">
              <div className="flex items-center gap-4 mb-2">
                <div className="bg-brand-red/10 p-4 rounded-full text-brand-red"><HeartPulse size={32} /></div>
                <h3 className="text-3xl font-serif font-bold text-gray-900">Supporto Riabilitativo</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Fisioterapisti esperti a domicilio per percorsi di recupero personalizzati, miglioramento della mobilità e mantenimento delle capacità fisiche.
              </p>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-4">I nostri trattamenti:</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Riabilitazione post-operatoria</li>
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Terapie manuali e strumentali</li>
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Ginnastica dolce per anziani</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Service Block 3 */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row gap-12 items-center transform hover:scale-[1.01] transition-transform duration-500">
            <div className="md:w-1/2 w-full">
              <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
                <AIImage
                  imageKey="services-page-structure-real"
                  prompt="Portrait of a kind caregiver walking in a hospital corridor, blurred background, natural light, high quality texture, authentic documentary style."
                  alt="Servizi in Strutture"
                  className="w-full h-full"
                  aspectRatio="h-full"
                />
              </div>
            </div>
            <div className="md:w-1/2 w-full space-y-6">
              <div className="flex items-center gap-4 mb-2">
                <div className="bg-brand-red/10 p-4 rounded-full text-brand-red"><UserCheck size={32} /></div>
                <h3 className="text-3xl font-serif font-bold text-gray-900">Servizi in Strutture</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Personale qualificato per assistenza e supporto continuo in ospedali e strutture riabilitative, per malati e disabili.
              </p>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-4">Garantiamo:</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Assistenza notturna e diurna</li>
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Supporto al pasto e all'igiene</li>
                  <li className="flex items-center gap-3 text-gray-700"><ShieldCheck className="text-brand-red" size={20} /> Continuità affettiva e relazionale</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-dark text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-8">Perché scegliere RiccioRosso?</h3>
              <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                Scegliere i servizi di assistenza di RiccioRosso Soc. Coop. Soc. significa affidarsi a un team di professionisti qualificati, selezionati per garantire la massima professionalità e sicurezza. Il nostro approccio personalizzato assicura che ogni esigenza venga soddisfatta con cura e dedizione.
              </p>
              <a href="tel:0758507617" className="inline-block bg-white text-brand-dark px-10 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg">
                Parla con un esperto
              </a>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-8">La tua serenità, la nostra soluzione</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Comprendiamo le preoccupazioni delle famiglie. Con i nostri operatori esperti e affidabili, i familiari possono sentirsi sicuri e tranquilli nel lasciare i loro cari a casa. Risolviamo il problema della mancanza di tempo e della necessità di assistenza qualificata, offrendo un supporto affidabile e continuo.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
