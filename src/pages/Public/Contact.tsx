// src/pages/Public/Contact.tsx
import React, { useState } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const categories = [
    { value: '', label: 'Select a category' },
    { value: 'general', label: 'General Inquiry' },
    { value: 'donor_support', label: 'Donor Support' },
    { value: 'organization', label: 'Organization Registration' },
    { value: 'technical', label: 'Technical Support' },
    { value: 'partnership', label: 'Partnership Opportunities' },
    { value: 'press', label: 'Press & Media' },
    { value: 'feedback', label: 'Feedback & Suggestions' }
  ];

  const contactMethods = [
    {
      id: 1,
      title: 'Email Support',
      description: 'Get help via email within 24 hours',
      icon: '📧',
      contact: 'support@wecare.org',
      hours: '24/7 Response'
    },
    {
      id: 2,
      title: 'Phone Support',
      description: 'Speak directly with our team',
      icon: '📞',
      contact: '+212 6 12 34 56 78',
      hours: 'Mon-Fri 9AM-6PM'
    },
    {
      id: 3,
      title: 'Live Chat',
      description: 'Get instant help through chat',
      icon: '💬',
      contact: 'Available on website',
      hours: 'Mon-Fri 9AM-9PM'
    },
    {
      id: 4,
      title: 'Office Visit',
      description: 'Visit our headquarters',
      icon: '🏢',
      contact: '123 Charity Street, Casablanca',
      hours: 'Mon-Fri 9AM-5PM'
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // TODO: Replace with actual API call
      console.log('Contact form submitted:', formData);
      
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        category: '',
        message: ''
      });
    } catch (error) {
      setErrors({ general: 'Something went wrong. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <div className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl text-white">✓</span>
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Message Sent Successfully!</h1>
              <p className="text-lg text-gray-600 mb-8">
                Thank you for contacting us. We've received your message and will get back to you within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => setSubmitted(false)}
                  className="bg-gifall-green text-white px-8 py-3 rounded-full font-semibold hover:bg-gifall-green-dark transition-colors"
                >
                  Send Another Message
                </button>
                <a 
                  href="/"
                  className="border border-gifall-green text-gifall-green px-8 py-3 rounded-full font-semibold hover:bg-gifall-green hover:text-white transition-colors text-center"
                >
                  Back to Home
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get in <span className="text-gifall-yellow">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Have questions? Need support? Want to partner with us? 
              We're here to help and would love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                How Can We <span className="text-gifall-green">Help You</span>?
              </h2>
              <p className="text-lg text-gray-600">
                Choose the best way to reach us based on your needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactMethods.map((method) => (
                <div key={method.id} className="bg-gray-50 p-6 rounded-xl hover:bg-gray-100 transition-colors text-center">
                  <div className="text-4xl mb-4">{method.icon}</div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{method.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{method.description}</p>
                  <div className="text-gifall-green font-semibold text-sm mb-2">{method.contact}</div>
                  <div className="text-gray-500 text-xs">{method.hours}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Send Us a <span className="text-gifall-green">Message</span>
              </h2>
              <p className="text-lg text-gray-600">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              {errors.general && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{errors.general}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                        errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                        errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                        errors.subject ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="How can we help you?"
                    />
                    {errors.subject && <p className="mt-2 text-sm text-red-600">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                        errors.category ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                    >
                      {categories.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                    {errors.category && <p className="mt-2 text-sm text-red-600">{errors.category}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gifall-green focus:border-transparent transition-all duration-300 ${
                      errors.message ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Please provide details about your inquiry..."
                  />
                  {errors.message && <p className="mt-2 text-sm text-red-600">{errors.message}</p>}
                  <p className="mt-2 text-sm text-gray-500">
                    Minimum 10 characters. Current: {formData.message.length}
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Expected Response Time:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• General inquiries: Within 24 hours</li>
                    <li>• Technical support: Within 4-8 hours</li>
                    <li>• Partnership requests: Within 2-3 business days</li>
                    <li>• Press inquiries: Within 1 business day</li>
                  </ul>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gifall-green text-white py-4 px-8 rounded-lg font-semibold hover:bg-gifall-green-dark focus:ring-4 focus:ring-gifall-green/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending Message...
                    </div>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Frequently Asked <span className="text-gifall-green">Questions</span>
              </h2>
              <p className="text-lg text-gray-600">
                Find quick answers to common questions about our platform.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  How do I know my donation reaches the intended cause?
                </h3>
                <p className="text-gray-600">
                  We provide complete transparency through our tracking system. You'll receive updates 
                  on how your donation is being used, including photos and reports from the organizations.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  How are organizations verified on your platform?
                </h3>
                <p className="text-gray-600">
                  All organizations undergo a rigorous verification process including legal document review, 
                  background checks, and on-site visits when possible. Only verified organizations can receive donations.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  What payment methods do you accept?
                </h3>
                <p className="text-gray-600">
                  We accept all major credit cards, PayPal, bank transfers, and mobile payment methods. 
                  All transactions are secured with SSL encryption and 3D Secure authentication.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Can I get a tax receipt for my donations?
                </h3>
                <p className="text-gray-600">
                  Yes! We automatically generate tax receipts for all donations. You can download them 
                  from your donor dashboard or we can email them to you.
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">Still have questions?</p>
              <a 
                href="/help"
                className="text-gifall-green hover:text-gifall-green-dark font-semibold"
              >
                Visit our Help Center →
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};