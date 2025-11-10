"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-red-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold">
                  <span className="text-black">Flip</span>
                  <span className="text-red-600">stackk</span>
                  <span className="text-gray-400 text-sm ml-2">6.0</span>
                </h1>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-gray-700 hover:text-red-600 transition-colors">
                Features
              </Link>
              <Link href="#benefits" className="text-gray-700 hover:text-red-600 transition-colors">
                Benefits
              </Link>
              <Link href="#pricing" className="text-gray-700 hover:text-red-600 transition-colors">
                Pricing
              </Link>
              <Link 
                href="/dashboard" 
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-red-600 p-2"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-3">
              <Link href="#features" className="block text-gray-700 hover:text-red-600">
                Features
              </Link>
              <Link href="#benefits" className="block text-gray-700 hover:text-red-600">
                Benefits
              </Link>
              <Link href="#pricing" className="block text-gray-700 hover:text-red-600">
                Pricing
              </Link>
              <Link 
                href="/dashboard" 
                className="block bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          <h2 className="text-5xl md:text-7xl font-bold text-black mb-6">
            Wholesaler-First
            <span className="block text-red-600 mt-2">CRM Platform</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline your entire deal lifecycle from lead intake to closing. 
            Built specifically for real estate wholesalers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/dashboard"
              className="bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition-colors text-lg font-medium"
            >
              Start Free Trial
            </Link>
            <button className="border-2 border-black text-black px-8 py-4 rounded-lg hover:bg-black hover:text-white transition-colors text-lg font-medium">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { value: "500+", label: "Leads Processed Monthly" },
            { value: "150+", label: "Qualified Leads" },
            { value: "25%", label: "Faster Deal Cycles" },
            { value: "3-10", label: "Deals Closed/Month" },
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-black mb-4">Powerful Features</h3>
          <p className="text-xl text-gray-600">Everything you need to scale your wholesaling business</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Intelligent Lead Scoring",
              description: "AI-powered RELAS system scores leads 0-100 based on motivation factors",
              icon: "🎯"
            },
            {
              title: "Automated Enrichment",
              description: "Automatic property data enrichment with absentee detection and ownership history",
              icon: "⚡"
            },
            {
              title: "Buyer Matching",
              description: "Smart algorithms match properties to buyer buy-boxes automatically",
              icon: "🤝"
            },
            {
              title: "Offer Generation",
              description: "Generate professional offers with MAO calculator and e-signature integration",
              icon: "📄"
            },
            {
              title: "Deal Pipeline",
              description: "Visual pipeline from lead intake to closing with status tracking",
              icon: "📊"
            },
            {
              title: "Team Collaboration",
              description: "Role-based access for VAs, acquisitions, disposition, and closers",
              icon: "👥"
            },
          ].map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 border border-gray-200 hover:border-red-600 transition-colors"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-xl font-bold text-black mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Why Flipstackk 6.0?</h3>
            <p className="text-xl text-gray-300">Built by wholesalers, for wholesalers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-2xl font-bold text-red-500 mb-4">Speed + Simplicity</h4>
              <p className="text-gray-300 mb-6">
                Intuitive interface prioritizing rapid task completion over feature bloat. 
                Get your team up and running in minutes, not weeks.
              </p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-red-500 mb-4">All-in-One Efficiency</h4>
              <p className="text-gray-300 mb-6">
                Lead management, offer generation, buyer CRM, and deal analysis in one cohesive system. 
                No more juggling multiple tools.
              </p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-red-500 mb-4">Intelligent Automation</h4>
              <p className="text-gray-300 mb-6">
                AI-powered lead scoring, automated follow-ups, and smart buyer matching. 
                Let technology handle the repetitive work.
              </p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-red-500 mb-4">Cost-Effective Scaling</h4>
              <p className="text-gray-300 mb-6">
                Predictable pricing supporting growth from solo operator to team operations. 
                Scale without breaking the bank.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold text-black mb-4">Simple, Transparent Pricing</h3>
          <p className="text-xl text-gray-600">Choose the plan that fits your business</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Solo",
              price: "$99",
              description: "Perfect for individual wholesalers",
              features: [
                "1 User",
                "Unlimited Leads",
                "Lead Scoring (RELAS)",
                "Basic Reporting",
                "Email Support"
              ]
            },
            {
              name: "Team",
              price: "$299",
              description: "For growing wholesaling teams",
              features: [
                "Up to 5 Users",
                "Unlimited Leads & Buyers",
                "Advanced Lead Scoring",
                "Team Collaboration",
                "Priority Support",
                "API Access"
              ],
              popular: true
            },
            {
              name: "Enterprise",
              price: "$599",
              description: "For established operations",
              features: [
                "Up to 15 Users",
                "Everything in Team",
                "Custom Integrations",
                "Dedicated Account Manager",
                "White-Label Options",
                "SLA Guarantee"
              ]
            }
          ].map((plan, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl p-8 border-2 ${
                plan.popular ? 'border-red-600 shadow-xl scale-105' : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="bg-red-600 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
                  MOST POPULAR
                </div>
              )}
              <h4 className="text-2xl font-bold text-black mb-2">{plan.name}</h4>
              <div className="text-4xl font-bold text-red-600 mb-2">
                {plan.price}
                <span className="text-lg text-gray-600">/month</span>
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg className="w-5 h-5 text-red-600 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard"
                className={`block text-center px-6 py-3 rounded-lg font-medium transition-colors ${
                  plan.popular
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'border-2 border-black text-black hover:bg-black hover:text-white'
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Wholesaling Business?
          </h3>
          <p className="text-xl text-red-100 mb-8">
            Join successful wholesalers who are closing more deals with Flipstackk 6.0
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-white text-red-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors text-lg font-bold"
          >
            Start Your Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h5 className="text-xl font-bold mb-4">
                <span className="text-white">Flip</span>
                <span className="text-red-600">stackk</span>
              </h5>
              <p className="text-gray-400">
                Purpose-built CRM for real estate wholesalers
              </p>
            </div>
            <div>
              <h6 className="font-bold mb-4">Product</h6>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#features" className="hover:text-red-600">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-red-600">Pricing</Link></li>
                <li><Link href="/dashboard" className="hover:text-red-600">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold mb-4">Company</h6>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-red-600">About</Link></li>
                <li><Link href="#" className="hover:text-red-600">Contact</Link></li>
                <li><Link href="#" className="hover:text-red-600">Support</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold mb-4">Legal</h6>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-red-600">Privacy</Link></li>
                <li><Link href="#" className="hover:text-red-600">Terms</Link></li>
                <li><Link href="#" className="hover:text-red-600">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Flipstackk 6.0 by KevnBen Estate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
