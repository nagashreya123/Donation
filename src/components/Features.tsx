import React from 'react';
import { Shield, MapPin, Clock, Users, Search, MessageCircle } from 'lucide-react';

export const Features: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Verified Recipients',
      description: 'All recipients go through our verification process to ensure donations reach those who truly need them.'
    },
    {
      icon: MapPin,
      title: 'Local Connections',
      description: 'Find and connect with people in your community for easy pickup and delivery arrangements.'
    },
    {
      icon: Clock,
      title: 'Real-Time Matching',
      description: 'Get instant notifications when someone needs what you\'re donating or when items you need become available.'
    },
    {
      icon: Search,
      title: 'Smart Search',
      description: 'Advanced filters help you find exactly what you need or identify the perfect recipient for your items.'
    },
    {
      icon: MessageCircle,
      title: 'Direct Communication',
      description: 'Built-in messaging system allows donors and recipients to coordinate seamlessly.'
    },
    {
      icon: Users,
      title: 'Community Impact',
      description: 'Track your contribution to the community and see the positive impact of your donations.'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Why Choose GiveForward?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've built the most trusted and efficient platform for connecting generous donors 
            with verified recipients in your community.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-200 transition-colors">
                <feature.icon className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};