import React from 'react';
import { UserPlus, Package, Users, Heart } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: UserPlus,
      title: 'Sign Up',
      description: 'Create your account as a donor or recipient. Recipients complete our simple verification process.',
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      icon: Package,
      title: 'List or Browse',
      description: 'Donors list items they want to give away. Recipients browse available items in their area.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Users,
      title: 'Connect',
      description: 'Recipients request items with a personal message. Donors review requests and choose recipients.',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      icon: Heart,
      title: 'Make Impact',
      description: 'Coordinate pickup/delivery through our messaging system. Share the joy of giving and receiving.',
      color: 'bg-pink-100 text-pink-600'
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How GiveForward Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our simple 4-step process makes giving and receiving easier than ever.
            Join thousands of community members making a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <step.icon className="h-8 w-8" />
                </div>
                <div className="absolute -top-2 -left-2 w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Make a Difference?
            </h3>
            <p className="text-gray-600 mb-6">
              Join our community of givers and receivers. Every item shared creates a positive impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-medium">
                Start Donating Today
              </button>
              <button className="border border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-medium">
                Browse Available Items
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};