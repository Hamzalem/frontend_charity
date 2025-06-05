// src/components/TestimonialsSection.tsx
import React from 'react';
import { Star, Quote, Users, Heart, MessageSquare } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  cause: string;
  amount: string;
  date: string;
}

export const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Marie Dubois",
      role: "Donatrice depuis 2 ans",
      avatar: "MD",
      rating: 5,
      comment: "WeCare m'a permis de donner du sens à mes contributions. Je peux voir exactement comment mes dons aident les enfants dans le besoin. C'est formidable !",
      cause: "Éducation pour Tous",
      amount: "500€",
      date: "Mars 2024"
    },
    {
      id: 2,
      name: "Jean Martin",
      role: "Donateur régulier",
      avatar: "JM",
      rating: 5,
      comment: "La transparence de WeCare est remarquable. J'ai pu visiter une école que j'ai aidé à construire. Voir l'impact réel de mes dons est incroyable.",
      cause: "Logement d'Urgence",
      amount: "1,200€",
      date: "Février 2024"
    },
    {
      id: 3,
      name: "Sophie Laurent",
      role: "Ambassadrice WeCare",
      avatar: "SL",
      rating: 5,
      comment: "J'ai commencé par de petits dons et maintenant je suis ambassadrice. WeCare m'a donné confiance dans le fait que chaque euro compte vraiment.",
      cause: "Soins de Santé",
      amount: "2,000€",
      date: "Janvier 2024"
    },
    {
      id: 4,
      name: "Pierre Moreau",
      role: "Donateur entreprise",
      avatar: "PM",
      rating: 5,
      comment: "Notre entreprise utilise WeCare pour nos actions solidaires. L'interface est simple et les rapports d'impact sont parfaits pour nos collaborateurs.",
      cause: "Protection Environnement",
      amount: "5,000€",
      date: "Avril 2024"
    }
  ];

  const stats = [
    { label: "Donateurs actifs", value: "50,000+", icon: Users },
    { label: "Causes soutenues", value: "200+", icon: Heart },
    { label: "Satisfaction", value: "4.9/5", icon: Star },
    { label: "Témoignages", value: "1,500+", icon: MessageSquare }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ce que disent nos donateurs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les témoignages de notre communauté et l'impact réel de leurs contributions.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-gifall-green to-green-600 text-white rounded-full mb-4">
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-6">
                <Quote className="w-8 h-8 text-gifall-green opacity-50" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Comment */}
              <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.comment}"
              </p>

              {/* User Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-gifall-green to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">{testimonial.date}</div>
                  <div className="text-gifall-green font-bold">{testimonial.amount}</div>
                </div>
              </div>

              {/* Cause */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="text-sm text-gray-600">
                  Cause soutenue : <span className="font-semibold text-gifall-green">{testimonial.cause}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Vous aussi, partagez votre expérience !
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Votre témoignage peut inspirer d'autres personnes à agir et à faire la différence. 
            Partagez votre histoire avec notre communauté.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-gifall-green to-green-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <MessageSquare className="w-5 h-5 mr-2" />
              Témoigner de Mon Expérience
            </a>
            
            <a 
              href="/donateur/dons/nouveau"
              className="inline-flex items-center px-6 py-3 border-2 border-gifall-green text-gifall-green font-semibold rounded-full hover:bg-gifall-green hover:text-white transition-all duration-300"
            >
              <Heart className="w-5 h-5 mr-2" />
              Faire Mon Premier Don
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};