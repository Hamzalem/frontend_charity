// src/components/CausesGrid.tsx
import React from 'react';

export const CausesGrid: React.FC = () => {
  const causes = [
    {
      id: 1,
      title: "Éducation pour Tous",
      description: "Construire des écoles dans les zones rurales",
      progress: 75,
      raised: 37500,
      goal: 50000,
      image: "🏫",
      color: "wecare-red"
    },
    {
      id: 2,
      title: "Accès à l'Eau Potable", 
      description: "Installation de puits dans les villages",
      progress: 60,
      raised: 24000,
      goal: 40000,
      image: "💧",
      color: "wecare-blue"
    },
    {
      id: 3,
      title: "Protection Animale",
      description: "Refuge pour animaux abandonnés",
      progress: 85,
      raised: 17000,
      goal: 20000,
      image: "🐕",
      color: "wecare-red"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {causes.map(cause => (
        <div key={cause.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1">
          <div className="p-6">
            <div className="text-4xl mb-4 text-center">{cause.image}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{cause.title}</h3>
            <p className="text-gray-600 mb-4">{cause.description}</p>
            
            {/* Barre de progression */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Collecté: {cause.raised.toLocaleString()}€</span>
                <span>Objectif: {cause.goal.toLocaleString()}€</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`bg-${cause.color} h-3 rounded-full transition-all duration-300`}
                  style={{ width: `${cause.progress}%` }}
                ></div>
              </div>
              <p className={`text-sm text-${cause.color} mt-1 font-semibold`}>{cause.progress}% atteint</p>
            </div>
            
            <button className={`w-full bg-${cause.color} text-white py-2 rounded-lg hover:bg-${cause.color}-dark transition font-semibold`}>
              Faire un Don
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};