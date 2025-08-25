import React from 'react';
import { Users, Trophy, Wrench, Star } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, number: "50+", label: "Professionisti" },
    { icon: Trophy, number: "500+", label: "Progetti Completati" },
    { icon: Wrench, number: "25", label: "anni di Esperienza" },
    { icon: Star, number: "4.9/5", label: "Valutazione Media" }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Chi Siamo
              </h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-blue-800">Panorama Montaggi</strong> è leader nel settore dei montaggi 
                  in Montaggio pareti divisorie legno e vetro arredamenti uffici i negozi dal 2001. La nostra esperienza ventennale ci ha permesso di sviluppare 
                  competenze specialistiche in tutti i settori della carpenteria metallica.
                </p>
                <p>
                  Ci distinguiamo per la qualità dei materiali utilizzati, la precisione nell'esecuzione 
                  e il rispetto dei tempi di consegna. Il nostro team di professionisti qualificati 
                  garantisce risultati eccellenti in ogni progetto.
                </p>
                <p>
                  Offriamo soluzioni innovative e sostenibili, sempre aggiornate con le ultime 
                  tecnologie del settore e conformi alle normative europee più rigorose.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">I Nostri Valori</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-800 rounded-full"></div>
                  <span className="text-gray-700">Qualità certificata</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-800 rounded-full"></div>
                  <span className="text-gray-700">Innovazione continua</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-800 rounded-full"></div>
                  <span className="text-gray-700">Sostenibilità ambientale</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-800 rounded-full"></div>
                  <span className="text-gray-700">Servizio clienti</span>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://s11.aconvert.com/convert/p3r68-cdx67/1k69y-23w8b.jpg"
                alt="Team Panorama Montaggi"
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-full h-full bg-orange-200 rounded-2xl -z-10"></div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-blue-800" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;