// src/components/Footer.tsx
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: "À Propos", href: "#" },
      { name: "Notre Mission", href: "#" },
      { name: "Équipe", href: "#" },
      { name: "Carrières", href: "#" },
      { name: "Presse", href: "#" }
    ],
    support: [
      { name: "Centre d'Aide", href: "#" },
      { name: "Comment Donner", href: "#" },
      { name: "FAQ", href: "#" },
      { name: "Contact", href: "#" },
      { name: "Signaler un Problème", href: "#" }
    ],
    legal: [
      { name: "Conditions d'Utilisation", href: "#" },
      { name: "Politique de Confidentialité", href: "#" },
      { name: "Mentions Légales", href: "#" },
      { name: "Cookies", href: "#" },
      { name: "Transparence", href: "#" }
    ],
    associations: [
      { name: "Inscription Association", href: "#" },
      { name: "Espace Association", href: "#" },
      { name: "Ressources", href: "#" },
      { name: "Webinaires", href: "#" },
      { name: "Success Stories", href: "#" }
    ]
  };

  const socialLinks = [
    { name: "Facebook", icon: "📘", href: "#" },
    { name: "Twitter", icon: "🐦", href: "#" },
    { name: "Instagram", icon: "📷", href: "#" },
    { name: "LinkedIn", icon: "💼", href: "#" },
    { name: "YouTube", icon: "📺", href: "#" }
  ];

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Décoration de fond */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-gifall-green/10 to-gifall-green-dark/10 rounded-full -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-gifall-green-dark/10 to-gifall-green/10 rounded-full translate-x-40 translate-y-40"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Newsletter Section */}
        <div className="py-16 border-b border-gray-800">
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">
              Restez Connecté avec <span className="text-gifall-green">We</span><span className="text-gifall-yellow">Care</span>
            </h3>
            <p className="text-gray-300 text-lg mb-8">
              Recevez nos actualités, success stories et opportunités de dons directement dans votre boîte mail
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input 
                type="email" 
                placeholder="Votre adresse email"
                className="flex-1 px-6 py-3 rounded-full text-gray-900 border-0 focus:ring-2 focus:ring-gifall-green outline-none"
              />
              <button className="bg-gradient-to-r from-gifall-green to-gifall-green-dark px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all transform hover:scale-105">
                S'abonner
              </button>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              Pas de spam, désabonnement en 1 clic. Vos données sont protégées.
            </p>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Logo et description */}
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gifall-green rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-xl font-bold">W</span>
                </div>
                <span className="text-2xl font-bold">
                  <span className="text-gifall-green">We</span><span className="text-gifall-yellow">Care</span>
                </span>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                La plateforme de médiation caritative qui connecte les cœurs généreux aux causes qui comptent. 
                Transparence, sécurité et impact garanti.
              </p>
              
              {/* Stats rapides */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-gifall-green font-bold text-lg">2,500+</div>
                  <div className="text-gray-400 text-sm">Vies transformées</div>
                </div>
                <div>
                  <div className="text-gifall-green-dark font-bold text-lg">€850K+</div>
                  <div className="text-gray-400 text-sm">Fonds collectés</div>
                </div>
              </div>

              {/* Certifications */}
              <div className="flex items-center space-x-4">
                <div className="bg-gray-800 px-3 py-1 rounded text-xs">
                  🔒 SSL Sécurisé
                </div>
                <div className="bg-gray-800 px-3 py-1 rounded text-xs">
                  ✅ Certifié RGPD
                </div>
              </div>
            </div>

            {/* Liens */}
            <div>
              <h4 className="text-gifall-green font-semibold text-lg mb-6">Entreprise</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-gray-300 hover:text-white transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-gifall-green-dark font-semibold text-lg mb-6">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-gray-300 hover:text-white transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-gifall-green font-semibold text-lg mb-6">Associations</h4>
              <ul className="space-y-3">
                {footerLinks.associations.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-gray-300 hover:text-white transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-gifall-green-dark font-semibold text-lg mb-6">Légal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-gray-300 hover:text-white transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              
              {/* Contact Info MISE À JOUR */}
              <div className="mt-8">
                <h5 className="text-white font-medium mb-3">Contact</h5>
                <p className="text-gray-300 text-sm mb-2">📧 hello@wecare.org</p>
                <p className="text-gray-300 text-sm mb-2">📞 +212 6 12 34 56 78</p>
                <p className="text-gray-300 text-sm">📍 Marrakech, Morocco</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="py-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} <span className="text-gifall-green">We</span><span className="text-gifall-yellow">Care</span>. 
              Tous droits réservés. Fait avec ❤️ pour un monde meilleur.
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm">Suivez-nous :</span>
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  className="text-2xl hover:scale-110 transition-transform duration-300"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 pt-8 border-t border-gray-800">
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
              <div className="text-xs text-gray-500">Paiements sécurisés par</div>
              <div className="bg-gray-800 px-4 py-2 rounded">💳 PayPal</div>
              <div className="bg-gray-800 px-4 py-2 rounded">💳 Stripe</div>
              <div className="bg-gray-800 px-4 py-2 rounded">🏦 Virement</div>
              <div className="bg-gray-800 px-4 py-2 rounded">🔒 3D Secure</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};