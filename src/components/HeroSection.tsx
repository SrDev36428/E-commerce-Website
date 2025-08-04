import React from 'react';
import { ArrowRight, Truck, Shield, Clock } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Professional Tools & Trade Supplies
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Everything you need for your trade. From power tools to fixings, 
              we stock over 25,000 products from trusted brands.
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors">
              <span>Shop Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Professional Tools"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-lg">
              <Truck className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Free Delivery</h3>
              <p className="text-blue-100 text-sm">On orders over £50</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-lg">
              <Shield className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Quality Guaranteed</h3>
              <p className="text-blue-100 text-sm">Professional grade tools</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Click & Collect</h3>
              <p className="text-blue-100 text-sm">Ready in 1 hour</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;