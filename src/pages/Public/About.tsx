// src/pages/Public/About.tsx
import React from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

export const About: React.FC = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      bio: 'Passionate about creating positive change through technology and community engagement.',
      image: '👩‍💼',
      linkedin: '#'
    },
    {
      id: 2,
      name: 'Ahmed Hassan',
      role: 'CTO',
      bio: 'Technology leader focused on building secure and scalable platforms for social good.',
      image: '👨‍💻',
      linkedin: '#'
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      role: 'Head of Partnerships',
      bio: 'Building bridges between donors and organizations to maximize charitable impact.',
      image: '👩‍🎯',
      linkedin: '#'
    },
    {
      id: 4,
      name: 'David Chen',
      role: 'Head of Operations',
      bio: 'Ensuring every donation reaches its destination efficiently and transparently.',
      image: '👨‍💼',
      linkedin: '#'
    }
  ];

  const values = [
    {
      id: 1,
      title: 'Transparency',
      description: 'Every donation is tracked and reported with complete transparency.',
      icon: '🔍'
    },
    {
      id: 2,
      title: 'Trust',
      description: 'All organizations are thoroughly vetted and verified.',
      icon: '🤝'
    },
    {
      id: 3,
      title: 'Impact',
      description: 'We measure and report the real-world impact of every contribution.',
      icon: '📊'
    },
    {
      id: 4,
      title: 'Community',
      description: 'Building a global community of caring individuals and organizations.',
      icon: '🌍'
    }
  ];

  const milestones = [
    {
      year: '2022',
      title: 'WeCare Founded',
      description: 'Started with a vision to make charitable giving more transparent and impactful.'
    },
    {
      year: '2023',
      title: 'First 100 Organizations',
      description: 'Reached our first milestone of 100 verified charitable organizations.'
    },
    {
      year: '2024',
      title: '€1M+ Donated',
      description: 'Facilitated over €1 million in donations to causes worldwide.'
    },
    {
      year: '2024',
      title: '10,000+ Donors',
      description: 'Built a community of over 10,000 active donors making a difference.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-gifall-yellow">WeCare</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              We're on a mission to make charitable giving more transparent, 
              impactful, and accessible to everyone around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">
                  Our <span className="text-gifall-green">Mission</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  WeCare exists to bridge the gap between generous hearts and meaningful causes. 
                  We believe that everyone deserves to know exactly how their charitable contributions 
                  are making a difference in the world.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Through our platform, we provide complete transparency, rigorous vetting of 
                  organizations, and detailed impact reporting to ensure every donation creates 
                  maximum positive change.
                </p>
              </div>
              <div className="bg-gradient-to-br from-gifall-green to-gifall-green-dark rounded-2xl p-8 text-white">
                <div className="text-6xl mb-6 text-center">🎯</div>
                <h3 className="text-2xl font-bold mb-4 text-center">Our Vision</h3>
                <p className="text-lg opacity-90 leading-relaxed text-center">
                  A world where charitable giving is transparent, efficient, and creates 
                  measurable positive impact for communities in need everywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Our <span className="text-gifall-green">Values</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                These core principles guide everything we do and shape how we serve 
                our community of donors and organizations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.id} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center">
                  <div className="text-5xl mb-6">{value.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story / Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Our <span className="text-gifall-green">Journey</span>
              </h2>
              <p className="text-lg text-gray-600">
                From humble beginnings to a global platform for positive change.
              </p>
            </div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gifall-green rounded-full flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                      {milestone.year.slice(-2)}
                    </div>
                  </div>
                  <div className="flex-1 bg-gray-50 p-6 rounded-lg group-hover:bg-gray-100 transition-colors duration-300">
                    <div className="flex items-center space-x-4 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">{milestone.title}</h3>
                      <span className="text-sm text-gifall-green font-semibold">{milestone.year}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Meet Our <span className="text-gifall-green">Team</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Passionate individuals dedicated to making charitable giving more 
                transparent and impactful for everyone.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member) => (
                <div key={member.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 text-center group">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {member.image}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-gifall-green font-semibold mb-4">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                  <button className="text-gifall-green hover:text-gifall-green-dark transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">
                Impact by the <span className="text-gifall-yellow">Numbers</span>
              </h2>
              <p className="text-xl opacity-90">
                See how our community is making a difference around the world.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gifall-yellow mb-2">€2.5M+</div>
                <p className="text-lg opacity-90">Total Donated</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gifall-yellow mb-2">15K+</div>
                <p className="text-lg opacity-90">Active Donors</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gifall-yellow mb-2">250+</div>
                <p className="text-lg opacity-90">Organizations</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gifall-yellow mb-2">75+</div>
                <p className="text-lg opacity-90">Countries</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Ready to <span className="text-gifall-green">Make a Difference</span>?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Join thousands of donors and organizations already creating positive change through WeCare.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gifall-green text-white px-8 py-4 rounded-full font-bold hover:bg-gifall-green-dark transition-all transform hover:scale-105">
                Start Donating
              </button>
              <button className="border-2 border-gifall-green text-gifall-green px-8 py-4 rounded-full font-bold hover:bg-gifall-green hover:text-white transition-all">
                Register Organization
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};