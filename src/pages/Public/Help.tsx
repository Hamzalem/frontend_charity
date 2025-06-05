import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  Search,
  MessageCircle,
  Mail,
  Phone,
  ChevronDown,
  HelpCircle
} from 'lucide-react';

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

const Help: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      id: 1,
      question: 'How do I create an account?',
      answer: 'Click on "Create account" from the login page, fill in your information, and verify your email address.'
    },
    {
      id: 2,
      question: 'Is my donation secure?',
      answer: 'Yes, all donations are processed through secure, encrypted payment systems. We use industry-standard security measures.'
    },
    {
      id: 3,
      question: 'How do I track my donation impact?',
      answer: 'Visit your dashboard to see detailed reports on how your donations are being used and their impact.'
    },
    {
      id: 4,
      question: 'Can I set up recurring donations?',
      answer: 'Yes, during the donation process, you can choose to make your donation recurring monthly, quarterly, or yearly.'
    },
    {
      id: 5,
      question: 'How do I update my payment method?',
      answer: 'Go to your account settings, select "Payment Methods", and you can add, edit, or remove payment methods.'
    },
    {
      id: 6,
      question: 'Can I get a tax receipt?',
      answer: 'Yes, all donations come with automatically generated tax receipts that you can download from your dashboard.'
    }
  ];

  const filteredFAQs = faqs.filter(faq => 
    searchTerm ? faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                 faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) : true
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </button>
            <h1 className="text-xl font-bold text-gray-900">Help Center</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="text-center mb-8">
          <HelpCircle className="w-12 h-12 mx-auto mb-4 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How can we help you?</h2>
          
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Frequently Asked Questions</h3>
          
          <div className="space-y-4">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq) => (
                <div key={faq.id} className="border border-gray-200 rounded-lg">
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                    className="w-full text-left p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-900">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${
                      expandedFAQ === faq.id ? 'rotate-180' : ''
                    }`} />
                  </button>
                  {expandedFAQ === faq.id && (
                    <div className="px-4 pb-4 text-gray-600 border-t border-gray-100">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">No results found. Try different search terms.</p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">Still need help?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors">
              <MessageCircle className="w-8 h-8 text-green-600 mb-2" />
              <span className="font-medium text-gray-900">Live Chat</span>
              <span className="text-sm text-gray-600">Available 24/7</span>
            </button>
            
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
              <Mail className="w-8 h-8 text-blue-600 mb-2" />
              <span className="font-medium text-gray-900">Email</span>
              <span className="text-sm text-gray-600">support@wecare.org</span>
            </button>
            
            <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors">
              <Phone className="w-8 h-8 text-purple-600 mb-2" />
              <span className="font-medium text-gray-900">Phone</span>
              <span className="text-sm text-gray-600">+1 (555) 123-4567</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;