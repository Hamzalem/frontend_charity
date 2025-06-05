// src/pages/Public/Login.tsx - VERSION OPTIMISÉE
import React, { useState, useEffect } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

export const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    motDePasse: '',
    rememberMe: false
  });

  const [userType, setUserType] = useState<'DONATEUR' | 'ASSOCIATION'>('DONATEUR');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Détecter le type depuis l'URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const typeParam = urlParams.get('type');
    if (typeParam === 'association') {
      setUserType('ASSOCIATION');
    } else {
      setUserType('DONATEUR');
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.email) {
      newErrors.email = 'L\'email est requis';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    
    if (!formData.motDePasse) {
      newErrors.motDePasse = 'Le mot de passe est requis';
    } else if (formData.motDePasse.length < 6) {
      newErrors.motDePasse = 'Le mot de passe doit contenir au moins 6 caractères';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          motDePasse: formData.motDePasse,
          typeUtilisateur: userType
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('authToken', data.token);
        
        // Redirection selon le type d'utilisateur
        if (userType === 'DONATEUR') {
          window.location.href = '/donateur/dashboard';
        } else {
          window.location.href = '/association/dashboard';
        }
      } else {
        setErrors({ general: 'Email ou mot de passe incorrect' });
      }
    } catch (error) {
      setErrors({ general: 'Une erreur est survenue. Veuillez réessayer.' });
    } finally {
      setIsLoading(false);
    }
  };

  const getTypeConfig = () => {
    if (userType === 'DONATEUR') {
      return {
        title: 'Donor Login',
        subtitle: 'Access your giving dashboard',
        icon: '❤️',
        color: 'from-red-400 to-red-600',
        bgColor: 'bg-red-50',
        primaryColor: 'text-red-600'
      };
    } else {
      return {
        title: 'Organization Login',
        subtitle: 'Manage your projects and donations',
        icon: '🏢',
        color: 'from-blue-400 to-blue-600',
        bgColor: 'bg-blue-50',
        primaryColor: 'text-blue-600'
      };
    }
  };

  const config = getTypeConfig();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero section de connexion */}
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

      {/* Formulaire de connexion */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              
              {/* Switch entre les types */}
              <div className="mb-8">
                <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setUserType('DONATEUR')}
                    className={`p-3 rounded-md text-sm font-medium transition-all duration-300 ${
                      userType === 'DONATEUR'
                        ? 'bg-white text-gifall-green shadow-md'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <div className="text-lg mb-1">❤️</div>
                    Donor
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserType('ASSOCIATION')}
                    className={`p-3 rounded-md text-sm font-medium transition-all duration-300 ${
                      userType === 'ASSOCIATION'
                        ? 'bg-white text-gifall-green shadow-md'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    <div className="text-lg mb-1">🏢</div>
                    Organization
                  </button>
                </div>
              </div>

              {/* Erreur générale */}
              {errors.general && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{errors.general}</p>
                </div>
              )}

              {/* Formulaire */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                      errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="motDePasse" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="motDePasse"
                    name="motDePasse"
                    value={formData.motDePasse}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                      errors.motDePasse ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="••••••••"
                  />
                  {errors.motDePasse && (
                    <p className="mt-2 text-sm text-red-600">{errors.motDePasse}</p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-gifall-green focus:ring-gifall-green border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  
                  <a href="/reset-password" className="text-sm text-gifall-green hover:text-gifall-green-dark">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gifall-green text-white py-3 px-4 rounded-lg font-semibold hover:bg-gifall-green-dark focus:ring-4 focus:ring-gifall-green/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </button>
              </form>

              {/* Liens supplémentaires */}
              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Don't have an account?{' '}
                  <a 
                    href={`/register?type=${userType.toLowerCase()}`} 
                    className="text-gifall-green font-semibold hover:text-gifall-green-dark"
                  >
                    Create account
                  </a>
                </p>
              </div>

              {/* Séparateur */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="/"
                    className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    🏠 Home
                  </a>
                  <a
                    href="/help"
                    className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    ❓ Help
                  </a>
                </div>
              </div>
            </div>

            {/* Stats de confiance */}
            <div className="mt-8 text-center">
              <div className="grid grid-cols-3 gap-6 max-w-md mx-auto">
                <div>
                  <div className="text-2xl font-bold text-gifall-green">15K+</div>
                  <div className="text-sm text-gray-600">Users</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gifall-green">99.9%</div>
                  <div className="text-sm text-gray-600">Uptime</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gifall-green">24/7</div>
                  <div className="text-sm text-gray-600">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};