// src/components/CausesSection.tsx
import React from 'react';
import { Heart, Users, Leaf, Book, Shield, Building } from 'lucide-react';

interface Cause {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  progress: number;
  raised: string;
  goal: string;
  category: string;
}

export const CausesSection: React.FC = () => {
  const causes: Cause[] = [
    {
      id: 1,
      title: "Éducation pour Tous",
      description: "Offrir une éducation de qualité aux enfants défavorisés dans les zones rurales.",
      icon: <Book className="w-8 h-8" />,
      color: "from-blue-500 to-blue-600",
      progress: 75,
      raised: "75,000",
      goal: "100,000",
      category: "education"
    },
    {
      id: 2,
      title: "Soins de Santé d'Urgence",
      description: "Fournir des soins médicaux d'urgence aux communautés dans le besoin.",
      icon: <Heart className="w-8 h-8" />,
      color: "from-red-500 to-red-600",
      progress: 60,
      raised: "45,000",
      goal: "75,000",
      category: "sante"
    },
    {
      id: 3,
      title: "Protection de l'Environnement",
      description: "Préserver notre planète pour les générations futures.",
      icon: <Leaf className="w-8 h-8" />,
      color: "from-green-500 to-green-600",
      progress: 40,
      raised: "20,000",
      goal: "50,000",
      category: "environnement"
    },
    {
      id: 4,
      title: "Logement d'Urgence",
      description: "Construire des abris temporaires pour les familles sans-abri.",
      icon: <Building className="w-8 h-8" />,
      color: "from-orange-500 to-orange-600",
      progress: 85,
      raised: "85,000",
      goal: "100,000",
      category: "logement"
    },
    {
      id: 5,
      title: "Aide Alimentaire",
      description: "Distribuer des repas nutritifs aux familles dans le besoin.",
      icon: <Users className="w-8 h-8" />,
      color: "from-purple-500 to-purple-600",
      progress: 90,
      raised: "90,000",
      goal: "100,000",
      category: "alimentation"
    },
    {
      id: 6,
      title: "Protection de l'Enfance",
      description: "Protéger les enfants vulnérables et assurer leur bien-être.",
      icon: <Shield className="w-8 h-8" />,
      color: "from-pink-500 to-pink-600",
      progress: 55,
      raised: "55,000",
      goal: "100,000",
      category: "enfance"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Causes à Soutenir
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez nos causes et participez à des projets qui changent vraiment la vie des gens.
          </p>
        </div>

        {/* Causes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {causes.map((cause) => (
            <div 
              key={cause.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-r ${cause.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-white/20 rounded-full">
                    {cause.icon}
                  </div>
                  <div className="text-right">
                    <div className="text-sm opacity-90">Objectif</div>
                    <div className="text-lg font-bold">{cause.goal}€</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{cause.title}</h3>
                <p className="text-white/90 text-sm">{cause.description}</p>
              </div>

              {/* Progress Section */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">Collecté</span>
                  <span className="text-sm font-bold text-gray-900">{cause.raised}€</span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                  <div 
                    className={`bg-gradient-to-r ${cause.color} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${cause.progress}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm text-gray-500">{cause.progress}% atteint</span>
                  <span className="text-sm text-gray-500">
                    {Math.round((parseInt(cause.raised.replace(',', '')) / parseInt(cause.goal.replace(',', ''))) * 100)}% de l'objectif
                  </span>
                </div>

                {/* Action Button */}
                <a 
                  href={`/donateur/dons/nouveau?cause=${cause.category}`}
                  className={`w-full bg-gradient-to-r ${cause.color} text-white py-3 px-6 rounded-full font-semibold text-center block hover:shadow-lg transition-all duration-300 hover:scale-105`}
                >
                  Faire un Don
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <a 
            href="/donateur/dons/nouveau"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gifall-green to-green-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Heart className="w-5 h-5 mr-2" />
            Voir Toutes les Causes
          </a>
        </div>
      </div>
    </section>
  );
};