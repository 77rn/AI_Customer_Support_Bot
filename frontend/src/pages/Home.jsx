import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeService, setActiveService] = useState(0);

  const testimonials = [
    {
      name: "Aarav Mehta",
      designation: "CTO",
      review: "Our chatbot was custom-built to match our workflows perfectly. It now automates most customer interactions and provides instant data insights — just one prompt away from complete analytics and AI-driven results.",
      rating: 5
    },
    {
      name: "Michael Chen",
      designation: "Operations Director",
      review: "The AI automation has streamlined our lead management process. The chatbot captures, qualifies, and routes leads automatically, while also delivering real-time analytics with a single prompt for data-driven decisions.",
      rating: 5
    },
    {
      name: "Emily Thompson",
      designation: "Marketing Head",
      review: "Since implementing the lead generation chatbot, we've seen a major increase in conversion rates. It personalizes conversations, provides campaign analytics instantly, and delivers AI-powered insights in one prompt.",
      rating: 5
    },
    {
      name: "Oliver Harris",
      designation: "HR Director",
      review: "Our internal HR chatbot handles employee queries seamlessly and gives data analytics on workforce trends. One prompt is all it takes to get AI-powered insights and performance metrics.",
      rating: 5
    }
  ];

  const services = [
    {
      title: 'Custom Chatbot Creation & Integration',
      description: 'Build intelligent, context-aware AI chatbots tailored to your unique business needs. Seamlessly integrate with your existing HR systems, CRMs, ERPs, and custom enterprise platforms to automate customer support, employee queries, and operational workflows.',
      features: [
        'HR System Integration (Workday, SAP SuccessFactors, BambooHR)',
        'CRM Integration (Salesforce, HubSpot, Zoho)',
        'ERP Integration (SAP, Oracle, NetSuite)',
        'Custom API & Legacy System Support',
        '24/7 Automated Support',
        'Multi-language Capabilities'
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Lead Generation & Email Automation',
      description: 'Capture, qualify, and nurture leads automatically with AI-powered chatbots and intelligent email sequences. Drive conversions with personalized interactions and automated follow-ups that engage prospects at the perfect moment.',
      features: [
        'Automated Lead Capture & Qualification',
        'Smart Email Campaign Orchestration',
        'Personalized Follow-up Sequences',
        'Lead Scoring & Prioritization',
        'CRM Auto-sync & Data Enrichment',
        'A/B Testing & Analytics'
      ],
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      gradient: 'from-green-500 to-teal-600'
    }
  ];

  const coreValues = [
    {
      title: 'Integrity',
      description: 'We are dedicated to open communication and high transparency, advocating honesty from product development to support, ensuring trust every step of the way.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Collaboration',
      description: 'We prioritise teamwork as a cornerstone of success, building strong relationships and celebrating every success as a collective win.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      gradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'Trust',
      description: 'We are committed to delivering dependable products crafted with precision and tested rigorously for consistent performance.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      gradient: 'from-orange-500 to-red-600'
    },
    {
      title: 'Customer Obsession',
      description: 'Our customers are at the heart of everything we do, focused on building lasting relationships and making their success our priority.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      gradient: 'from-pink-500 to-purple-600'
    },
    {
      title: 'Innovation Excellence',
      description: 'We champion a culture of ongoing innovation, staying at the forefront of technology and pushing boundaries.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      title: 'Security First',
      description: 'Enterprise-grade security protecting your data with encryption, compliance standards, and rigorous privacy protocols.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      gradient: 'from-cyan-500 to-blue-600'
    }
  ];

  const enhancedServices = [
    {
      title: "AI Database Intelligence",
      description: "Transform your database into an intelligent assistant. Ask questions in plain English and get instant visual insights, reports, and analytics.",
      gradient: "from-blue-600 to-purple-600",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      features: [
        "Natural language queries",
        "Real-time data visualization",
        "Automated report generation",
        "Multi-database connectivity"
      ]
    },
    {
      title: "Lead Generation & Email Automation",
      description: "Automate your entire email marketing workflow. From lead capture to conversion, let AI handle personalized campaigns and follow-ups.",
      gradient: "from-green-600 to-teal-600",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      features: [
        "Intelligent lead scoring",
        "Personalized email sequences",
        "A/B testing automation",
        "Performance analytics"
      ]
    },
    {
      title: "Custom AI Solutions",
      description: "Tailored AI solutions designed specifically for your business needs. From chatbots to predictive analytics, we build it all.",
      gradient: "from-orange-600 to-red-600",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      features: [
        "Custom model training",
        "API integration",
        "Scalable architecture",
        "24/7 support & maintenance"
      ]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-24 md:py-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-konayam-blue opacity-10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 opacity-10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400 opacity-5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-md mb-8 border border-gray-200 dark:border-gray-700">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-konayam-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-konayam-blue"></span>
              </span>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">AI-Powered Business Solutions</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
              The smarter way to
              <span className="block mt-2 bg-gradient-to-r from-konayam-blue via-purple-600 to-blue-700 bg-clip-text text-transparent">
                connect your business with AI
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-4xl mx-auto leading-relaxed">
              Empowering businesses with intelligent AI agents and seamless integrations across CRM, sales, marketing, email, HR, and ERP systems.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/contact"
                className="group relative bg-konayam-blue text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105"
              >
                <span className="relative z-10">Get Started Today</span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <Link
                to="/contact"
                className="group bg-white dark:bg-gray-800 text-konayam-blue dark:text-blue-400 px-10 py-4 rounded-full text-lg font-semibold border-2 border-konayam-blue dark:border-blue-600 hover:bg-konayam-blue hover:text-white dark:hover:bg-blue-600 transition-all duration-300 shadow-md hover:shadow-xl transform hover:scale-105"
              >
                <span className="inline-flex items-center gap-2">
                  Schedule a Demo
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Free Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Quick Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Enterprise-Grade Security</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium">Dedicated Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Sections - Added right after hero */}
      <div className="bg-gray-50 dark:bg-gray-900">
        {/* Database Intelligence Section */}
        <section className="py-20 bg-white dark:bg-gray-900 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div className="order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 px-4 py-2 rounded-full mb-6">
                  <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">Data Intelligence</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  AI Chatbot for <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Database Intelligence</span>
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  Simply ask your database anything in plain language. "What were my sales last month?" or "Show me top customers" - Our AI chatbot instantly understands your questions and delivers visual insights, reports, and analytics in seconds.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    {
                      title: "Ask in Plain English",
                      description: "\"What's my revenue this quarter?\" - Just type your question naturally",
                      gradient: "from-blue-500 to-purple-600"
                    },
                    {
                      title: "Instant Visual Answers",
                      description: "Get charts, graphs, and reports automatically generated from your data",
                      gradient: "from-green-500 to-teal-600"
                    },
                    {
                      title: "No Technical Skills Needed",
                      description: "No SQL, no coding - just ask and get answers like talking to an analyst",
                      gradient: "from-orange-500 to-red-600"
                    }
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{feature.title}</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Explore BI Solutions
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>

              {/* Enhanced Animated Visualization */}
              <div className="order-1 lg:order-2 relative">
                <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-2xl">
                  <DatabaseChatInterface />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Email Automation Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Enhanced Animated Visualization */}
              <div className="relative">
                <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 shadow-2xl">
                  <EmailChatInterface />
                </div>
              </div>

              {/* Content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900 px-4 py-2 rounded-full mb-6">
                  <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">Marketing Automation</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  AI Chatbot for <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Lead Generation & Email</span>
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  Tell our AI chatbot what you need: "Send welcome emails to new leads" or "Create a follow-up campaign for inactive customers." It automatically sets up campaigns, sends personalized emails, and tracks everything for you.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    {
                      title: "Command with Natural Language",
                      description: "\"Send a follow-up to all leads from this week\" - Just tell it what you need",
                      gradient: "from-blue-500 to-purple-600"
                    },
                    {
                      title: "Automatic Campaign Setup",
                      description: "AI creates personalized email sequences, schedules, and workflows instantly",
                      gradient: "from-green-500 to-teal-600"
                    },
                    {
                      title: "Real-time Results & Reports",
                      description: "Ask \"How's my campaign doing?\" and get instant performance metrics",
                      gradient: "from-orange-500 to-red-600"
                    }
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{feature.title}</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                  Start Generating Leads
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced Services Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Our Services
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Comprehensive AI-powered solutions designed to transform your business operations and drive growth
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {enhancedServices.map((service, index) => (
                <div
                  key={index}
                  className="group relative bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700 overflow-hidden"
                  onMouseEnter={() => setActiveService(index)}
                >
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                 
                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 text-white transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500`}>
                      {service.icon}
                    </div>
                    {/* Title */}
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-purple-600 transition-all duration-300">
                      {service.title}
                    </h3>
                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    {/* Features List */}
                    <div className="space-y-3 w-full">
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">Key Features:</p>
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start text-left">
                          <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                    {/* Learn More Link */}
                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 w-full">
                      <button className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:gap-2 transition-all duration-300 group/link mx-auto">
                        Learn More
                        <svg className="w-5 h-5 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Why Choose Konayam Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Konayam?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our AI-powered solutions are designed to work seamlessly across all your business systems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:-translate-y-2">
              <div className="relative w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">Seamless Integration</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                Connect effortlessly with HR systems, CRMs, ERPs, marketing tools, and custom enterprise systems for unified operations
              </p>
              <div className="mt-6 flex justify-center">
                <div className="flex items-center gap-2 text-sm text-konayam-blue dark:text-blue-400 font-semibold">
                  <span>One-Click Setup</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="group bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:-translate-y-2">
              <div className="relative w-20 h-20 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">AI-Powered Intelligence</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                Advanced AI technology delivers context-aware responses, intelligent automation, and data-driven decision-making
              </p>
              <div className="mt-6 flex justify-center">
                <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 font-semibold">
                  <span>Smart Automation</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="group bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:-translate-y-2">
              <div className="relative w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">Enterprise Security</h3>
              <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                Bank-grade security with end-to-end encryption, compliance standards, and rigorous data protection protocols
              </p>
              <div className="mt-6 flex justify-center">
                <div className="flex items-center gap-2 text-sm text-orange-600 dark:text-orange-400 font-semibold">
                  <span>SOC 2 Compliant</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Core, Our Culture Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What We Stand For
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Guiding principles that drive everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 border-2 border-gray-200 dark:border-gray-700 hover:border-transparent hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-br ${value.gradient} rounded-xl flex items-center justify-center text-white mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-300 dark:bg-purple-900 opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-300 dark:bg-blue-900 opacity-10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-md mb-6 border border-gray-200 dark:border-gray-700">
              <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Client Success Stories</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover why businesses trust Konayam for their AI integration needs
            </p>
          </div>
          
          <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-200 dark:border-gray-700">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <div className="w-12 h-12 bg-gradient-to-br from-konayam-blue to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
            </div>

            <div className="text-center mt-6">
              <div className="flex justify-center mb-6">
                {renderStars(testimonials[currentTestimonial].rating)}
              </div>
              <p className="text-lg md:text-2xl text-gray-700 dark:text-gray-200 italic mb-8 leading-relaxed font-light">
                "{testimonials[currentTestimonial].review}"
              </p>
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-konayam-blue to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {testimonials[currentTestimonial].name.charAt(0)}
                </div>
                <div className="text-left">
                  <div className="text-gray-900 dark:text-white font-bold text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-gray-500 dark:text-gray-400">
                    {testimonials[currentTestimonial].designation}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-10 space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'w-8 bg-konayam-blue shadow-lg'
                      : 'w-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-br from-konayam-blue via-blue-600 to-purple-700 dark:from-blue-900 dark:via-blue-800 dark:to-purple-900 py-24 overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white dark:bg-gray-800 rounded-full mb-6 shadow-xl">
            <svg className="w-8 h-8 text-konayam-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Transform Your Business Operations?
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 dark:text-blue-200 mb-10 max-w-3xl mx-auto leading-relaxed">
            Join thousands of businesses using Konayam to drive efficiency with AI-powered automation and take your operations to the next level
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <Link
              to="/contact"
              className="group bg-white text-konayam-blue px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-white/30 transform hover:scale-105"
            >
              <span className="inline-flex items-center gap-2">
                Get Started Today
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
            <Link
              to="/contact"
              className="group bg-transparent text-white px-10 py-4 rounded-full text-lg font-bold border-2 border-white hover:bg-white hover:text-konayam-blue transition-all duration-300 shadow-xl transform hover:scale-105"
            >
              Schedule a Demo
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-blue-100">
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-semibold">Free Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-semibold">Quick Setup</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-semibold">Enterprise-Grade Security</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-semibold">Dedicated Support</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Database Chat Interface Component with Line Graph and Bar Graph
function DatabaseChatInterface() {
  const [bars, setBars] = useState([65, 85, 45, 90]);
  const [linePoints, setLinePoints] = useState([40, 55, 45, 70, 65, 85, 80]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => Math.random() * 60 + 40));
      setLinePoints(prev => prev.map(() => Math.random() * 60 + 30));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Generate SVG path for line graph
  const generatePath = () => {
    const width = 280;
    const height = 100;
    const points = linePoints.map((point, i) => {
      const x = (i / (linePoints.length - 1)) * width;
      const y = height - (point / 100) * height;
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
  };

  const generateAreaPath = () => {
    const width = 280;
    const height = 100;
    const points = linePoints.map((point, i) => {
      const x = (i / (linePoints.length - 1)) * width;
      const y = height - (point / 100) * height;
      return `${x},${y}`;
    });
    return `M 0,${height} L ${points.join(' L ')} L ${width},${height} Z`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">AI Database Assistant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Ask me anything about your data</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="space-y-4">
        {/* User Question */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] shadow-lg">
            <p className="text-sm font-medium">Show me sales trends for the past week</p>
          </div>
        </div>

        {/* AI Response with Line Graph */}
        <div className="flex justify-start">
          <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-tl-none px-4 py-3 max-w-[90%] shadow-lg">
            <p className="text-sm text-gray-900 dark:text-white mb-3">
              Here's your weekly sales trend showing <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">23% growth</span>:
            </p>
            
            {/* Line Graph */}
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <svg viewBox="0 0 280 120" className="w-full h-28">
                {/* Grid lines */}
                <g className="opacity-20">
                  {[0, 25, 50, 75, 100].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={100 - y}
                      x2="280"
                      y2={100 - y}
                      stroke="currentColor"
                      strokeWidth="0.5"
                      className="text-gray-400"
                    />
                  ))}
                </g>
                
                {/* Area under line */}
                <path
                  d={generateAreaPath()}
                  fill="url(#gradient-area)"
                  className="transition-all duration-1000"
                  opacity="0.3"
                />
                
                {/* Line */}
                <path
                  d={generatePath()}
                  fill="none"
                  stroke="url(#gradient-line)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-1000"
                />
                
                {/* Data points */}
                {linePoints.map((point, i) => {
                  const x = (i / (linePoints.length - 1)) * 280;
                  const y = 100 - (point / 100) * 100;
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="#fff"
                      stroke="url(#gradient-line)"
                      strokeWidth="2"
                      className="transition-all duration-1000"
                    />
                  );
                })}
                
                {/* Gradients */}
                <defs>
                  <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#9333EA" />
                  </linearGradient>
                  <linearGradient id="gradient-area" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#9333EA" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* User Follow-up */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] shadow-lg">
            <p className="text-sm font-medium">Compare this month vs last month</p>
          </div>
        </div>

        
        {/* AI Response with Bar Graph Comparison */}
        <div className="flex justify-start">
  <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-tl-none px-4 py-3 w-full sm:w-[95%] md:w-[90%] shadow-lg">
    <p className="text-sm text-gray-900 dark:text-white mb-3 text-center sm:text-left">
      Monthly comparison showing{" "}
      <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">
        +25% growth
      </span>
      :
    </p>

    {/* Chart Container */}
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-lg p-4 sm:p-5 border border-blue-200 dark:border-blue-800 w-full">
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4 pb-3 border-b border-gray-200 dark:border-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-r from-indigo-400 to-indigo-500 rounded shadow-sm"></div>
          <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
            Last Month
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded shadow-sm"></div>
          <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300">
            This Month
          </span>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 sm:h-56 md:h-64 overflow-hidden">
        {bars.map((height, i) => (
          <div key={i} className="flex-1 flex flex-col items-center">
            {/* Week Label */}
            <div className="text-[10px] sm:text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
              W{i + 1}
            </div>

            {/* Bar Container */}
            <div className="w-full flex gap-1 sm:gap-2 items-end h-full">
              {/* Last Month Bar */}
              <div className="flex-1 flex flex-col justify-end items-center">
                <span className="text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1">
                  ${(height * 2.5).toFixed(0)}K
                </span>
                <div
                  className="w-full bg-gradient-to-t from-indigo-400 via-indigo-500 to-indigo-600 rounded-t-lg transition-all duration-1000 ease-out shadow-lg relative group/bar"
                  style={{
                    height: `${height * 0.8}%`,
                    minHeight: "30px",
                  }}
                >
                  <div className="absolute inset-0 bg-white opacity-10"></div>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover/bar:opacity-20 transition-opacity rounded-t-lg"></div>
                </div>
              </div>

              {/* This Month Bar */}
              <div className="flex-1 flex flex-col justify-end items-center">
                <span className="text-[10px] sm:text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                  ${(height * 3).toFixed(0)}K
                </span>
                <div
                  className="w-full bg-gradient-to-t from-emerald-500 via-teal-500 to-cyan-500 rounded-t-lg shadow-xl transition-all duration-1000 ease-out relative overflow-hidden group/bar"
                  style={{
                    height: `${height}%`,
                    minHeight: "35px",
                  }}
                >
                  <div className="absolute inset-0 bg-white opacity-10"></div>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover/bar:opacity-20 transition-opacity"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Growth Indicator */}
      <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600 flex flex-wrap items-center justify-center gap-2 text-center">
        <svg
          className="w-4 h-4 text-green-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
          />
        </svg>
        <span className="text-xs sm:text-sm font-semibold text-green-600 dark:text-green-400">
          Average increase: 25% across all weeks
        </span>
      </div>
    </div>
  </div>
</div>


        {/* User Question about Top Performers */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] shadow-lg">
            <p className="text-sm font-medium">Show top 3 products by revenue</p>
          </div>
        </div>

        {/* AI Response with Horizontal Bar Chart */}
        <div className="flex justify-start">
          <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-tl-none px-4 py-3 max-w-[90%] shadow-lg">
            <p className="text-sm text-gray-900 dark:text-white mb-3">Top 3 products by revenue this quarter:</p>
            
            {/* Horizontal Bar Chart */}
            <div className="space-y-3">
              {[
                { name: 'Product A - Enterprise Suite', value: 85, amount: '$125.5K', color: 'from-blue-500 to-purple-600' },
                { name: 'Product B - Pro Plan', value: 70, amount: '$98.2K', color: 'from-green-500 to-teal-600' },
                { name: 'Product C - Starter Pack', value: 55, amount: '$76.8K', color: 'from-orange-500 to-red-600' }
              ].map((product, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{product.name}</span>
                    <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">{product.amount}</span>
                  </div>
                  <div className="relative h-6 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${product.color} rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2`}
                      style={{ width: `${product.value}%` }}
                    >
                      <span className="text-xs font-bold text-white drop-shadow">{product.value}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Input Box */}
      <div className="flex items-center gap-2 bg-white dark:bg-gray-700 rounded-full px-4 py-3 shadow-lg border-2 border-blue-200 dark:border-blue-600">
        <input 
          type="text" 
          placeholder="Ask about your data..." 
          className="flex-1 bg-transparent border-none outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400"
          disabled
        />
        <button className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// Email Chat Interface Component with Enhanced Visualizations
function EmailChatInterface() {
  const [progress, setProgress] = useState([100, 70, 40]);
  const [pieData, setPieData] = useState([45, 30, 25]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => [
        100,
        Math.min(100, prev[1] + 10),
        Math.min(100, prev[2] + 5)
      ]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Generate pie chart slices
  const generatePieSlices = () => {
    let currentAngle = -90;
    return pieData.map((value, i) => {
      const angle = (value / 100) * 360;
      const startAngle = currentAngle;
      const endAngle = currentAngle + angle;
      currentAngle = endAngle;
      
      const startX = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
      const startY = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
      const endX = 50 + 40 * Math.cos((endAngle * Math.PI) / 180);
      const endY = 50 + 40 * Math.sin((endAngle * Math.PI) / 180);
      
      const largeArc = angle > 180 ? 1 : 0;
      
      return {
        path: `M 50 50 L ${startX} ${startY} A 40 40 0 ${largeArc} 1 ${endX} ${endY} Z`,
        color: i === 0 ? '#3B82F6' : i === 1 ? '#10B981' : '#F59E0B'
      };
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">AI Email Assistant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Tell me what you need</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="space-y-4">
        {/* User Command */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] shadow-lg">
            <p className="text-sm font-medium">Send welcome emails to all new leads from today</p>
          </div>
        </div>

        {/* AI Response */}
        <div className="flex justify-start">
          <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-tl-none px-4 py-3 max-w-[90%] shadow-lg">
            <p className="text-sm text-gray-900 dark:text-white mb-3">
              ✅ Campaign created! I've set up a welcome email sequence for <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">23 new leads</span>.
            </p>
            
            {/* Enhanced Campaign Preview */}
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-lg p-3 space-y-2 border border-blue-200 dark:border-blue-800">
              {[
                { status: 'Sent', color: 'bg-green-500', text: 'Email 1: Welcome & Introduction', time: 'Sent now', progress: progress[0] },
                { status: 'Scheduled', color: 'bg-yellow-500', text: 'Email 2: Product Benefits', time: 'Tomorrow 10 AM', progress: progress[1] },
                { status: 'Pending', color: 'bg-gray-400', text: 'Email 3: Special Offer', time: 'In 3 days', progress: progress[2] }
              ].map((email, i) => (
                <div key={i} className="bg-white dark:bg-gray-700 rounded-lg p-3 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 ${email.color} rounded-full`}></div>
                    <span className="text-xs text-gray-700 dark:text-gray-300 flex-1">{email.text}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                      <div 
                        className={`${email.color} h-1.5 rounded-full transition-all duration-1000`}
                        style={{ width: `${email.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">{email.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Follow-up */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] shadow-lg">
            <p className="text-sm font-medium">Show me engagement breakdown</p>
          </div>
        </div>

        {/* AI Response with Pie Chart */}
        <div className="flex justify-start">
          <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-tl-none px-4 py-3 max-w-[90%] shadow-lg">
            <p className="text-sm text-gray-900 dark:text-white mb-3">Email engagement distribution:</p>
            
            {/* Pie Chart */}
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center justify-center gap-4">
                <svg viewBox="0 0 100 100" className="w-32 h-32">
                  {generatePieSlices().map((slice, i) => (
                    <path
                      key={i}
                      d={slice.path}
                      fill={slice.color}
                      className="transition-all duration-1000"
                      opacity="0.9"
                    />
                  ))}
                  <circle cx="50" cy="50" r="20" fill="white" className="dark:fill-gray-700" />
                </svg>
                <div className="space-y-2">
                  {[
                    { label: 'Opened', value: '45%', color: 'bg-blue-500' },
                    { label: 'Clicked', value: '30%', color: 'bg-green-500' },
                    { label: 'Bounced', value: '25%', color: 'bg-yellow-500' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className={`w-3 h-3 ${item.color} rounded`}></div>
                      <span className="text-xs text-gray-700 dark:text-gray-300">{item.label}: <span className="font-bold">{item.value}</span></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* User Question */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-[80%] shadow-lg">
            <p className="text-sm font-medium">How's my campaign performing?</p>
          </div>
        </div>

        {/* AI Stats Response with Enhanced Cards */}
        <div className="flex justify-start">
          <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-tl-none px-4 py-3 max-w-[90%] shadow-lg">
            <p className="text-sm text-gray-900 dark:text-white mb-3">Here's your campaign performance:</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: '847', label: 'Emails Delivered', gradient: 'from-green-400 to-teal-500', icon: '📧' },
                { value: '72%', label: 'Open Rate', gradient: 'from-blue-400 to-purple-500', icon: '👁️' },
                { value: '45%', label: 'Click Rate', gradient: 'from-orange-400 to-red-500', icon: '🖱️' },
                { value: '38', label: 'Conversions', gradient: 'from-purple-400 to-pink-500', icon: '✨' }
              ].map((stat, i) => (
                <div key={i} className={`bg-gradient-to-br ${stat.gradient} rounded-lg p-3 shadow-lg transform hover:scale-105 transition-transform duration-300`}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-2xl font-bold text-white drop-shadow-lg">{stat.value}</div>
                    <div className="text-xl">{stat.icon}</div>
                  </div>
                  <div className="text-xs text-white font-medium opacity-90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Input Box */}
      <div className="flex items-center gap-2 bg-white dark:bg-gray-700 rounded-full px-4 py-3 shadow-lg border-2 border-blue-200 dark:border-blue-600">
        <input 
          type="text" 
          placeholder="Tell me what campaign to create..." 
          className="flex-1 bg-transparent border-none outline-none text-sm text-gray-900 dark:text-white placeholder-gray-400"
          disabled
        />
        <button className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default Home;