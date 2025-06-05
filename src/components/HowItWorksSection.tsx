// src/components/HowItWorksSection.tsx
import React from 'react';
import { UserPlus, Search, Heart, BarChart3, Users, Shield } from 'lucide-react';

interface Step {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

export const HowItWorksSection: React.FC = () => {
  const steps: Step[] = [
    {
      id: 1,
      icon: <UserPlus className="w-8 h-8" />,
      title: "Créez votre compte",
      description: "Inscrivez-vous gratuitement en quelques clics et rejoignez notre communauté de donateurs.",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      icon: <Search className="w-8 h-8" />,
      title: "Découvrez les causes",
      description: "Explorez les différentes causes et trouvez celle qui vous tient à cœur.",
      color: "from-green-500 to-green-600"
    },
    {
      id: 3,
      icon: <Heart className="w-8 h-8" />,
      title: "Faites votre don",
      description: "Contribuez à la cause de votre choix en toute sécurité avec nos méthodes de paiement.",
      color: "from-red-500 to-red-600"
    },
    {
      id: 4,
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Suivez votre impact",
      description: "Visualisez l'impact de vos dons et recevez des mises à jour sur les projets soutenus.",
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rejoignez notre communauté et faites la différence en quelques étapes simples.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={step.id} className="relative group">
              {/* Connection Line (hidden on mobile, visible on larger screens) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-gray-300 to-gray-200 transform translate-x-8 z-0"></div>
              )}
              
              {/* Step Card */}
              <div className="relative z-10 text-center group-hover:transform group-hover:scale-105 transition-all duration-300">
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-gifall-green to-green-600 text-white rounded-full text-xl font-bold mb-4 shadow-lg">
                  {step.id}
                </div>
                
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${step.color} text-white rounded-full mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
            <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Communauté</h3>
            <p className="text-gray-600">
              Rejoignez une communauté de milliers de donateurs engagés pour le changement.
            </p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
            <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Sécurité</h3>
            <p className="text-gray-600">
              Tous vos dons sont sécurisés et 100% de votre donation va directement aux causes.
            </p>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
            <BarChart3 className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Transparence</h3>
            <p className="text-gray-600">
              Suivez l'impact de vos dons avec des rapports détaillés et des mises à jour régulières.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <a 
            href="/register?type=donateur"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gifall-green to-green-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <UserPlus className="w-5 h-5 mr-2" />
            Commencer Maintenant
          </a>
          <p className="text-gray-500 text-sm mt-4">
            C'est gratuit et ça ne prend que 2 minutes !
          </p>
        </div>
      </div>
    </section>
  );
};