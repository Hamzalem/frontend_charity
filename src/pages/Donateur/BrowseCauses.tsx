// src/pages/Donateur/BrowseCauses.tsx
import React, { useState } from 'react';
import { Search, Filter, MapPin, Heart, Users, Clock, TrendingUp } from 'lucide-react';

interface Cause {
  id: number;
  title: string;
  description: string;
  category: string;
  location: string;
  organization: string;
  image: string;
  target: number;
  raised: number;
  donors: number;
  daysLeft: number;
  urgent?: boolean;
  trending?: boolean;
  verified: boolean;
}

const BrowseCauses: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedAssociation, setSelectedAssociation] = useState('all');
  const [sortBy, setSortBy] = useState('trending');

  // Causes/Projets spécifiques des associations de votre application
  const causes: Cause[] = [
    // Causes de Hope Foundation
    {
      id: 1,
      title: "Construction d'École Primaire",
      description: "Building a new school in rural Morocco to provide education for 200+ children",
      category: "Éducation",
      location: "Maroc",
      organization: "Hope Foundation",
      image: "🏫",
      target: 25000,
      raised: 18750,
      donors: 234,
      daysLeft: 23,
      trending: true,
      verified: true
    },
    // Causes d'Éducation Sans Frontières
    {
      id: 2,
      title: "Programme d'Alphabétisation Rurale",
      description: "Améliorer l'accès à l'éducation dans les zones rurales",
      category: "Éducation",
      location: "Maroc",
      organization: "Éducation Sans Frontières",
      image: "📚",
      target: 15000,
      raised: 12500,
      donors: 156,
      daysLeft: 45,
      verified: true
    },
    {
      id: 3,
      title: "Équipement Scolaire",
      description: "Fourniture de matériel scolaire pour 500 élèves",
      category: "Éducation",
      location: "Maroc",
      organization: "Éducation Sans Frontières",
      image: "✏️",
      target: 8000,
      raised: 6200,
      donors: 89,
      daysLeft: 30,
      verified: true
    },
    // Causes de Soins Pour Tous
    {
      id: 4,
      title: "Soins Médicaux d'Urgence",
      description: "Fournir des soins médicaux aux communautés défavorisées",
      category: "Santé",
      location: "Sénégal",
      organization: "Soins Pour Tous",
      image: "🚑",
      target: 20000,
      raised: 15200,
      donors: 98,
      daysLeft: 12,
      urgent: true,
      verified: true
    },
    {
      id: 5,
      title: "Formation Personnel Médical",
      description: "Former du personnel médical local",
      category: "Santé",
      location: "Sénégal",
      organization: "Soins Pour Tous",
      image: "👩‍⚕️",
      target: 12000,
      raised: 8900,
      donors: 67,
      daysLeft: 38,
      verified: true
    },
    // Causes de Planète Verte
    {
      id: 6,
      title: "Reforestation Madagascar",
      description: "Protection de l'environnement et développement durable",
      category: "Environnement",
      location: "Madagascar",
      organization: "Planète Verte",
      image: "🌳",
      target: 18000,
      raised: 14200,
      donors: 124,
      daysLeft: 55,
      trending: true,
      verified: true
    },
    {
      id: 7,
      title: "Compostage Communautaire",
      description: "Installation de systèmes de compostage dans 10 villages",
      category: "Environnement",
      location: "Madagascar",
      organization: "Planète Verte",
      image: "♻️",
      target: 10000,
      raised: 7500,
      donors: 78,
      daysLeft: 42,
      verified: true
    },
    // Causes d'Aide Alimentaire Plus
    {
      id: 8,
      title: "Repas Nutritifs pour Enfants",
      description: "Lutter contre la faim et la malnutrition",
      category: "Alimentation",
      location: "Mali",
      organization: "Aide Alimentaire Plus",
      image: "🍎",
      target: 25000,
      raised: 19800,
      donors: 203,
      daysLeft: 28,
      trending: true,
      verified: true
    },
    {
      id: 9,
      title: "Jardins Potagers Scolaires",
      description: "Création de jardins potagers dans 15 écoles",
      category: "Alimentation",
      location: "Mali",
      organization: "Aide Alimentaire Plus",
      image: "🥬",
      target: 12000,
      raised: 8600,
      donors: 134,
      daysLeft: 35,
      verified: true
    },
    // Causes de Toit Pour Tous
    {
      id: 10,
      title: "Logements d'Urgence",
      description: "Construction de logements sociaux",
      category: "Logement",
      location: "Burkina Faso",
      organization: "Toit Pour Tous",
      image: "🏠",
      target: 30000,
      raised: 12500,
      donors: 67,
      daysLeft: 60,
      urgent: true,
      verified: true
    },
    {
      id: 11,
      title: "Réhabilitation Habitat",
      description: "Rénovation de 20 maisons endommagées",
      category: "Logement",
      location: "Burkina Faso",
      organization: "Toit Pour Tous",
      image: "🔨",
      target: 18000,
      raised: 9200,
      donors: 45,
      daysLeft: 48,
      verified: true
    },
    // Causes de Protection de l'Enfance
    {
      id: 12,
      title: "Protection Enfants des Rues",
      description: "Protéger les enfants vulnérables",
      category: "Enfance",
      location: "Côte d'Ivoire",
      organization: "Protection de l'Enfance",
      image: "👶",
      target: 22000,
      raised: 16800,
      donors: 189,
      daysLeft: 31,
      verified: true
    },
    {
      id: 13,
      title: "Centre d'Accueil Temporaire",
      description: "Construction d'un centre d'accueil pour enfants",
      category: "Enfance",
      location: "Côte d'Ivoire",
      organization: "Protection de l'Enfance",
      image: "🏢",
      target: 35000,
      raised: 21400,
      donors: 156,
      daysLeft: 52,
      verified: true
    },
    // Causes d'Eau Pour Tous
    {
      id: 14,
      title: "Puits d'Eau Potable",
      description: "Installation de puits et systèmes d'eau potable dans 5 villages",
      category: "Eau",
      location: "Niger",
      organization: "Eau Pour Tous",
      image: "💧",
      target: 40000,
      raised: 32500,
      donors: 278,
      daysLeft: 25,
      trending: true,
      verified: true
    },
    {
      id: 15,
      title: "Système d'Assainissement",
      description: "Installation de systèmes d'assainissement dans 8 villages",
      category: "Eau",
      location: "Niger",
      organization: "Eau Pour Tous",
      image: "🚰",
      target: 28000,
      raised: 18900,
      donors: 167,
      daysLeft: 40,
      verified: true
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

  // Liste des associations de votre application
  const associations = [
    'all',
    'Hope Foundation',
    'Éducation Sans Frontières',
    'Soins Pour Tous',
    'Planète Verte',
    'Aide Alimentaire Plus',
    'Toit Pour Tous',
    'Protection de l\'Enfance',
    'Eau Pour Tous'
  ];

  const filteredCauses = causes.filter(cause => {
    const matchesSearch = cause.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cause.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || cause.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || cause.location === selectedLocation;
    const matchesAssociation = selectedAssociation === 'all' || cause.organization === selectedAssociation;
    
    return matchesSearch && matchesCategory && matchesLocation && matchesAssociation;
  });

  const sortedCauses = [...filteredCauses].sort((a, b) => {
    switch (sortBy) {
      case 'trending':
        return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
      case 'urgent':
        return (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0);
      case 'progress':
        return (b.raised / b.target) - (a.raised / a.target);
      case 'newest':
        return b.daysLeft - a.daysLeft;
      default:
        return 0;
    }
  });

  const urgentCauses = causes.filter(c => c.urgent);
  const trendingCauses = causes.filter(c => c.trending);

  const getProgressPercentage = (raised: number, target: number) => {
    return Math.min((raised / target) * 100, 100);
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec navigation donateur */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gifall-green rounded-full flex items-center justify-center text-white font-bold">
                  W
                </div>
                <span className="text-xl font-bold text-gray-900">WeCare</span>
                <span className="text-sm text-gray-500">Dashboard</span>
              </div>
              <nav className="hidden md:flex space-x-6">
                <a href="/donateur/dashboard" className="text-gray-600 hover:text-gifall-green font-medium">Dashboard</a>
                <a href="/donateur/dons/nouveau" className="text-gray-600 hover:text-gifall-green font-medium">Make Donation</a>
                <a href="/donateur/dons/historique" className="text-gray-600 hover:text-gifall-green font-medium">History</a>
                <a href="/donateur/browse-causes" className="text-gifall-green font-medium border-b-2 border-gifall-green">Browse Causes</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                JD
              </div>
              <span className="text-gray-700 font-medium">John Doe</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Explorez les <span className="text-gifall-yellow">Causes</span>
            </h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Découvrez tous les projets actifs de nos associations partenaires et soutenez les causes qui vous tiennent à cœur.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-gifall-green mb-2">{causes.length}</div>
              <div className="text-gray-600">Causes Actives</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-red-600 mb-2">{urgentCauses.length}</div>
              <div className="text-gray-600">Causes Urgentes</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-blue-600 mb-2">{trendingCauses.length}</div>
              <div className="text-gray-600">Tendances</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {formatAmount(causes.reduce((sum, c) => sum + c.raised, 0))}
              </div>
              <div className="text-gray-600">Total Collecté</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Trouvez la Cause Parfaite
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher une cause..."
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
                  <option value="all">Toutes catégories</option>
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
                  <option value="all">Tous les pays</option>
                  {locations.slice(1).map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              {/* Association Filter */}
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  value={selectedAssociation}
                  onChange={(e) => setSelectedAssociation(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-gifall-green appearance-none"
                >
                  <option value="all">Toutes associations</option>
                  {associations.slice(1).map(association => (
                    <option key={association} value={association}>{association}</option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div className="relative">
                <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-gifall-green appearance-none"
                >
                  <option value="trending">Tendances</option>
                  <option value="urgent">Urgents</option>
                  <option value="progress">Plus avancés</option>
                  <option value="newest">Plus récents</option>
                </select>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSelectedLocation('all');
                  setSelectedAssociation('all');
                  setSortBy('trending');
                }}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Urgent Causes Section */}
      {urgentCauses.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <h2 className="text-4xl font-bold text-gray-800">
                  Causes <span className="text-red-600">Urgentes</span>
                </h2>
              </div>
              <p className="text-lg text-gray-600">
                Ces projets ont besoin de votre aide immédiate pour atteindre leurs objectifs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {urgentCauses.slice(0, 3).map((cause) => (
                <div 
                  key={cause.id}
                  className="bg-white rounded-2xl shadow-xl border-2 border-red-200 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div className="relative">
                    <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
                      <div className="absolute top-4 right-4">
                        <span className="bg-gifall-yellow text-red-900 px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                          🚨 URGENT
                        </span>
                      </div>
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{cause.image}</div>
                      <h3 className="text-xl font-bold mb-2">{cause.title}</h3>
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>{cause.location}</span>
                        <span>•</span>
                        <span>{cause.organization}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-gray-600 mb-4 leading-relaxed">{cause.description}</p>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium">{formatAmount(cause.raised)}</span>
                        <span className="text-gray-500">{formatAmount(cause.target)}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${getProgressPercentage(cause.raised, cause.target)}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                        <span>{Math.round(getProgressPercentage(cause.raised, cause.target))}% atteint</span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {cause.daysLeft} jours restants
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{cause.donors} donateurs</span>
                      </div>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {cause.category}
                      </span>
                    </div>

                    <a
                      href={`/donateur/dons/nouveau?cause=${cause.id}`}
                      className="block w-full text-center px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      <Heart className="w-5 h-5 inline mr-2" />
                      Donner Maintenant
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Causes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold text-gray-800">
              Toutes les <span className="text-gifall-green">Causes</span> ({sortedCauses.length})
            </h2>
            <div className="text-sm text-gray-600">
              Triées par {sortBy === 'trending' ? 'tendances' : sortBy === 'urgent' ? 'urgence' : sortBy === 'progress' ? 'progression' : 'nouveautés'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCauses.map((cause) => (
              <div 
                key={cause.id}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className={`p-6 text-white bg-gradient-to-r ${
                  cause.urgent ? 'from-red-500 to-red-600' :
                  cause.trending ? 'from-gifall-green to-gifall-green-dark' :
                  'from-gray-500 to-gray-600'
                }`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-3xl group-hover:scale-110 transition-transform duration-300">{cause.image}</div>
                    <div className="flex flex-col space-y-1">
                      {cause.urgent && (
                        <span className="bg-gifall-yellow text-red-900 px-2 py-1 rounded-full text-xs font-bold">
                          🚨 Urgent
                        </span>
                      )}
                      {cause.trending && (
                        <span className="bg-green-400 text-green-900 px-2 py-1 rounded-full text-xs font-bold">
                          📈 Tendance
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 line-clamp-2">{cause.title}</h3>
                  <div className="flex items-center space-x-2 text-sm opacity-90">
                    <MapPin className="w-4 h-4" />
                    <span>{cause.location}</span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{cause.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">{formatAmount(cause.raised)}</span>
                      <span className="text-gray-500">{formatAmount(cause.target)}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          cause.urgent ? 'bg-gradient-to-r from-red-500 to-red-600' :
                          cause.trending ? 'bg-gradient-to-r from-gifall-green to-gifall-green-dark' :
                          'bg-gradient-to-r from-gray-500 to-gray-600'
                        }`}
                        style={{ width: `${getProgressPercentage(cause.raised, cause.target)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center mt-2 text-xs text-gray-600">
                      <span>{Math.round(getProgressPercentage(cause.raised, cause.target))}% atteint</span>
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {cause.daysLeft}j restants
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{cause.donors}</span>
                    </div>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {cause.category}
                    </span>
                  </div>

                  <div className="flex space-x-2">
                    <a
                      href={`/donateur/dons/nouveau?cause=${cause.id}`}
                      className="flex-1 text-center px-4 py-2 bg-gifall-green text-white font-medium rounded-lg hover:bg-gifall-green-dark transition-colors text-sm"
                    >
                      Donner
                    </a>
                    <button
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {sortedCauses.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Aucune cause trouvée</h3>
              <p className="text-gray-600 text-lg">Essayez de modifier vos critères de recherche.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Vous ne trouvez pas <span className="text-gifall-yellow">votre cause</span> ?
          </h2>
          <p className="text-xl opacity-90 mb-8 leading-relaxed">
            Explorez toutes nos associations partenaires ou contactez-nous pour découvrir d'autres projets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/associations"
              className="inline-flex items-center justify-center px-8 py-4 bg-gifall-yellow text-gifall-green font-bold rounded-full hover:bg-yellow-300 transition-all transform hover:scale-105"
            >
              <Users className="w-5 h-5 mr-2" />
              Voir Toutes les Associations
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-gifall-green transition-all"
            >
              Nous Contacter
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrowseCauses;