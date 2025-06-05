// src/pages/Public/Events.tsx
import React, { useState } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: 'fundraising' | 'awareness' | 'volunteer' | 'workshop';
  organizer: string;
  image: string;
  attendees: number;
  maxAttendees: number;
  price: number;
  featured: boolean;
}

export const Events: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const events: Event[] = [
    {
      id: 1,
      title: 'Annual Charity Gala - Hope for Education',
      description: 'Join us for an elegant evening of dining, entertainment, and fundraising to support education initiatives in rural communities.',
      date: '2025-01-15',
      time: '18:00',
      location: 'Marriott Hotel, Casablanca',
      type: 'fundraising',
      organizer: 'Education First Foundation',
      image: '/event1.jpg',
      attendees: 89,
      maxAttendees: 200,
      price: 150,
      featured: true
    },
    {
      id: 2,
      title: 'Clean Water Workshop - Community Training',
      description: 'Learn about water purification techniques and sustainable solutions for communities.',
      date: '2025-01-22',
      time: '14:00',
      location: 'WeCare Community Center, Rabat',
      type: 'workshop',
      organizer: 'Water for All',
      image: '/event2.jpg',
      attendees: 24,
      maxAttendees: 50,
      price: 0,
      featured: false
    },
    {
      id: 3,
      title: 'Volunteer Day - Food Bank Assistance',
      description: 'Help us pack and distribute food packages to families in need.',
      date: '2025-01-25',
      time: '09:00',
      location: 'Central Food Bank, Marrakech',
      type: 'volunteer',
      organizer: 'Feed the Hungry',
      image: '/event3.jpg',
      attendees: 45,
      maxAttendees: 100,
      price: 0,
      featured: true
    }
  ];

  const filters = [
    { id: 'all', label: 'All Events', icon: '📅' },
    { id: 'fundraising', label: 'Fundraising', icon: '💰' },
    { id: 'volunteer', label: 'Volunteer', icon: '🤝' },
    { id: 'workshop', label: 'Workshops', icon: '🎓' },
    { id: 'awareness', label: 'Awareness', icon: '📢' }
  ];

  const filteredEvents = activeFilter === 'all' 
    ? events 
    : events.filter(event => event.type === activeFilter);

  const featuredEvents = events.filter(event => event.featured);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'fundraising': return 'bg-green-100 text-green-800';
      case 'volunteer': return 'bg-blue-100 text-blue-800';
      case 'workshop': return 'bg-purple-100 text-purple-800';
      case 'awareness': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const isUpcoming = (dateString: string) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    return eventDate >= today;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Upcoming <span className="text-gifall-yellow">Events</span>
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Join our community events, fundraisers, and volunteer opportunities. 
              Together, we can create meaningful change.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Featured <span className="text-gifall-green">Events</span>
              </h2>
              <p className="text-lg text-gray-600">
                Don't miss these highlighted events happening soon.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
                  <div className="relative h-48 bg-gradient-to-br from-gifall-green to-gifall-green-dark">
                    <div className="absolute inset-0 flex items-center justify-center text-6xl">
                      {event.type === 'fundraising' ? '💰' : 
                       event.type === 'volunteer' ? '🤝' : 
                       event.type === 'workshop' ? '🎓' : '📢'}
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-gifall-yellow text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getTypeColor(event.type)}`}>
                        {event.type}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-gifall-green transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {event.description}
                    </p>

                    <div className="space-y-2 mb-6">
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="mr-2">📅</span>
                        <span>{formatDate(event.date)} at {event.time}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="mr-2">📍</span>
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="mr-2">👥</span>
                        <span>{event.attendees}/{event.maxAttendees} attendees</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-gifall-green">
                        {event.price === 0 ? 'Free' : `€${event.price}`}
                      </div>
                      <button className="bg-gifall-green text-white px-6 py-2 rounded-lg font-semibold hover:bg-gifall-green-dark transition-colors">
                        {isUpcoming(event.date) ? 'Register' : 'View Details'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Events */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                All <span className="text-gifall-green">Events</span>
              </h2>

              {/* Filters */}
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-colors ${
                      activeFilter === filter.id
                        ? 'bg-gifall-green text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span>{filter.icon}</span>
                    <span>{filter.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Events List */}
            <div className="space-y-6">
              {filteredEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                    <div className="lg:col-span-3">
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-gifall-green to-gifall-green-dark rounded-lg flex items-center justify-center text-2xl text-white flex-shrink-0">
                          {event.type === 'fundraising' ? '💰' : 
                           event.type === 'volunteer' ? '🤝' : 
                           event.type === 'workshop' ? '🎓' : '📢'}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(event.type)}`}>
                              {event.type}
                            </span>
                            {event.featured && (
                              <span className="bg-gifall-yellow text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                                Featured
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mb-4">{event.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <span className="mr-2">📅</span>
                              <span>{formatDate(event.date)} at {event.time}</span>
                            </div>
                            <div className="flex items-center">
                              <span className="mr-2">📍</span>
                              <span>{event.location}</span>
                            </div>
                            <div className="flex items-center">
                              <span className="mr-2">👥</span>
                              <span>{event.attendees}/{event.maxAttendees} registered</span>
                            </div>
                            <div className="flex items-center">
                              <span className="mr-2">🏢</span>
                              <span>{event.organizer}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-1 flex flex-col items-center space-y-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gifall-green mb-1">
                          {event.price === 0 ? 'Free' : `€${event.price}`}
                        </div>
                        <div className="text-sm text-gray-500">
                          {event.price === 0 ? 'No cost to attend' : 'Registration fee'}
                        </div>
                      </div>

                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gifall-green h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${(event.attendees / event.maxAttendees) * 100}%` }}
                        ></div>
                      </div>

                      <button className="w-full bg-gifall-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-gifall-green-dark transition-colors">
                        {isUpcoming(event.date) ? 'Register Now' : 'View Details'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📅</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No events found</h3>
                <p className="text-gray-600">Try adjusting your filters to see more events.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-br from-gifall-green to-gifall-green-dark text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Never Miss an <span className="text-gifall-yellow">Event</span>
            </h2>
            <p className="text-xl opacity-90 mb-8">
              Subscribe to our newsletter and be the first to know about upcoming events.
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-6 py-3 rounded-full text-gray-900 border-0 focus:ring-2 focus:ring-gifall-yellow outline-none"
              />
              <button className="bg-gifall-yellow text-gray-800 px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="text-sm opacity-75 mt-4">
              ✅ Weekly event updates • 🎯 Personalized recommendations • 📧 Unsubscribe anytime
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};