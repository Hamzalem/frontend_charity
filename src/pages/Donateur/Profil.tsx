// src/pages/Donateur/Profil.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Users, 
  Building2, 
  Trophy, 
  Bell, 
  Search, 
  BarChart3, 
  User, 
  Settings, 
  LogOut, 
  ChevronDown, 
  Menu,
  Edit,
  Save,
  Camera,
  Shield,
  CreditCard,
  Globe,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  Award,
  Target
} from 'lucide-react';

export default function DonateurProfil() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+33 6 12 34 56 78',
    address: '123 Rue de la Paix, 75001 Paris, France',
    birthDate: '1990-05-15',
    bio: 'Passionnée par l\'aide humanitaire et l\'éducation des enfants. Je crois fermement que chaque don peut changer une vie.',
    interests: ['Éducation', 'Santé', 'Environnement']
  });

  const donationStats = {
    totalDonated: '3,450€',
    totalDonations: 27,
    favoriteCause: 'Éducation',
    memberSince: 'Janvier 2024',
    impactScore: 95,
    badges: ['Donateur Régulier', 'Ambassadeur', 'Champion Éducation']
  };

  const recentActivity = [
    {
      id: 1,
      action: 'Don effectué',
      target: 'École Primaire - Hope Foundation',
      amount: '150€',
      date: '15/06/2024',
      status: 'Confirmé'
    },
    {
      id: 2,
      action: 'Profil mis à jour',
      target: 'Informations personnelles',
      date: '10/06/2024',
      status: 'Confirmé'
    },
    {
      id: 3,
      action: 'Don effectué',
      target: 'Soins Médicaux - Santé Pour Tous',
      amount: '80€',
      date: '05/06/2024',
      status: 'Confirmé'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Logic to save data
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-gifall-green to-gifall-green-dark rounded-lg flex items-center justify-center">
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">WeCare</span>
              </Link>
            </div>

            {/* Navigation Desktop */}
            <nav className="hidden md:flex space-x-8">
              <Link to="/donateur/dashboard" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Dashboard
              </Link>
              <Link to="/donateur/dons/nouveau" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Faire un Don
              </Link>
              <Link to="/donateur/browse-causes" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Browse Causes
              </Link>
              <Link to="/donateur/impact" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Mon Impact
              </Link>
              <Link to="/donateur/dons/historique" className="text-gray-600 hover:text-gifall-green font-medium transition-colors">
                Historique
              </Link>
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-gifall-green transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-gifall-green transition-colors"
                >
                  <User className="h-5 w-5" />
                  <span className="hidden sm:block font-medium">Sarah Johnson</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                    <Link to="/donateur/profil" className="flex items-center px-4 py-2 text-gifall-green bg-gifall-green/10 font-medium">
                      <User className="h-4 w-4 mr-2" />
                      Mon Profil
                    </Link>
                    <Link to="/donateur/dashboard" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
                      <Settings className="h-4 w-4 mr-2" />
                      Paramètres
                    </Link>
                    <hr className="my-2" />
                    <button className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50">
                      <LogOut className="h-4 w-4 mr-2" />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gifall-green"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link to="/donateur/dashboard" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Dashboard
              </Link>
              <Link to="/donateur/dons/nouveau" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Faire un Don
              </Link>
              <Link to="/donateur/browse-causes" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Browse Causes
              </Link>
              <Link to="/donateur/impact" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Mon Impact
              </Link>
              <Link to="/donateur/dons/historique" className="block px-3 py-2 text-gray-600 hover:text-gifall-green font-medium">
                Historique
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gifall-green to-gifall-green-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
            <div className="relative">
              <img 
                src="/api/placeholder/120/120" 
                alt="Profile"
                className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-lg"
              />
              <button className="absolute bottom-0 right-0 bg-gifall-yellow text-gray-900 p-2 rounded-full hover:bg-yellow-400 transition-colors">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {formData.firstName} {formData.lastName}
              </h1>
              <p className="text-green-100 text-lg mb-4">Donateur WeCare</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                <div className="bg-white/20 px-3 py-1 rounded-full flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Membre depuis {donationStats.memberSince}
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full flex items-center">
                  <Trophy className="h-4 w-4 mr-1" />
                  Score Impact: {donationStats.impactScore}/100
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 text-center">
            <Heart className="h-8 w-8 text-gifall-green mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{donationStats.totalDonated}</p>
            <p className="text-sm text-gray-600">Total Donné</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 text-center">
            <Target className="h-8 w-8 text-gifall-yellow mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{donationStats.totalDonations}</p>
            <p className="text-sm text-gray-600">Donations</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 text-center">
            <Award className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{donationStats.favoriteCause}</p>
            <p className="text-sm text-gray-600">Cause Favorite</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 text-center">
            <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{donationStats.badges.length}</p>
            <p className="text-sm text-gray-600">Badges Gagnés</p>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white rounded-xl shadow-sm mb-8 border border-gray-100">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('general')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'general'
                    ? 'border-gifall-green text-gifall-green'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Informations Générales
              </button>
              <button
                onClick={() => setActiveTab('security')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'security'
                    ? 'border-gifall-green text-gifall-green'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Sécurité
              </button>
              <button
                onClick={() => setActiveTab('preferences')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'preferences'
                    ? 'border-gifall-green text-gifall-green'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Préférences
              </button>
              <button
                onClick={() => setActiveTab('activity')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'activity'
                    ? 'border-gifall-green text-gifall-green'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Activité Récente
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold text-gray-900">Informations Personnelles</h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center space-x-2 bg-gifall-green text-white px-4 py-2 rounded-lg hover:bg-gifall-green-dark transition-colors"
                  >
                    {isEditing ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                    <span>{isEditing ? 'Sauvegarder' : 'Modifier'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{formData.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{formData.lastName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg flex items-center">
                        <Mail className="h-4 w-4 mr-2 text-gray-500" />
                        {formData.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-gray-500" />
                        {formData.phone}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                        {formData.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date de Naissance</label>
                    {isEditing ? (
                      <input
                        type="date"
                        name="birthDate"
                        value={formData.birthDate}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                      />
                    ) : (
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{formData.birthDate}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                  {isEditing ? (
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                    />
                  ) : (
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-lg">{formData.bio}</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Paramètres de Sécurité</h2>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Mot de passe</h3>
                        <p className="text-sm text-gray-600">Dernière modification il y a 3 mois</p>
                      </div>
                      <button className="bg-gifall-green text-white px-4 py-2 rounded-lg hover:bg-gifall-green-dark transition-colors">
                        Changer
                      </button>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Authentification à deux facteurs</h3>
                        <p className="text-sm text-gray-600">Sécurisez votre compte avec 2FA</p>
                      </div>
                      <button className="bg-gifall-yellow text-gray-900 px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                        Activer
                      </button>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Sessions actives</h3>
                        <p className="text-sm text-gray-600">Gérez vos connexions</p>
                      </div>
                      <button className="text-gifall-green hover:text-gifall-green-dark font-medium">
                        Voir
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Préférences</h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Centres d'intérêt</h3>
                    <div className="flex flex-wrap gap-2">
                      {formData.interests.map((interest, index) => (
                        <span key={index} className="bg-gifall-green text-white px-3 py-1 rounded-full text-sm">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="rounded text-gifall-green focus:ring-gifall-green" />
                        <span className="ml-2 text-gray-700">Nouvelles opportunités de dons</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="rounded text-gifall-green focus:ring-gifall-green" />
                        <span className="ml-2 text-gray-700">Mises à jour des projets soutenus</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded text-gifall-green focus:ring-gifall-green" />
                        <span className="ml-2 text-gray-700">Newsletter mensuelle</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Activité Récente</h2>
                
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{activity.action}</h3>
                        <p className="text-sm text-gray-600">{activity.target}</p>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </div>
                      <div className="text-right">
                        {activity.amount && (
                          <p className="font-bold text-gifall-green">{activity.amount}</p>
                        )}
                        <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          {activity.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Mes Badges</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {donationStats.badges.map((badge, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-gradient-to-r from-gifall-green to-gifall-green-dark rounded-lg text-white">
                <Award className="h-6 w-6" />
                <span className="font-medium">{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-gifall-green to-gifall-green-dark rounded-xl text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Prêt à Faire Plus ?</h2>
          <p className="text-green-100 mb-6">
            Explorez de nouvelles causes et continuez à faire la différence avec WeCare.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/donateur/dons/nouveau"
              className="bg-white text-gifall-green px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Faire un Don
            </Link>
            <Link 
              to="/donateur/browse-causes"
              className="bg-gifall-yellow text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Explorer les Causes
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}