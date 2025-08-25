import React from 'react';
import { Building, Home, Factory, Wrench, Shield, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Building,
      title: "Facciate Continue",
      description: "Progettazione e installazione di facciate continue in alluminio per edifici commerciali e residenziali.",
      features: ["Progettazione 3D", "Installazione certificata", "Manutenzione programmata"]
    },
    {
      icon: Home,
      title: "Serramenti",
      description: "Finestre, porte e portefinestre in alluminio con tecnologie innovative per efficienza energetica.",
      features: ["Taglio termico", "Vetri isolanti", "Automazione disponibile"]
    },
    {
      icon: Factory,
      title: "Carpenteria Industriale",
      description: "Strutture metalliche e carpenteria pesante per il settore industriale e commerciale.",
      features: ["Calcoli strutturali", "Saldature certificate", "Installazione in cantiere"]
    },
    {
      icon: Wrench,
      title: "Manutenzione",
      description: "Servizi di manutenzione ordinaria e straordinaria per tutte le tipologie di serramenti.",
      features: ["Controlli periodici", "Riparazioni urgenti", "Contratti di manutenzione"]
    },
    {
      icon: Shield,
      title: "Sicurezza",
      description: "Installazione di sistemi di sicurezza e inferriate per proteggere i vostri spazi.",
      features: ["Inferriate su misura", "Sistemi antintrusione", "Certificazioni di sicurezza"]
    },
    {
      icon: Zap,
      title: "Automazione",
      description: "Sistemi di automazione per porte, finestre e facciate continue con controllo intelligente.",
      features: ["Controllo remoto", "Sensori integrati", "Programmazione personalizzata"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">I Nostri Servizi</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Offriamo soluzioni complete per ogni esigenza di montaggio e installazione in alluminio, 
            dalla progettazione alla manutenzione.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-8 hover:shadow-xl transition-shadow duration-300 group">
              <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <service.icon className="h-8 w-8 text-blue-800" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-900 transition-colors duration-200">
            Richiedi Informazioni
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;