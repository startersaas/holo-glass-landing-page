
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Index = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrollNavVisible, setIsScrollNavVisible] = useState(false);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrollNavVisible(scrollY > 600);
      
      // Reveal animation on scroll
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          element.classList.add('revealed');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pricingPlans = [
    {
      name: 'BASIC',
      price: 199,
      features: ['5 Team Members', 'Basic Analytics', 'Email Support', '10GB Storage', 'Mobile App Access'],
      details: 'Perfect for small teams getting started with advanced collaboration tools and basic project management features.'
    },
    {
      name: 'PREMIUM',
      price: 299,
      features: ['25 Team Members', 'Advanced Analytics', 'Priority Support', '100GB Storage', 'API Access', 'Custom Integrations'],
      details: 'Ideal for growing businesses that need enhanced features, advanced reporting, and dedicated customer support.'
    },
    {
      name: 'PRO',
      price: 499,
      features: ['Unlimited Members', 'Enterprise Analytics', '24/7 Support', 'Unlimited Storage', 'White-label Solution', 'Custom Development'],
      details: 'Enterprise-grade solution with unlimited scalability, premium support, and custom development capabilities.'
    }
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden font-roboto-condensed">
      {/* Background Image */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: 'url("/lovable-uploads/dcb57028-c78c-44b2-a111-3c79b470f2cb.png")'
        }}
      />
      
      {/* Header */}
      <header className="relative z-50 p-6">
        <div className="glass-container rounded-2xl p-4 flex justify-between items-center">
          <div className="holo-text text-2xl font-bold tracking-wider">
            STARSHIP.DEV
          </div>
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="glass-container rounded-xl p-3 hover:glass-strong transition-all duration-300"
          >
            <Menu className="w-6 h-6 text-cyan-400" />
          </button>
        </div>
      </header>

      {/* Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsDrawerOpen(false)} />
          <div className="glass-strong w-80 h-full p-8 animate-slide-in-up">
            <div className="flex justify-between items-center mb-8">
              <h2 className="holo-text-bright text-3xl font-bold">NAVIGATION</h2>
              <button onClick={() => setIsDrawerOpen(false)}>
                <X className="w-8 h-8 text-cyan-400" />
              </button>
            </div>
            <nav className="space-y-6">
              {['HOME', 'FEATURES', 'PRICING', 'ABOUT', 'CONTACT'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block holo-text text-2xl py-3 px-4 glass-container rounded-xl hover:glass-strong transition-all duration-300 break-words"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Scroll Navigation */}
      {isScrollNavVisible && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-40 animate-slide-in-up">
          <div className="glass-strong rounded-2xl p-4 flex space-x-4">
            {['LOGIN', 'REGISTER', 'BENEFITS', 'TEAMS', 'PLANS'].map((item) => (
              <button
                key={item}
                className="glass-container px-6 py-3 rounded-xl holo-text text-lg font-bold hover:glass-strong transition-all duration-300 break-words"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="relative z-10 px-6">
        {/* Hero Section */}
        <section className="py-20 text-center reveal">
          <div className="glass-container rounded-3xl p-12 max-w-6xl mx-auto">
            <h1 className="holo-text-bright text-8xl md:text-9xl font-bold mb-8 break-words holo-pulse">
              DREAM, CHAT, CREATE
            </h1>
            <p className="holo-text text-4xl md:text-5xl mb-12 break-words">
              YOUR 24/7 AI TEAM AWAITS
            </p>
            
            {/* Action Buttons */}
            <div className="glass-strong rounded-2xl p-8 inline-block">
              <div className="flex flex-col md:flex-row gap-6 justify-center">
                <button className="glass-container px-12 py-6 rounded-2xl holo-text-bright text-3xl font-bold hover:glass-strong transition-all duration-300 transform hover:scale-105 break-words">
                  TRY IT OUT NOW
                </button>
                <button className="glass-container px-12 py-6 rounded-2xl holo-text-bright text-3xl font-bold hover:glass-strong transition-all duration-300 transform hover:scale-105 break-words">
                  REGISTER PRO
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 reveal">
          <div className="max-w-7xl mx-auto">
            <h2 className="holo-text-bright text-6xl font-bold text-center mb-16 break-words">
              CHOOSE YOUR PLAN
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <div
                  key={index}
                  className={`glass-container rounded-3xl p-8 transition-all duration-500 cursor-pointer transform hover:scale-105 ${
                    expandedCard === index ? 'glass-strong scale-105' : ''
                  }`}
                  onMouseEnter={() => setExpandedCard(index)}
                  onMouseLeave={() => setExpandedCard(null)}
                >
                  <h3 className="holo-text-bright text-4xl font-bold mb-4 break-words">
                    {plan.name}
                  </h3>
                  <div className="holo-text text-6xl font-bold mb-8 break-words">
                    ${plan.price}
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="holo-text text-2xl break-words">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                  
                  {expandedCard === index && (
                    <div className="animate-fade-in-up">
                      <div className="glass-strong rounded-2xl p-6 mb-6">
                        <p className="holo-text text-xl break-words">
                          {plan.details}
                        </p>
                      </div>
                      <button className="w-full glass-container py-4 rounded-2xl holo-text-bright text-2xl font-bold hover:glass-strong transition-all duration-300 break-words">
                        GET STARTED
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 reveal">
          <div className="max-w-6xl mx-auto">
            <div className="glass-container rounded-3xl p-12">
              <h2 className="holo-text-bright text-6xl font-bold text-center mb-16 break-words">
                ADVANCED FEATURES
              </h2>
              
              <div className="grid md:grid-cols-2 gap-12">
                <div className="glass-strong rounded-2xl p-8">
                  <h3 className="holo-text-bright text-4xl font-bold mb-6 break-words">
                    AI-POWERED AUTOMATION
                  </h3>
                  <p className="holo-text text-2xl break-words">
                    Revolutionary artificial intelligence that learns your workflow patterns and automates repetitive tasks, increasing productivity by 300% while maintaining perfect accuracy.
                  </p>
                </div>
                
                <div className="glass-strong rounded-2xl p-8">
                  <h3 className="holo-text-bright text-4xl font-bold mb-6 break-words">
                    QUANTUM COLLABORATION
                  </h3>
                  <p className="holo-text text-2xl break-words">
                    Next-generation team collaboration tools that enable real-time synchronization across multiple dimensions of project management and creative workflows.
                  </p>
                </div>
                
                <div className="glass-strong rounded-2xl p-8">
                  <h3 className="holo-text-bright text-4xl font-bold mb-6 break-words">
                    HOLOGRAPHIC INTERFACE
                  </h3>
                  <p className="holo-text text-2xl break-words">
                    Immersive 3D workspace that transforms how you interact with data, featuring gesture controls and voice commands for the ultimate user experience.
                  </p>
                </div>
                
                <div className="glass-strong rounded-2xl p-8">
                  <h3 className="holo-text-bright text-4xl font-bold mb-6 break-words">
                    NEURAL ANALYTICS
                  </h3>
                  <p className="holo-text text-2xl break-words">
                    Deep learning algorithms that provide predictive insights and intelligent recommendations based on comprehensive data analysis and pattern recognition.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 reveal">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-container rounded-3xl p-12">
              <h2 className="holo-text-bright text-6xl font-bold mb-8 break-words">
                JOIN THE FUTURE TODAY
              </h2>
              <p className="holo-text text-3xl mb-12 break-words">
                Experience the next evolution of digital collaboration and AI-powered productivity
              </p>
              <button className="glass-strong px-16 py-8 rounded-2xl holo-text-bright text-4xl font-bold hover:scale-105 transition-all duration-300 break-words">
                START YOUR JOURNEY
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
