// src/pages/Public/Register.tsx
import React, { useState, useEffect } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Link } from 'react-router-dom';

type UserType = 'donateur' | 'association';

interface DonateurFormData {
  // Données communes
  prenom: string;
  nom: string;
  email: string;
  motDePasse: string;
  confirmMotDePasse: string;
  telephone: string;
  
  // Données spécifiques donateur
  adresse: string;
  dateNaissance: string;
  profession: string;
}

interface AssociationFormData {
  // Données communes
  prenom: string;
  nom: string;
  email: string;
  motDePasse: string;
  confirmMotDePasse: string;
  telephone: string;
  
  // Données spécifiques association
  nomAssociation: string;
  adresse: string;
  siteWeb: string;
  domaineActivite: string;
  description: string;
  documentLegaux: File | null;
}

export const Register: React.FC = () => {
  const [userType, setUserType] = useState<UserType>('donateur');
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const [donateurData, setDonateurData] = useState<DonateurFormData>({
    prenom: '',
    nom: '',
    email: '',
    motDePasse: '',
    confirmMotDePasse: '',
    telephone: '',
    adresse: '',
    dateNaissance: '',
    profession: ''
  });

  const [associationData, setAssociationData] = useState<AssociationFormData>({
    prenom: '',
    nom: '',
    email: '',
    motDePasse: '',
    confirmMotDePasse: '',
    telephone: '',
    nomAssociation: '',
    adresse: '',
    siteWeb: '',
    domaineActivite: '',
    description: '',
    documentLegaux: null
  });

  // Détecter le type depuis l'URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const typeParam = urlParams.get('type');
    if (typeParam === 'association') {
      setUserType('association');
    } else {
      setUserType('donateur');
    }
  }, []);

  const getCurrentData = () => {
    return userType === 'donateur' ? donateurData : associationData;
  };

  const updateCurrentData = (field: string, value: string | File | null) => {
    if (userType === 'donateur') {
      setDonateurData(prev => ({ ...prev, [field]: value }));
    } else {
      setAssociationData(prev => ({ ...prev, [field]: value }));
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step: number) => {
    const newErrors: {[key: string]: string} = {};
    const data = getCurrentData();

    if (step === 1) {
      // Validation étape 1 : Informations personnelles
      if (!data.prenom.trim()) newErrors.prenom = 'Le prénom est requis';
      if (!data.nom.trim()) newErrors.nom = 'Le nom est requis';
      if (!data.email.trim()) {
        newErrors.email = 'L\'email est requis';
      } else if (!/\S+@\S+\.\S+/.test(data.email)) {
        newErrors.email = 'Email invalide';
      }
      if (!data.telephone.trim()) newErrors.telephone = 'Le téléphone est requis';
    } else if (step === 2) {
      // Validation étape 2 : Mot de passe et informations spécifiques
      if (!data.motDePasse) {
        newErrors.motDePasse = 'Le mot de passe est requis';
      } else if (data.motDePasse.length < 8) {
        newErrors.motDePasse = 'Le mot de passe doit contenir au moins 8 caractères';
      }
      
      if (data.motDePasse !== data.confirmMotDePasse) {
        newErrors.confirmMotDePasse = 'Les mots de passe ne correspondent pas';
      }

      if (userType === 'donateur') {
        const donateurFormData = data as DonateurFormData;
        if (!donateurFormData.adresse.trim()) newErrors.adresse = 'L\'adresse est requise';
        if (!donateurFormData.dateNaissance) newErrors.dateNaissance = 'La date de naissance est requise';
      } else {
        const associationFormData = data as AssociationFormData;
        if (!associationFormData.nomAssociation.trim()) newErrors.nomAssociation = 'Le nom de l\'association est requis';
        if (!associationFormData.adresse.trim()) newErrors.adresse = 'L\'adresse est requise';
        if (!associationFormData.domaineActivite.trim()) newErrors.domaineActivite = 'Le domaine d\'activité est requis';
        if (!associationFormData.description.trim()) newErrors.description = 'La description est requise';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsLoading(true);
    const data = getCurrentData();

    try {
      const formData = new FormData();
      
      // Ajouter les données communes
      Object.entries(data).forEach(([key, value]) => {
        if (key !== 'documentLegaux' && value !== null && value !== undefined) {
          formData.append(key, value.toString());
        }
      });
      
      // Ajouter le type d'utilisateur
      formData.append('typeUtilisateur', userType.toUpperCase());
      
      // Ajouter le document pour les associations
      if (userType === 'association' && (data as AssociationFormData).documentLegaux) {
        formData.append('documentLegaux', (data as AssociationFormData).documentLegaux!);
      }

      const response = await fetch('/api/auth/register', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        // Redirection vers page de confirmation
        window.location.href = '/register/success';
      } else {
        const errorData = await response.json();
        setErrors({ general: errorData.message || 'Une erreur est survenue' });
      }
    } catch (error) {
      setErrors({ general: 'Erreur de connexion. Veuillez réessayer.' });
    } finally {
      setIsLoading(false);
    }
  };

  const getTypeConfig = () => {
    if (userType === 'donateur') {
      return {
        title: 'Become a Donor',
        subtitle: 'Join our community of generous hearts',
        icon: '❤️',
        color: 'from-red-400 to-red-600',
        bgColor: 'bg-red-50',
        primaryColor: 'text-red-600',
        steps: ['Personal Info', 'Account & Preferences']
      };
    } else {
      return {
        title: 'Register Organization',
        subtitle: 'Connect your cause with caring donors',
        icon: '🏢',
        color: 'from-blue-400 to-blue-600',
        bgColor: 'bg-blue-50',
        primaryColor: 'text-blue-600',
        steps: ['Contact Info', 'Organization Details']
      };
    }
  };

  const config = getTypeConfig();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero section */}
      <div className="relative py-16 bg-gradient-to-br from-gifall-green to-gifall-green-dark">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white mb-8">
            <div className={`w-20 h-20 bg-gradient-to-br ${config.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl`}>
              <span className="text-3xl">{config.icon}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {config.title}
            </h1>
            <p className="text-xl opacity-90">
              {config.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Formulaire d'inscription */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            
            {/* Switch entre les types */}
            <div className="mb-8">
              <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-lg max-w-md mx-auto">
                <button
                  type="button"
                  onClick={() => {
                    setUserType('donateur');
                    setCurrentStep(1);
                    setErrors({});
                  }}
                  className={`p-3 rounded-md text-sm font-medium transition-all duration-300 ${
                    userType === 'donateur'
                      ? 'bg-white text-gifall-green shadow-md'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <div className="text-lg mb-1">❤️</div>
                  Donor
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUserType('association');
                    setCurrentStep(1);
                    setErrors({});
                  }}
                  className={`p-3 rounded-md text-sm font-medium transition-all duration-300 ${
                    userType === 'association'
                      ? 'bg-white text-gifall-green shadow-md'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <div className="text-lg mb-1">🏢</div>
                  Organization
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              
              {/* Indicateur d'étapes */}
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  {config.steps.map((step, index) => (
                    <div key={index} className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index + 1 <= currentStep
                          ? 'bg-gifall-green text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        {index + 1}
                      </div>
                      <span className={`ml-3 text-sm font-medium ${
                        index + 1 <= currentStep ? 'text-gifall-green' : 'text-gray-500'
                      }`}>
                        {step}
                      </span>
                      {index < config.steps.length - 1 && (
                        <div className={`ml-4 w-16 h-0.5 ${
                          index + 1 < currentStep ? 'bg-gifall-green' : 'bg-gray-200'
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Message d'erreur général */}
              {errors.general && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{errors.general}</p>
                </div>
              )}

              {/* Étape 1 : Informations personnelles */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">
                    {userType === 'donateur' ? 'Personal Information' : 'Contact Information'}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        value={getCurrentData().prenom}
                        onChange={(e) => updateCurrentData('prenom', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                          errors.prenom ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="John"
                      />
                      {errors.prenom && <p className="mt-2 text-sm text-red-600">{errors.prenom}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        value={getCurrentData().nom}
                        onChange={(e) => updateCurrentData('nom', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                          errors.nom ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Doe"
                      />
                      {errors.nom && <p className="mt-2 text-sm text-red-600">{errors.nom}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={getCurrentData().email}
                      onChange={(e) => updateCurrentData('email', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                        errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={getCurrentData().telephone}
                      onChange={(e) => updateCurrentData('telephone', e.target.value)}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                        errors.telephone ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="+212 6 12 34 56 78"
                    />
                    {errors.telephone && <p className="mt-2 text-sm text-red-600">{errors.telephone}</p>}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="bg-gifall-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-gifall-green-dark transition-all duration-300"
                    >
                      Next Step →
                    </button>
                  </div>
                </div>
              )}

              {/* Étape 2 : Informations spécifiques */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">
                    {userType === 'donateur' ? 'Account & Preferences' : 'Organization Details'}
                  </h3>

                  {/* Mot de passe */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Password *
                      </label>
                      <input
                        type="password"
                        value={getCurrentData().motDePasse}
                        onChange={(e) => updateCurrentData('motDePasse', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                          errors.motDePasse ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="••••••••"
                      />
                      {errors.motDePasse && <p className="mt-2 text-sm text-red-600">{errors.motDePasse}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Confirm Password *
                      </label>
                      <input
                        type="password"
                        value={getCurrentData().confirmMotDePasse}
                        onChange={(e) => updateCurrentData('confirmMotDePasse', e.target.value)}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                          errors.confirmMotDePasse ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="••••••••"
                      />
                      {errors.confirmMotDePasse && <p className="mt-2 text-sm text-red-600">{errors.confirmMotDePasse}</p>}
                    </div>
                  </div>

                  {/* Champs spécifiques selon le type */}
                  {userType === 'donateur' ? (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Address *
                        </label>
                        <input
                          type="text"
                          value={(getCurrentData() as DonateurFormData).adresse}
                          onChange={(e) => updateCurrentData('adresse', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                            errors.adresse ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="123 Main Street, City, Country"
                        />
                        {errors.adresse && <p className="mt-2 text-sm text-red-600">{errors.adresse}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Date of Birth *
                          </label>
                          <input
                            type="date"
                            value={(getCurrentData() as DonateurFormData).dateNaissance}
                            onChange={(e) => updateCurrentData('dateNaissance', e.target.value)}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                              errors.dateNaissance ? 'border-red-300 bg-red-50' : 'border-gray-300'
                            }`}
                          />
                          {errors.dateNaissance && <p className="mt-2 text-sm text-red-600">{errors.dateNaissance}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Profession
                          </label>
                          <input
                            type="text"
                            value={(getCurrentData() as DonateurFormData).profession}
                            onChange={(e) => updateCurrentData('profession', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300"
                            placeholder="Software Engineer"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Organization Name *
                        </label>
                        <input
                          type="text"
                          value={(getCurrentData() as AssociationFormData).nomAssociation}
                          onChange={(e) => updateCurrentData('nomAssociation', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                            errors.nomAssociation ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Hope Foundation"
                        />
                        {errors.nomAssociation && <p className="mt-2 text-sm text-red-600">{errors.nomAssociation}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Organization Address *
                        </label>
                        <input
                          type="text"
                          value={(getCurrentData() as AssociationFormData).adresse}
                          onChange={(e) => updateCurrentData('adresse', e.target.value)}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                            errors.adresse ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="123 Organization Street, City, Country"
                        />
                        {errors.adresse && <p className="mt-2 text-sm text-red-600">{errors.adresse}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Website
                          </label>
                          <input
                            type="url"
                            value={(getCurrentData() as AssociationFormData).siteWeb}
                            onChange={(e) => updateCurrentData('siteWeb', e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300"
                            placeholder="https://hopefoundation.org"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Activity Domain *
                          </label>
                          <select
                            value={(getCurrentData() as AssociationFormData).domaineActivite}
                            onChange={(e) => updateCurrentData('domaineActivite', e.target.value)}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                              errors.domaineActivite ? 'border-red-300 bg-red-50' : 'border-gray-300'
                            }`}
                          >
                            <option value="">Select domain</option>
                            <option value="education">Education</option>
                            <option value="sante">Health</option>
                            <option value="environnement">Environment</option>
                            <option value="social">Social</option>
                            <option value="culture">Culture</option>
                            <option value="sport">Sport</option>
                            <option value="autre">Other</option>
                          </select>
                          {errors.domaineActivite && <p className="mt-2 text-sm text-red-600">{errors.domaineActivite}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Description *
                        </label>
                        <textarea
                          value={(getCurrentData() as AssociationFormData).description}
                          onChange={(e) => updateCurrentData('description', e.target.value)}
                          rows={4}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                            errors.description ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Describe your organization's mission and activities..."
                        />
                        {errors.description && <p className="mt-2 text-sm text-red-600">{errors.description}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Legal Documents
                        </label>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            updateCurrentData('documentLegaux', file);
                          }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300"
                        />
                        <p className="mt-2 text-sm text-gray-500">
                          Upload registration documents (PDF, DOC, DOCX)
                        </p>
                      </div>
                    </>
                  )}

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isLoading}
                      className="bg-gifall-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-gifall-green-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Creating Account...
                        </div>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Liens supplémentaires */}
              <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                <p className="text-gray-600">
                  Already have an account?{' '}
                  <Link 
                    to={`/login?type=${userType}`} 
                    className="text-gifall-green font-semibold hover:text-gifall-green-dark"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>

            {/* Benefits section */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {userType === 'donateur' ? (
                <>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gifall-green rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl text-white">🎯</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Track Impact</h4>
                    <p className="text-gray-600">See exactly how your donations make a difference</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gifall-green rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl text-white">🔒</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Secure Giving</h4>
                    <p className="text-gray-600">All transactions are encrypted and secure</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gifall-green rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl text-white">📊</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Full Transparency</h4>
                    <p className="text-gray-600">Detailed reports on fund usage and impact</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gifall-green rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl text-white">👥</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Reach More Donors</h4>
                    <p className="text-gray-600">Connect with thousands of potential supporters</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gifall-green rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl text-white">⚡</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Easy Management</h4>
                    <p className="text-gray-600">Simple tools to manage projects and donations</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gifall-green rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl text-white">✅</span>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Verified Status</h4>
                    <p className="text-gray-600">Build trust with our verification badge</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};