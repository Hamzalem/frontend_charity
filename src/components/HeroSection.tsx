// src/components/HeroSection.tsx
import React, { useState, useEffect } from 'react';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
}

export const HeroSection: React.FC<HeroProps> = ({ title, subtitle, ctaText }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Vos 3 images de fond en boucle
  const slides = [
    '/hero-bg1.jpg',
    '/hero-bg2.jpg',
    '/hero-bg3.jpg'
  ];

  // Auto-scroll avec intervalle plus long pour voir chaque image
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // 5 secondes entre chaque image

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Slider d'images de fond */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url('${slide}')`,
            backgroundColor: '#374151' // Couleur de secours
          }}
        >
          {/* Overlay sombre pour lisibilité du texte - style Gifall */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
      ))}

      {/* Contenu principal - style Gifall */}
      <div className="relative z-10 text-left text-white px-4 max-w-4xl">
        <div className="container mx-auto">
          {/* Titre principal style Gifall */}
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            Give the Gift<br />
            <span className="text-gifall-yellow">today!</span>
          </h1>

          {/* Sous-titre style Gifall */}
          <p className="text-xl md:text-2xl mb-6 max-w-2xl leading-relaxed">
            We want to make giving simple, fun and meaningful for you.
          </p>
          <p className="text-xl md:text-2xl mb-12 max-w-2xl leading-relaxed font-semibold">
            The possibilities are endless!
          </p>
          
          {/* Bouton d'action style Gifall - CORRIGÉ avec lien fonctionnel */}
          <div className="flex justify-start">
            <a 
              href="/donateur/dons/nouveau"
              className="bg-gifall-green text-white px-12 py-4 rounded-full text-lg font-bold hover:bg-gifall-green-dark transition transform hover:scale-105 shadow-xl flex items-center"
            >
              <span className="bg-gifall-yellow text-gifall-green w-8 h-8 rounded-full flex items-center justify-center mr-3">
                ⭐
              </span>
              DONATION NOW
            </a>
          </div>
        </div>
      </div>

      {/* Indicateurs de slides - style Gifall */}
      <div className="absolute bottom-8 left-8 flex flex-col space-y-3">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-gifall-yellow scale-125' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>

      {/* Flèche de scroll vers le bas */}
      <div className="absolute bottom-8 right-8 text-white">
        <div className="w-12 h-12 bg-gifall-green rounded-full flex items-center justify-center animate-bounce cursor-pointer hover:bg-gifall-green-dark transition">
          ↗
        </div>
      </div>
    </div>
  );
};