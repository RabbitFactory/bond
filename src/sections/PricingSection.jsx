import React from 'react';
import { Button } from '../components/ui/button';

const PricingSection = () => {
  const pricingPlans = [
    {
      name: 'Basic',
      price: '499',
      duration: 'month',
      description: 'Perfect for individuals with a small number of bonds.',
      features: [
        'Up to 5 bonds',
        'Email notifications',
        'Monthly result summary',
        'Basic support',
      ],
      highlighted: false,
    },
    {
      name: 'Premium',
      price: '999',
      duration: 'month',
      description: 'Ideal for serious investors with multiple bonds.',
      features: [
        'Up to 20 bonds',
        'Email & SMS notifications',
        'Weekly result summary',
        'Priority support',
        'Performance analytics',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: '2499',
      duration: 'month',
      description: 'For organizations and large-scale investors.',
      features: [
        'Unlimited bonds',
        'All notification channels',
        'Real-time alerts',
        '24/7 dedicated support',
        'Advanced analytics',
        'API access',
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="pricing" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">Simple, Transparent Pricing</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the plan that works best for you. All plans include our core notification features.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div 
              key={index} 
              className={`rounded-lg overflow-hidden ${plan.highlighted ? 'ring-2 ring-blue-600 shadow-lg' : 'border border-gray-200 shadow'}`}
            >
              <div className={`p-6 ${plan.highlighted ? 'bg-blue-600 text-white' : 'bg-gray-50'}`}>
                <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                <div className="flex items-end">
                  <span className="text-3xl font-bold">৳{plan.price}</span>
                  <span className="text-sm ml-1 mb-1">/{plan.duration}</span>
                </div>
                <p className={`mt-2 ${plan.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>{plan.description}</p>
              </div>
              
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={plan.highlighted ? 'default' : 'outline'}
                  className="w-full"
                >
                  Get Started
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Need a custom plan for your specific requirements?</p>
          <Button variant="link" className="text-blue-600">
            Contact us for a custom quote
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;