// src/pages/Public/Home.tsx
import React from 'react';
import { Header } from '../../components/Header';
import { HeroSection } from '../../components/HeroSection';
import { CausesSection } from '../../components/CausesSection';
import { StatsSection } from '../../components/StatsSection';
import { HowItWorksSection } from '../../components/HowItWorksSection';
import { TestimonialsSection } from '../../components/TestimonialsSection';
import { Footer } from '../../components/Footer';

export const Home: React.FC = () => {
  return (
    <div className="font-sans">
      {/* Header avec effet scroll et style Gifall */}
      <Header />

      {/* Hero Section avec vos 3 images en boucle */}
      <HeroSection 
        title="Give the Gift today!" 
        subtitle="We want to make giving simple, fun and meaningful for you. The possibilities are endless!"
        ctaText="DONATION NOW"
      />

      {/* Section des causes avec vos images cause1, cause2, cause3 */}
      <CausesSection />

      {/* Section statistiques */}
      <StatsSection />

      {/* Section "Comment ça marche" */}
      <HowItWorksSection />

      {/* Section témoignages */}
      <TestimonialsSection />

      {/* Section CTA finale optimisée */}
      <section className="py-20 bg-gradient-to-r from-gifall-green via-green-600 to-gifall-green-dark text-white relative overflow-hidden">
        {/* Effets de fond style Gifall */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-gifall-yellow rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full animate-ping"></div>
          <div className="absolute top-20 right-1/4 w-20 h-20 bg-gifall-yellow/50 rounded-full animate-pulse"></div>
        </div>

        <div className="container mx-auto text-center px-4 relative z-10">
          <h3 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Lives?
          </h3>
          <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto opacity-95 leading-relaxed">
            Join our community of 15,000+ engaged donors and discover how 
            a few euros can create extraordinary impact
          </p>
          
          {/* Stats rapides avec design amélioré */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-5xl mx-auto">
            {[
              { number: "2,500+", label: "Lives Changed", icon: "❤️" },
              { number: "150+", label: "Organizations", icon: "🏢" },
              { number: "€850K+", label: "Donated", icon: "💰" },
              { number: "50+", label: "Countries", icon: "🌍" }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 group">
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-gifall-yellow mb-1">{stat.number}</div>
                <div className="text-sm opacity-90 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Boutons d'action optimisés - LIENS CORRIGÉS */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
            {/* Bouton principal - Don rapide */}
            <a 
              href="/donateur/dons/nouveau"
              className="bg-white text-gifall-green px-12 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center group"
            >
              <span className="bg-gifall-green text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 group-hover:rotate-12 transition-transform duration-300">
                💝
              </span>
              DONATE NOW
            </a>
            
            {/* Bouton secondaire - Inscription */}
            <a 
              href="/register?type=association"
              className="border-2 border-white text-white px-12 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-gifall-green transition-all duration-300 transform hover:scale-105 flex items-center justify-center group"
            >
              <span className="mr-3 group-hover:rotate-12 transition-transform duration-300">🏢</span>
              REGISTER ORGANIZATION
            </a>
          </div>

          {/* Message de confiance avec design amélioré */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-8 py-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-6 text-sm font-medium">
              <div className="flex items-center">
                <span className="text-gifall-yellow mr-2">🔒</span>
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center">
                <span className="text-gifall-yellow mr-2">✅</span>
                <span>Verified Organizations</span>
              </div>
              <div className="flex items-center">
                <span className="text-gifall-yellow mr-2">📊</span>
                <span>Full Transparency</span>
              </div>
            </div>
          </div>

          {/* Témoignage rapide */}
          <div className="mt-12 max-w-2xl mx-auto">
            <blockquote className="text-lg italic opacity-90 mb-4">
              "Thanks to WeCare, I was able to support 5 different causes this year and see exactly how my donations were used."
            </blockquote>
            <div className="flex items-center justify-center">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                <span className="text-xl">👩‍💼</span>
              </div>
              <div className="text-left">
                <div className="font-semibold">Sarah Johnson</div>
                <div className="text-sm opacity-75">Active Donor since 2022</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer complet */}
      <Footer />
    </div>
  );
};