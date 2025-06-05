// src/components/Header.tsx - Version avec React Router
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthMenuOpen, setIsAuthMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fermer le menu quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.auth-menu-container')) {
        setIsAuthMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuClick = (path: string) => {
    setIsAuthMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      {/* Top bar avec logo et infos contact - style Gifall exact */}
      <div className="bg-white py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo à gauche */}
          <Link to="/" className="flex items-center group" data-logo="wecare">
            <div 
              className="w-12 h-12 bg-gifall-green rounded-full flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300"
              onClick={(e) => {
                // Triple clic pour accès admin
                const clicks = parseInt(e.currentTarget.dataset.clicks || '0') + 1;
                e.currentTarget.dataset.clicks = clicks.toString();
                
                if (clicks === 3) {
                  e.preventDefault();
                  navigate('/admin/login');
                }
                
                setTimeout(() => {
                  e.currentTarget.dataset.clicks = '0';
                }, 1000);
              }}
            >
              <span className="text-white text-2xl font-bold">W</span>
            </div>
            <div>
              <span className="text-2xl font-bold text-gray-800">
                We<span className="text-gifall-green">Care</span>
              </span>
              <div className="text-xs text-gray-500 font-medium">Charity Platform</div>
            </div>
          </Link>

          {/* Section centre avec localisation */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="w-10 h-10 bg-gifall-green rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <div className="text-sm text-gray-600">The Strand, 14 sector Marrakech</div>
              <div className="text-sm font-semibold text-gray-800">Morocco</div>
            </div>
          </div>

          {/* Section centre-droite avec email */}
          <div className="hidden lg:flex items-center space-x-3">
            <div className="w-10 h-10 bg-gifall-green rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </div>
            <div>
              <div className="text-sm text-gray-600">You may send an email</div>
              <div className="text-sm font-semibold text-gifall-green">hello@wecare.org</div>
            </div>
          </div>

          {/* Section droite avec téléphone */}
          <div className="hidden lg:flex items-center space-x-3">
            <div className="w-10 h-10 bg-gifall-green rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            <div>
              <div className="text-sm text-gray-600">Helpline and support</div>
              <div className="text-sm font-semibold text-gifall-green">+212 6 12 34 56 78</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation principale avec fond vert PLEINE LARGEUR */}
      <header className={`sticky top-0 z-50 transition-all duration-500 w-full ${
        isScrolled 
          ? 'bg-white shadow-lg py-4' 
          : 'bg-gifall-green py-6'
      }`}>
        <div className="w-full px-4">
          <div className="container mx-auto flex items-center justify-between">
            {/* Espace vide à gauche pour équilibrer */}
            <div className="w-32 hidden lg:block"></div>

            {/* Navigation menu au centre */}
            <nav className="flex items-center space-x-8">
              <Link to="/" className={`font-medium text-lg transition-all duration-500 hover:scale-105 ${
                isScrolled 
                   ? 'text-gray-700 hover:text-gifall-green' 
                  : 'text-white hover:text-gifall-yellow'
              }`}>
                Home
              </Link>
              <Link to="/about" className={`font-medium text-lg transition-all duration-500 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-gifall-green' 
                  : 'text-white hover:text-gifall-yellow'
              }`}>
                About
              </Link>
              <Link to="/associations" className={`font-medium text-lg transition-all duration-500 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-gifall-green' 
                  : 'text-white hover:text-gifall-yellow'
              }`}>
                Associations
              </Link>
              <Link to="/events" className={`font-medium text-lg transition-all duration-500 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-gifall-green' 
                  : 'text-white hover:text-gifall-yellow'
              }`}>
                Events
              </Link>
              <Link to="/contact" className={`font-medium text-lg transition-all duration-500 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-gifall-green' 
                  : 'text-white hover:text-gifall-yellow'
              }`}>
                Contact
              </Link>
            </nav>

            {/* Boutons d'action à droite */}
            <div className="flex items-center space-x-4">
              {/* Bouton de connexion simple */}
              <Link 
                to="/login"
                className={`font-medium text-lg transition-all duration-500 hover:scale-105 ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-gifall-green' 
                    : 'text-white hover:text-gifall-yellow'
                }`}
              >
                Sign In
              </Link>
              
              {/* Menu d'inscription avec dropdown */}
              <div className="relative auth-menu-container">
                <button 
                  onClick={() => setIsAuthMenuOpen(!isAuthMenuOpen)}
                  className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-500 hover:scale-105 hover:shadow-lg flex items-center ${
                    isScrolled 
                      ? 'bg-gifall-yellow text-gray-800 hover:bg-gifall-yellow-light' 
                      : 'bg-gifall-yellow text-gray-800 hover:bg-white hover:text-gifall-green'
                  }`}
                >
                  JOIN US
                  <svg className={`w-4 h-4 ml-2 transition-transform duration-300 ${isAuthMenuOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>

                {/* Menu déroulant d'inscription - STYLE GIFALL */}
                {isAuthMenuOpen && (
                  <div className="absolute right-0 mt-3 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
                    {/* Header du menu avec gradient */}
                    <div className="bg-gradient-to-r from-gifall-green to-gifall-green-dark px-6 py-6 text-white">
                      <h3 className="text-xl font-bold mb-2">Join WeCare Community</h3>
                      <p className="text-gifall-yellow text-sm font-medium">Choose your role to make a difference</p>
                    </div>

                    {/* Options d'inscription */}
                    <div className="p-6">
                      <div className="space-y-4">
                        {/* Donateur */}
                        <button 
                          onClick={() => handleMenuClick('/register?type=donateur')}
                          className="w-full flex items-center p-5 rounded-xl border-2 border-gray-200 hover:border-gifall-green hover:bg-gifall-green/5 transition-all duration-300 group text-left"
                        >
                          <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-red-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl">❤️</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-gray-800 group-hover:text-gifall-green mb-1">Become a Donor</h4>
                            <p className="text-sm text-gray-600">Support causes that matter to you and see your impact</p>
                            <div className="flex items-center mt-2">
                              <span className="text-xs bg-gifall-yellow text-gray-800 px-2 py-1 rounded-full font-semibold">FREE</span>
                              <span className="text-xs text-gray-500 ml-2">• 2 min setup</span>
                            </div>
                          </div>
                          <svg className="w-6 h-6 text-gray-400 group-hover:text-gifall-green transition-colors" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                        </button>

                        {/* Association */}
                        <button 
                          onClick={() => handleMenuClick('/register?type=association')}
                          className="w-full flex items-center p-5 rounded-xl border-2 border-gray-200 hover:border-gifall-green hover:bg-gifall-green/5 transition-all duration-300 group text-left"
                        >
                          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                            <span className="text-2xl">🏢</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-gray-800 group-hover:text-gifall-green mb-1">Register Organization</h4>
                            <p className="text-sm text-gray-600">Showcase your projects and connect with donors</p>
                            <div className="flex items-center mt-2">
                              <span className="text-xs bg-gifall-green text-white px-2 py-1 rounded-full font-semibold">VERIFIED</span>
                              <span className="text-xs text-gray-500 ml-2">• Approval required</span>
                            </div>
                          </div>
                          <svg className="w-6 h-6 text-gray-400 group-hover:text-gifall-green transition-colors" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>

                      {/* Stats de confiance */}
                      <div className="mt-6 pt-6 border-t border-gray-100">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="text-xl font-bold text-gifall-green">15K+</div>
                            <div className="text-xs text-gray-500">Active Members</div>
                          </div>
                          <div>
                            <div className="text-xl font-bold text-gifall-green">150+</div>
                            <div className="text-xs text-gray-500">Organizations</div>
                          </div>
                          <div>
                            <div className="text-xl font-bold text-gifall-green">€850K</div>
                            <div className="text-xs text-gray-500">Raised</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Bouton de recherche */}
              <button className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 hover:scale-110 ${
                isScrolled 
                  ? 'bg-gifall-green text-white hover:bg-gifall-green-dark' 
                  : 'bg-white text-gifall-green hover:bg-gray-100'
              }`}>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};