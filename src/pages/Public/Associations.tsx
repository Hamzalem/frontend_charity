// src/pages/Public/Associations.tsx
import React, { useState } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Search, MapPin, Users, Heart, Star, CheckCircle, Filter } from 'lucide-react';

interface Association {
  id: number;
  name: string;
  description: string;
  category: string;
  location: string;
  image: string;
  verified: boolean;
  rating: number;
  totalDonations: string;
  activeProjects: number;
  beneficiaries: number;
  featured?: boolean;
}

export const Associations: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');

  // Vraies associations de votre application
  const associations: Association[] = [
    {
      id: 1,
      name: "Hope Foundation",
      description: "Manage your projects and track donations from generous supporters. Building a new school in rural Morocco to provide education for 200+ children",
      category: "Éducation",
      location: "Maroc",
      image: "🏫",
      verified: true,
      rating: 4.9,
      totalDonations: "45,780€",
      activeProjects: 3,
      beneficiaries: 234,
      featured: true
    },
    {
      id: 2,
      name: "Éducation Sans Frontières",
      description: "Améliorer l'accès à l'éducation dans les zones rurales",
      category: "Éducation",
      location: "Maroc",
      image: "🎓",
      verified: true,
      rating: 4.8,
      totalDonations: "125,000€",
      activeProjects: 5,
      beneficiaries: 1200,
      featured: true
    },
    {
      id: 3,
      name: "Soins Pour Tous",
      description: "Fournir des soins médicaux aux communautés défavorisées",
      category: "Santé",
      location: "Sénégal",
      image: "🏥",
      verified: true,
      rating: 4.7,
      totalDonations: "98,500€",
      activeProjects: 3,
      beneficiaries: 850
    },
    {
      id: 4,
      name: "Planète Verte",
      description: "Protection de l'environnement et développement durable",
      category: "Environnement",
      location: "Madagascar",
      image: "🌱",
      verified: true,
      rating: 4.6,
      totalDonations: "75,200€",
      activeProjects: 4,
      beneficiaries: 2500,
      featured: true
    },
    {
      id: 5,
      name: "Aide Alimentaire Plus",
      description: "Lutter contre la faim et la malnutrition",
      category: "Alimentation",
      location: "Mali",
      image: "🍽️",
      verified: true,
      rating: 4.9,
      totalDonations: "156,800€",
      activeProjects: 6,
      beneficiaries: 3200
    },
    {
      id: 6,
      name: "Toit Pour Tous",
      description: "Construction de logements sociaux",
      category: "Logement",
      location: "Burkina Faso",
      image: "🏠",
      verified: true,
      rating: 4.5,
      totalDonations: "89,400€",
      activeProjects: 2,
      beneficiaries: 450
    },
    {
      id: 7,
      name: "Protection de l'Enfance",
      description: "Protéger les enfants vulnérables",
      category: "Enfance",
      location: "Côte d'Ivoire",
      image: "👶",
      verified: true,
      rating: 4.8,
      totalDonations: "112,600€",
      activeProjects: 4,
      beneficiaries: 680
    },
    {
      id: 8,
      name: "Eau Pour Tous",
      description: "Accès à l'eau potable dans les villages",
      category: "Eau",
      location: "Niger",
      image: "💧",
      verified: true,
      rating: 4.7,
      totalDonations: "203,500€",
      activeProjects: 8,
      beneficiaries: 5200
    }
  ];

  const categories = [
    'all',
    'Éducation',
    'Santé',
    'Environnement',
    'Alimentation',
    'Logement',
    'Enfance',
    'Eau'
  ];

  const locations = [
    'all',
    'Maroc',
    'Sénégal',
    'Madagascar',
    'Mali',
    'Burkina Faso',
    'Côte d\'Ivoire',
    'Niger'
  ];

  const filteredAssociations = associations.filter(association => {
    const matchesSearch = association.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         association.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || association.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || association.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const featuredAssociations = associations.filter(a => a.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Nos <span className="text-gifall-yellow">Associations</span> Partenaires
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Découvrez les organisations vérifiées qui œuvrent pour un monde meilleur.
              Trouvez celle qui correspond à vos valeurs et soutenez des causes qui vous tiennent à cœur.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Trouvez l'Association Parfaite
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Rechercher une association..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-gifall-green"
                  />
                </div>

                {/* Category Filter */}
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-gifall-green appearance-none"
                  >
                    <option value="all">Toutes les catégories</option>
                    {categories.slice(1).map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Location Filter */}
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-gifall-green appearance-none"
                  >
                    <option value="all">Toutes les localisations</option>
                    {locations.slice(1).map(location => (
                      <option key={location} value={location}>{location}</option>
                    ))}
                  </select>
                </div>

                {/* Reset Filters */}
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setSelectedLocation('all');
                  }}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  Réinitialiser
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Associations */}
      {featuredAssociations.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">
                  Associations <span className="text-gifall-green">Recommandées</span>
                </h2>
                <p className="text-lg text-gray-600">
                  Nos partenaires de confiance avec un impact prouvé.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredAssociations.map((association) => (
                  <div 
                    key={association.id}
                    className="bg-white rounded-2xl shadow-xl border-2 border-gifall-green/20 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                  >
                    <div className="relative">
                      <div className="bg-gradient-to-r from-gifall-green to-gifall-green-dark p-8 text-white">
                        <div className="absolute top-4 right-4">
                          <span className="bg-gifall-yellow text-gifall-green px-3 py-1 rounded-full text-xs font-bold">
                            ⭐ Recommandée
                          </span>
                        </div>
                        <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{association.image}</div>
                        <h3 className="text-xl font-bold mb-2">{association.name}</h3>
                        <div className="flex items-center space-x-2">
                          {association.verified && (
                            <CheckCircle className="w-4 h-4 text-green-300" />
                          )}
                          <span className="text-green-200 text-sm">Vérifiée</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-gray-600 mb-6 leading-relaxed">{association.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="text-center bg-gray-50 rounded-lg p-3">
                          <div className="text-lg font-bold text-gifall-green">{association.totalDonations}</div>
                          <div className="text-sm text-gray-500">Collectés</div>
                        </div>
                        <div className="text-center bg-gray-50 rounded-lg p-3">
                          <div className="text-lg font-bold text-gifall-green">{association.beneficiaries}</div>
                          <div className="text-sm text-gray-500">Bénéficiaires</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${i < Math.floor(association.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">{association.rating}</span>
                        </div>
                        <span className="text-sm text-gifall-green font-medium">{association.category}</span>
                      </div>

                      <a
                        href={`/donateur/dons/nouveau?association=${association.id}`}
                        className="block w-full text-center px-6 py-3 bg-gradient-to-r from-gifall-green to-gifall-green-dark text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
                      >
                        Faire un Don
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Associations */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-4xl font-bold text-gray-800">
                Toutes les <span className="text-gifall-green">Associations</span> ({filteredAssociations.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAssociations.map((association) => (
                <div 
                  key={association.id}
                  className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="bg-gradient-to-r from-gray-500 to-gray-600 p-6 text-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{association.image}</div>
                      {association.verified && (
                        <CheckCircle className="w-5 h-5 text-green-300" />
                      )}
                    </div>
                    <h3 className="text-lg font-bold mb-2">{association.name}</h3>
                    <div className="flex items-center space-x-2 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{association.location}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{association.description}</p>
                    
                    <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                      <div className="bg-gray-50 rounded p-2">
                        <div className="text-sm font-bold text-gifall-green">{association.activeProjects}</div>
                        <div className="text-xs text-gray-500">Projets</div>
                      </div>
                      <div className="bg-gray-50 rounded p-2">
                        <div className="text-sm font-bold text-gifall-green">{association.beneficiaries}</div>
                        <div className="text-xs text-gray-500">Bénéficiaires</div>
                      </div>
                      <div className="bg-gray-50 rounded p-2">
                        <div className="text-sm font-bold text-gifall-green">{association.rating}</div>
                        <div className="text-xs text-gray-500">Note</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {association.category}
                      </span>
                      <span className="text-sm font-medium text-gifall-green">{association.totalDonations}</span>
                    </div>

                    <a
                      href={`/donateur/dons/nouveau?association=${association.id}`}
                      className="block w-full text-center px-4 py-2 bg-gifall-green text-white font-medium rounded-lg hover:bg-gifall-green-dark transition-colors"
                    >
                      Soutenir
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {filteredAssociations.length === 0 && (
              <div className="text-center py-16">
                <div className="text-gray-400 text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Aucune association trouvée</h3>
                <p className="text-gray-600 text-lg">Essayez de modifier vos critères de recherche.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Votre Association Souhaite <span className="text-gifall-yellow">Nous Rejoindre</span> ?
            </h2>
            <p className="text-xl opacity-90 mb-8 leading-relaxed">
              Rejoignez notre réseau d'associations partenaires et bénéficiez de notre plateforme 
              pour collecter des dons et gérer vos projets en toute transparence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/register?type=association"
                className="inline-flex items-center justify-center px-8 py-4 bg-gifall-yellow text-gifall-green font-bold rounded-full hover:bg-yellow-300 transition-all transform hover:scale-105"
              >
                <Users className="w-5 h-5 mr-2" />
                Devenir Partenaire
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-gifall-green transition-all"
              >
                En Savoir Plus
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
export default Associations ;