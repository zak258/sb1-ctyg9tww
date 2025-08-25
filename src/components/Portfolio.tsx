import React, { useState } from 'react';
import { ExternalLink, Calendar, MapPin, } from 'lucide-react';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Centro Commerciale Milano",
      category: "commercial",
      image: "/0c79ffd7-a8e7-41dc-9bdc-46887f17d382.jpg",
      date: "2024",
      
    },
    {
      id: 2,

      category: "residential",
      image: "/42681d7c-cfa8-4f85-a5d9-95faa3c41f8c.jpg",
      date: "2023",
      location: "Roma, IT"
    },
    {
      id: 3,
      title: "Stabilimento Industriale",
      category: "industrial",
      image: "/54fa4156-a162-4b2d-b57c-f65fc9add67d.jpg",
      description: "Carpenteria metallica e serramenti industriali",
      date: "2023",
      location: "Torino, IT"
    },
    {
      id: 4,
      title: "Centro Commerciale",
      category: "commercial",
      image: "/50c2a759-77b1-4490-b6b7-3744f20f7be0.jpg",
      date: "2024",
      location: "Arabie Saoudite, AS"
    },
    {
      id: 5,
      title: "Centro Commerciale",
      category: "commerciale",
      image: "/3af6707d-1128-4838-9dab-f8ef87ddaa44.jpg",
      description: "Serramenti di design con vetrate panoramiche",
      date: "2023",
      location: "Napoli, IT"
    },
    {
      id: 6,
      title: "Capannone Logistico",
      category: "industrial",
      image: "/33511d1e-cb4f-4881-9c81-b95ad8e1068e.jpg",
      description: "Strutture metalliche e portoni industriali automatizzati",
      date: "2024",
      location: "Bologna, IT"
    }
  ];

  const categories = [
    { id: 'all', name: 'Tutti i Progetti' },
    { id: 'commercial', name: 'Commerciale' },
    { id: 'residential', name: 'Residenziale' },
    { id: 'industrial', name: 'Industriale' }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">I Nostri Progetti</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scopri alcuni dei nostri lavori più significativi realizzati negli ultimi anni.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-blue-800 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <ExternalLink className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {project.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {project.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-900 transition-colors duration-200">
            Vedi Tutti i Progetti
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;