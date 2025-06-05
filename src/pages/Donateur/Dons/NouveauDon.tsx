// src/pages/Donateur/Dons/NouveauDon.tsx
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
  CreditCard,
  Shield,
  Star,
  MapPin,
  Target,
  Calendar,
  CheckCircle,
  ArrowRight,
  Info
} from 'lucide-react';

export default function NouveauDon() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedAssociation, setSelectedAssociation] = useState('');
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isRecurring, setIsRecurring] = useState(false);
  const [frequency, setFrequency] = useState('monthly');

  const suggestedAmounts = [25, 50, 100, 250];

  const associations = [
    {
      id: 'hope-foundation',
      name: 'Hope Foundation',
      category: 'Éducation',
      location: 'Marrakech, Maroc',
      rating: 4.9,
      project: 'Construction École Primaire',
      raised: 18750,
      goal: 25000,
      beneficiaries: 150,
      image: '/api/placeholder/80/80'
    },
    {
      id: 'education-frontiers',
      name: 'Éducation Sans Frontières',
      category: 'Éducation',
      location: 'Casablanca, Maroc',
      rating: 4.8,
      project: 'Programme Alphabétisation',
      raised: 12500,
      goal: 20000,
      beneficiaries: 200,
      image: '/api/placeholder/80/80'
    },
    {
      id: 'health-for-all',
      name: 'Soins Pour Tous',
      category: 'Santé',
      location: 'Rabat, Maroc',
      rating: 4.7,
      project: 'Clinique Mobile',
      raised: 8900,
      goal: 15000,
      beneficiaries: 300,
      image: '/api/placeholder/80/80'
    }
  ];

  const handleAmountSelect = (amount: number) => {
    setDonationAmount(amount.toString());
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setDonationAmount('');
  };

  const getCurrentAmount = () => {
    return customAmount || donationAmount;
  };

  const selectedAssociationData = associations.find(a => a.id === selectedAssociation);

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
              <Link to="/donateur/dons/nouveau" className="text-gifall-green font-medium border-b-2 border-gifall-green">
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
                    <Link to="/donateur/profil" className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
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
              <Link to="/donateur/dons/nouveau" className="block px-3 py-2 text-gifall-green font-medium bg-gifall-green/10">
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Faire un Don WeCare</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Chaque don compte. Soutenez les causes qui vous tiennent à cœur et créez un impact durable.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Donation Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Step 1: Select Association */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-gifall-green text-white rounded-full flex items-center justify-center font-bold mr-3">
                  1
                </div>
                <h2 className="text-xl font-bold text-gray-900">Choisir une Association</h2>
              </div>

              <div className="space-y-4">
                {associations.map((association) => (
                  <div
                    key={association.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedAssociation === association.id
                        ? 'border-gifall-green bg-gifall-green/5'
                        : 'border-gray-200 hover:border-gifall-green/50'
                    }`}
                    onClick={() => setSelectedAssociation(association.id)}
                  >
                    <div className="flex items-start space-x-4">
                      <img
                        src={association.image}
                        alt={association.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900">{association.name}</h3>
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600 ml-1">{association.rating}</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{association.project}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {association.location}
                          </span>
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {association.beneficiaries} bénéficiaires
                          </span>
                          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                            {association.category}
                          </span>
                        </div>
                        <div className="mt-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">Collecté: {association.raised}€</span>
                            <span className="text-gray-600">Objectif: {association.goal}€</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-gifall-green to-gifall-yellow h-2 rounded-full transition-all duration-500"
                              style={{ width: `${(association.raised / association.goal) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Choose Amount */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-gifall-green text-white rounded-full flex items-center justify-center font-bold mr-3">
                  2
                </div>
                <h2 className="text-xl font-bold text-gray-900">Montant du Don</h2>
              </div>

              <div className="space-y-6">
                {/* Suggested Amounts */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Montants suggérés</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {suggestedAmounts.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => handleAmountSelect(amount)}
                        className={`p-4 border-2 rounded-lg font-semibold transition-all ${
                          donationAmount === amount.toString()
                            ? 'border-gifall-green bg-gifall-green text-white'
                            : 'border-gray-200 text-gray-700 hover:border-gifall-green'
                        }`}
                      >
                        {amount}€
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Montant personnalisé</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      placeholder="Entrez un montant"
                      className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                    />
                    <span className="absolute left-3 top-3 text-gray-500">€</span>
                  </div>
                </div>

                {/* Recurring Donation */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="recurring"
                      checked={isRecurring}
                      onChange={(e) => setIsRecurring(e.target.checked)}
                      className="mt-1 rounded text-gifall-green focus:ring-gifall-green"
                    />
                    <div className="flex-1">
                      <label htmlFor="recurring" className="font-medium text-gray-900 cursor-pointer">
                        Don récurrent
                      </label>
                      <p className="text-sm text-gray-600 mt-1">
                        Multipliez votre impact avec un don automatique chaque mois
                      </p>
                      {isRecurring && (
                        <select
                          value={frequency}
                          onChange={(e) => setFrequency(e.target.value)}
                          className="mt-2 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                        >
                          <option value="monthly">Mensuel</option>
                          <option value="quarterly">Trimestriel</option>
                          <option value="yearly">Annuel</option>
                        </select>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-gifall-green text-white rounded-full flex items-center justify-center font-bold mr-3">
                  3
                </div>
                <h2 className="text-xl font-bold text-gray-900">Méthode de Paiement</h2>
              </div>

              <div className="space-y-4">
                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'border-gifall-green bg-gifall-green/5'
                      : 'border-gray-200 hover:border-gifall-green/50'
                  }`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <div className="flex items-center space-x-3">
                    <CreditCard className="h-5 w-5 text-gifall-green" />
                    <span className="font-medium">Carte bancaire</span>
                    <div className="flex space-x-2 ml-auto">
                      <img src="/api/placeholder/30/20" alt="Visa" className="h-5" />
                      <img src="/api/placeholder/30/20" alt="Mastercard" className="h-5" />
                    </div>
                  </div>
                </div>

                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    paymentMethod === 'paypal'
                      ? 'border-gifall-green bg-gifall-green/5'
                      : 'border-gray-200 hover:border-gifall-green/50'
                  }`}
                  onClick={() => setPaymentMethod('paypal')}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-blue-600 rounded"></div>
                    <span className="font-medium">PayPal</span>
                  </div>
                </div>

                <div
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    paymentMethod === 'bank'
                      ? 'border-gifall-green bg-gifall-green/5'
                      : 'border-gray-200 hover:border-gifall-green/50'
                  }`}
                  onClick={() => setPaymentMethod('bank')}
                >
                  <div className="flex items-center space-x-3">
                    <Building2 className="h-5 w-5 text-gifall-green" />
                    <span className="font-medium">Virement bancaire</span>
                  </div>
                </div>
              </div>

              {paymentMethod === 'card' && (
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Numéro de carte"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder="Nom sur la carte"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 sticky top-4">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Résumé du Don</h3>

              {selectedAssociationData && (
                <div className="mb-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <img
                      src={selectedAssociationData.image}
                      alt={selectedAssociationData.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{selectedAssociationData.name}</h4>
                      <p className="text-sm text-gray-600">{selectedAssociationData.project}</p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div className="flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {selectedAssociationData.location}
                    </div>
                    <div className="flex items-center">
                      <Target className="h-3 w-3 mr-1" />
                      {selectedAssociationData.beneficiaries} bénéficiaires
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Montant</span>
                  <span className="font-semibold">
                    {getCurrentAmount() ? `${getCurrentAmount()}€` : 'Non sélectionné'}
                  </span>
                </div>
                
                {isRecurring && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fréquence</span>
                    <span className="font-semibold capitalize">{frequency}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-gray-600">Frais de traitement</span>
                  <span className="font-semibold">Gratuit</span>
                </div>

                <hr />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-gifall-green">
                    {getCurrentAmount() ? `${getCurrentAmount()}€` : '0€'}
                  </span>
                </div>
              </div>

              <button
                disabled={!selectedAssociation || !getCurrentAmount()}
                className="w-full bg-gifall-green text-white py-3 rounded-lg font-semibold hover:bg-gifall-green-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <Heart className="h-5 w-5" />
                <span>Confirmer le Don</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="mt-4 flex items-center text-xs text-gray-500">
                <Shield className="h-4 w-4 mr-2" />
                <span>Paiement 100% sécurisé et certifié</span>
              </div>

              {/* Impact Preview */}
              {getCurrentAmount() && selectedAssociationData && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    <span className="font-semibold text-green-800">Impact Estimé</span>
                  </div>
                  <p className="text-sm text-green-700">
                    Votre don de {getCurrentAmount()}€ peut aider environ{' '}
                    <span className="font-bold">
                      {Math.floor((parseInt(getCurrentAmount()) / selectedAssociationData.goal) * selectedAssociationData.beneficiaries)}
                    </span>{' '}
                    personnes à bénéficier de ce projet.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-8 bg-blue-50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Info className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900">À propos de votre don</h4>
              <p className="text-sm text-blue-700 mt-1">
                WeCare garantit que 100% de votre don va directement aux projets sélectionnés. 
                Vous recevrez un reçu fiscal par email et pourrez suivre l'impact de votre contribution 
                dans votre tableau de bord.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}