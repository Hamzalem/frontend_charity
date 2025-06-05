// src/pages/Admin/AdminLogin.tsx
import React, { useState } from 'react';

export const AdminLogin: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    motDePasse: '',
    code2FA: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [require2FA, setRequire2FA] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.email) {
      newErrors.email = 'Email administrateur requis';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email invalide';
    }
    
    if (!formData.motDePasse) {
      newErrors.motDePasse = 'Mot de passe requis';
    } else if (formData.motDePasse.length < 8) {
      newErrors.motDePasse = 'Le mot de passe doit contenir au moins 8 caractères';
    }

    if (require2FA && !formData.code2FA) {
      newErrors.code2FA = 'Code de vérification requis';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          motDePasse: formData.motDePasse,
          code2FA: formData.code2FA || null,
          typeUtilisateur: 'ADMINISTRATEUR'
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        if (data.require2FA && !require2FA) {
          setRequire2FA(true);
          setErrors({ general: 'Code de vérification envoyé à votre email' });
        } else {
          localStorage.setItem('adminToken', data.token);
          window.location.href = '/admin/dashboard';
        }
      } else {
        setErrors({ general: data.message || 'Accès refusé' });
      }
    } catch (error) {
      setErrors({ general: 'Erreur de connexion au serveur' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-repeat" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <span className="text-3xl">⚙️</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Administrator Access
          </h1>
          <p className="text-gray-400">
            Restricted area - Authorized personnel only
          </p>
        </div>

        {/* Formulaire de connexion */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
          {/* Alerte de sécurité */}
          <div className="mb-6 p-4 bg-yellow-500/20 border border-yellow-500/40 rounded-lg">
            <div className="flex items-center">
              <span className="text-yellow-400 mr-2">⚠️</span>
              <p className="text-yellow-200 text-sm">
                This is a secure administrative interface. All access attempts are logged.
              </p>
            </div>
          </div>

          {/* Message d'erreur/succès */}
          {errors.general && (
            <div className={`mb-6 p-4 rounded-lg ${
              errors.general.includes('envoyé') 
                ? 'bg-blue-500/20 border border-blue-500/40' 
                : 'bg-red-500/20 border border-red-500/40'
            }`}>
              <p className={`text-sm ${
                errors.general.includes('envoyé') ? 'text-blue-200' : 'text-red-200'
              }`}>
                {errors.general}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Administrator Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 ${
                  errors.email ? 'border-red-500 bg-red-500/10' : ''
                }`}
                placeholder="admin@wecare.org"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Mot de passe */}
            <div>
              <label htmlFor="motDePasse" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                id="motDePasse"
                name="motDePasse"
                value={formData.motDePasse}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-300 ${
                  errors.motDePasse ? 'border-red-500 bg-red-500/10' : ''
                }`}
                placeholder="••••••••"
              />
              {errors.motDePasse && (
                <p className="mt-2 text-sm text-red-400">{errors.motDePasse}</p>
              )}
            </div>

            {/* Code 2FA */}
            {require2FA && (
              <div>
                <label htmlFor="code2FA" className="block text-sm font-medium text-gray-300 mb-2">
                  Verification Code
                </label>
                <input
                  type="text"
                  id="code2FA"
                  name="code2FA"
                  value={formData.code2FA}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 ${
                    errors.code2FA ? 'border-red-500 bg-red-500/10' : ''
                  }`}
                  placeholder="123456"
                  maxLength={6}
                />
                {errors.code2FA && (
                  <p className="mt-2 text-sm text-red-400">{errors.code2FA}</p>
                )}
                <p className="mt-2 text-xs text-gray-400">
                  Enter the 6-digit code sent to your email
                </p>
              </div>
            )}

            {/* Bouton de connexion */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-red-600 hover:to-red-700 focus:ring-4 focus:ring-red-500/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  {require2FA ? 'Verifying...' : 'Authenticating...'}
                </div>
              ) : (
                require2FA ? 'Verify & Sign In' : 'Access Admin Panel'
              )}
            </button>
          </form>

          {/* Liens de sécurité */}
          <div className="mt-8 pt-6 border-t border-white/20">
            <div className="text-center">
              <a 
                href="/admin/reset-password" 
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                Reset Admin Password
              </a>
            </div>
            <div className="mt-4 text-center">
              <a 
                href="/" 
                className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
              >
                ← Back to Main Site
              </a>
            </div>
          </div>

          {/* Info de sécurité */}
          <div className="mt-6 text-center">
            <div className="text-xs text-gray-500">
              🔒 Protected by SSL encryption<br />
              📊 All access attempts are monitored<br />
              🛡️ IP-based security enabled
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminLogin;
