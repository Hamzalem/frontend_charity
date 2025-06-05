// src/components/Testimonials.tsx
import React from 'react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Marie Dubois",
      role: "Donatrice depuis 2 ans",
      content: "WeCare m'a permis de soutenir des causes qui me tiennent à cœur en toute transparence. Je peux voir exactement comment mes dons sont utilisés.",
      avatar: "👩‍💼"
    },
    {
      id: 2,
      name: "Ahmed Hassan",
      role: "Président d'association",
      content: "Grâce à WeCare, notre association a pu financer 3 nouveaux projets. Le processus est simple et efficace.",
      avatar: "👨‍🎓"
    },
    {
      id: 3,
      name: "Sophie Martin",
      role: "Bénévole active",
      content: "Une interface intuitive et des associations vérifiées. C'est exactement ce qu'il nous fallait pour donner en confiance.",
      avatar: "👩‍🎨"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Ils Font Confiance à <span className="text-wecare-red">We</span><span className="text-wecare-blue">Care</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les témoignages de notre communauté engagée
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-4">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className={`text-sm ${index % 2 === 0 ? 'text-wecare-red' : 'text-wecare-blue'}`}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <blockquote className="text-gray-600 italic">
                "{testimonial.content}"
              </blockquote>
              <div className="flex text-yellow-400 mt-4">
                {"★".repeat(5)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};