// src/components/StatsSection.tsx
import React from 'react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      id: 1,
      number: "2,500+",
      label: "Vies Transformées",
      icon: "❤️"
    },
    {
      id: 2,
      number: "150+",
      label: "Associations Partenaires",
      icon: "🤝"
    },
    {
      id: 3,
      number: "€850K+",
      label: "Fonds Collectés",
      icon: "💰"
    },
    {
      id: 4,
      number: "50+",
      label: "Pays Aidés",
      icon: "🌍"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-gifall-green to-gifall-green-dark text-white relative overflow-hidden">
      {/* Pattern de fond style Gifall */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.6'%3E%3Cpath d='M20 20c0-8.837-7.163-16-16-16s-16 7.163-16 16 7.163 16 16 16 16-7.163 16-16zm-16-12c6.627 0 12 5.373 12 12s-5.373 12-12 12S-8 26.627-8 20s5.373-12 12-12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Notre Impact en <span className="text-gifall-yellow">Chiffres</span>
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Ensemble, nous créons un changement positif et mesurable dans le monde
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={stat.id} className="text-center group">
              <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2 text-gifall-yellow">
                {stat.number}
              </div>
              <p className="text-lg opacity-90 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};