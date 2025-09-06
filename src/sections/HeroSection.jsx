import React from 'react';
import { Button } from '../components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-16 sm:py-24 lg:py-32">
      {/* Background SVG Pattern */}
      <div className="absolute inset-0 z-0">
        <svg className="h-full w-full" viewBox="0 0 1440 800" xmlns="http://www.w3.org/2000/svg">
          <path fill="#4F46E5" fillOpacity="0.05" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
          <path fill="#4F46E5" fillOpacity="0.05" d="M0,384L48,368C96,352,192,320,288,309.3C384,299,480,309,576,309.3C672,309,768,299,864,277.3C960,256,1056,224,1152,213.3C1248,203,1344,213,1392,218.7L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
          <path fill="#4F46E5" fillOpacity="0.05" d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,218.7C672,203,768,149,864,149.3C960,149,1056,203,1152,208C1248,213,1344,171,1392,149.3L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Never Miss a <span className="text-blue-600">Bond Lottery</span> Result Again
          </h1>
          <p className="mx-auto mt-3 max-w-md text-lg text-gray-600 sm:text-xl md:mt-5 md:max-w-2xl">
            Get instant notifications about your bond lottery results. Stay informed and never miss an opportunity with our reliable notification service.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg">Get Started</Button>
            <Button variant="outline" size="lg">Learn More</Button>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-24 h-24 bg-blue-500 rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-indigo-500 rounded-full opacity-10 animate-pulse delay-700"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-purple-500 rounded-full opacity-10 animate-pulse delay-300"></div>
    </section>
  );
};

export default HeroSection;