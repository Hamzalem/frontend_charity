// src/pages/Donateur/Impact.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Heart, Users, Droplet, Home, BookOpen, Award, TrendingUp, Calendar, MapPin, Share2, Download, Bell, ChevronDown, Menu } from 'lucide-react';

interface ImpactStats {
  totalDonated: number;
  livesImpacted: number;
  projectsSupported: number;
  monthsActive: number;
}

interface ProjectImpact {
  id: number;
  name: string;
  association: string;
  category: string;
  yourDonation: number;
  totalRaised: number;
  beneficiaries: number;
  status: 'completed' | 'ongoing' | 'urgent';
  impact: string;
  image: string;
  location: string;
  completionDate?: string;
}

interface ImpactMetric {
  icon: React.ElementType;
  label: string;
  value: string;
  description: string;
  color: string;
}

const ImpactPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'year' | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const stats: ImpactStats = {
    totalDonated: 2450,
    livesImpacted: 187,
    projectsSupported: 12,
    monthsActive: 8
  };

  const impactMetrics: ImpactMetric[] = [
    {
      icon: Droplet,
      label: "Accès à l'eau potable",
      value: "45 personnes",
      description: "Grâce à vos dons pour les projets d'eau",
      color: "text-blue-600"
    },
    {
      icon: BookOpen,
      label: "Éducation",
      value: "23 enfants",
      description: "Scolarisés pendant une année complète",
      color: "text-green-600"
    },
    {
      icon: Home,
      label: "Logement",
      value: "8 familles",
      description: "Relogées dans des conditions décentes",
      color: "text-orange-600"
    },
    {
      icon: Heart,
      label: "Santé",
      value: "67 consultations",
      description: "Médicales prises en charge",
      color: "text-red-600"
    }
  ];

  const projectsImpacted: ProjectImpact[] = [
    {
      id: 1,
      name: "Puits du Village d'Agadir",
      association: "Eau Pour Tous",
      category: "Eau",
      yourDonation: 500,
      totalRaised: 12000,
      beneficiaries: 300,
      status: 'completed',
      impact: "300 villageois ont maintenant accès à l'eau potable à moins de 100m de chez eux",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop",
      location: "Agadir, Maroc",
      completionDate: "Mars 2024"
    },
    {
      id: 2,
      name: "École Primaire Al Amal",
      association: "Éducation Pour Tous",
      category: "Éducation",
      yourDonation: 300,
      totalRaised: 8500,
      beneficiaries: 120,
      status: 'ongoing',
      impact: "120 enfants bénéficient de nouveaux matériels scolaires et de cours de soutien",
      image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=300&h=200&fit=crop",
      location: "Casablanca, Maroc"
    },
    {
      id: 3,
      name: "Centres de Santé Mobile",
      association: "Médecins Sans Frontières Maroc",
      category: "Santé",
      yourDonation: 750,
      totalRaised: 25000,
      beneficiaries: 500,
      status: 'ongoing',
      impact: "500 personnes dans les zones rurales reçoivent des soins médicaux gratuits",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=300&h=200&fit=crop",
      location: "Zones rurales, Maroc"
    }
  ];

  const categories = ['all', 'Eau', 'Éducation', 'Santé', 'Logement'];

  const filteredProjects = selectedCategory === 'all' 
    ? projectsImpacted 
    : projectsImpacted.filter(project => project.category === selectedCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'ongoing': return 'bg-blue-100 text-blue-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Terminé';
      case 'ongoing': return 'En cours';
      case 'urgent': return 'Urgent';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header WeCare Style */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo et Navigation */}
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gifall-green rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">W</span>
                </div>
                <span className="text-xl font-bold text-gray-900">
                  We<span className="text-gifall-green">Care</span>
                </span>
              </div>
              
              <nav className="hidden md:flex space-x-6">
                <Link 
                  to="/donateur/dashboard" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Dashboard
                </Link>
                <Link 
                  to="/donateur/dons/nouveau" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Make Donation
                </Link>
                <Link 
                  to="/donateur/dons/historique" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  History
                </Link>
                <Link 
                  to="/donateur/browse-causes" 
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Browse Causes
                </Link>
                <Link 
                  to="/donateur/impact" 
                  className="text-gifall-green font-medium hover:text-green-700 transition-colors"
                >
                  Impact Report
                </Link>
              </nav>
            </div>

            {/* Profile Section */}
            <div className="flex items-center space-x-4">
              {/* Notification Bell */}
              <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">JD</span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-medium text-gray-900">John Doe</p>
                    <p className="text-xs text-gray-500">Donor</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </button>

                {/* Dropdown Menu */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
                    <Link
                      to="/donateur/profil"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setShowProfileMenu(false)}
                    >
                      <Users className="h-4 w-4" />
                      <span>Mon Profil</span>
                    </Link>
                    <Link
                      to="/donateur/impact"
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gifall-green hover:bg-gray-100 transition-colors"
                      onClick={() => setShowProfileMenu(false)}
                    >
                      <TrendingUp className="h-4 w-4" />
                      <span>Impact Report</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2 text-gray-600 hover:text-gray-900">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🌟 Votre Impact
          </h1>
          <p className="text-lg text-gray-600">
            Découvrez comment vos dons transforment des vies et créent un impact positif durable
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <button className="flex items-center space-x-2 px-6 py-3 bg-gifall-green text-white rounded-lg hover:bg-green-700 transition-colors">
            <Share2 className="h-4 w-4" />
            <span>Partager mon impact</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" />
            <span>Télécharger le rapport</span>
          </button>
        </div>

        {/* Période Filter */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">📊 Résumé de votre impact</h2>
            <div className="flex space-x-2">
              {[
                { key: 'month', label: 'Ce mois' },
                { key: 'year', label: 'Cette année' },
                { key: 'all', label: 'Depuis le début' }
              ].map((period) => (
                <button
                  key={period.key}
                  onClick={() => setSelectedPeriod(period.key as 'month' | 'year' | 'all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedPeriod === period.key
                      ? 'bg-gifall-green text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {period.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Total donné</p>
                  <p className="text-2xl font-bold text-green-900">€{stats.totalDonated.toLocaleString()}</p>
                </div>
                <div className="h-12 w-12 bg-green-200 rounded-lg flex items-center justify-center">
                  <Heart className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">Vies impactées</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.livesImpacted}</p>
                </div>
                <div className="h-12 w-12 bg-blue-200 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-6 border border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-600">Projets soutenus</p>
                  <p className="text-2xl font-bold text-purple-900">{stats.projectsSupported}</p>
                </div>
                <div className="h-12 w-12 bg-purple-200 rounded-lg flex items-center justify-center">
                  <Award className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-6 border border-orange-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-600">Mois d'activité</p>
                  <p className="text-2xl font-bold text-orange-900">{stats.monthsActive}</p>
                </div>
                <div className="h-12 w-12 bg-orange-200 rounded-lg flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Impact par Catégorie */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">🎯 Impact par domaine</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4`}>
                    <Icon className={`h-8 w-8 ${metric.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{metric.value}</h3>
                  <p className="text-sm font-medium text-gray-700 mb-1">{metric.label}</p>
                  <p className="text-xs text-gray-500">{metric.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Projets Soutenus */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">🚀 Projets que vous soutenez</h2>
            <div className="flex space-x-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-gifall-green text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category === 'all' ? 'Tous' : category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {getStatusText(project.status)}
                    </span>
                    <span className="text-sm text-gray-500">{project.category}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{project.association}</p>

                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <MapPin className="h-4 w-4 mr-1" />
                    {project.location}
                    {project.completionDate && (
                      <>
                        <span className="mx-2">•</span>
                        <Calendar className="h-4 w-4 mr-1" />
                        {project.completionDate}
                      </>
                    )}
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Votre contribution</span>
                      <span className="font-semibold text-gifall-green">€{project.yourDonation}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Total collecté</span>
                      <span className="font-semibold">€{project.totalRaised.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Bénéficiaires</span>
                      <span className="font-semibold text-blue-600">{project.beneficiaries} personnes</span>
                    </div>
                  </div>

                  <div className="p-4 bg-green-50 rounded-lg mb-4">
                    <p className="text-sm text-green-800">
                      <strong>Impact réalisé :</strong> {project.impact}
                    </p>
                  </div>

                  <div className="flex space-x-2">
                    <Link
                      to={`/projet/${project.id}`}
                      className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors text-center"
                    >
                      Voir le projet
                    </Link>
                    <Link
                      to="/donateur/dons/nouveau"
                      className="flex-1 bg-gifall-green text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors text-center"
                    >
                      Soutenir encore
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-gifall-green to-green-600 rounded-lg p-8 mt-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            🌟 Continuez à transformer des vies !
          </h2>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Votre générosité fait déjà une différence énorme. Ensemble, nous pouvons avoir un impact encore plus grand.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/donateur/dons/nouveau"
              className="bg-white text-gifall-green px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Faire un nouveau don
            </Link>
            <Link
              to="/donateur/browse-causes"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gifall-green transition-colors"
            >
              Découvrir d'autres causes
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ImpactPage;