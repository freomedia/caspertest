/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Check, 
  Brain, 
  Timer, 
  BarChart3, 
  Target, 
  Clapperboard, 
  Trophy, 
  Menu, 
  X,
  ArrowRight
} from "lucide-react";
import React, { useState, useEffect } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    },
    viewport: { once: true }
  };

  const competencies = [
    "Collaboration", "Communication", "Empathy", 
    "Equity", "Ethics", "Motivation", 
    "Problem Solving", "Professionalism", "Self-Awareness"
  ];

  return (
    <div className="min-h-screen bg-charcoal-950 font-sans text-gray-200 antialiased selection:bg-neon-blue-500/30 selection:text-white">
      {/* Global Navigation - Sticky Glassmorphism */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? "bg-charcoal-950/60 backdrop-blur-xl border-b border-white/5 py-4" 
            : "bg-transparent py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-neon-blue-500 to-accent-blue rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-neon-blue-500/20">
                <span className="text-white font-bold text-sm">CT</span>
              </div>
              <span className="font-bold text-2xl tracking-tighter text-white">
                CasperTest<span className="text-neon-blue-400">Coach</span>
              </span>
            </a>
            
            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-10">
              {["Features", "Methodology", "Pricing"].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
                  className="text-sm font-semibold tracking-wide text-gray-400 transition-colors hover:text-white"
                >
                  {item}
                </a>
              ))}
              <a 
                href="#pricing"
                className="px-6 py-2.5 rounded-xl bg-white text-black text-sm font-bold transition-all hover:bg-gray-200 hover:scale-[1.02] active:scale-95"
              >
                Sign In
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 rounded-xl text-white bg-white/5 hover:bg-white/10 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 z-40 bg-charcoal-950 md:hidden pt-32 px-6"
        >
          <nav className="flex flex-col gap-8">
            {["Features", "Methodology", "Pricing"].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-3xl font-black text-white hover:text-neon-blue-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a 
              href="#pricing"
              className="mt-8 bg-neon-blue-600 text-white text-center py-5 rounded-xl font-black text-xl shadow-xl shadow-neon-blue-600/20"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </a>
          </nav>
        </motion.div>
      )}

      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center bg-charcoal-950 text-white overflow-hidden pt-20">
          {/* Animated Background Mesh */}
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-neon-blue-500/10 rounded-full blur-[160px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[140px] animate-pulse delay-1000" />
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="max-w-4xl">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold tracking-[0.2em] uppercase text-neon-blue-400 mb-10 backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue-500"></span>
                </span>
                Smarter Prep for 2026
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-6xl md:text-8xl font-black leading-[0.95] mb-10 tracking-tighter"
              >
                Master the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue-400 via-white to-accent-blue">
                  CASPer Exam.
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl font-medium leading-relaxed"
              >
                The only AI-powered platform tailored to the official 9-competency framework. Practice scenarios, get instant feedback, and rank in the top quartile.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-6"
              >
                <a href="#pricing" className="inline-flex items-center justify-center px-10 py-5 text-lg font-black bg-white text-black rounded-xl hover:scale-[1.03] active:scale-95 transition-all shadow-2xl shadow-white/10">
                  Try it for Free
                  <ArrowRight className="ml-3 w-6 h-6" />
                </a>
                <a href="#how-it-works" className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold bg-white/5 text-white rounded-xl hover:bg-white/10 border border-white/10 backdrop-blur-md transition-all">
                  Watch Demo
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section - Feature Cards focus */}
        <section id="features" className="py-24 lg:py-32 bg-charcoal-900 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              {...fadeIn}
              className="mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
                SaaS-Grade <br />Features.
              </h2>
              <p className="text-xl text-gray-400 font-medium max-w-xl">
                Advanced tools for serious applicants. Built for precision and speed.
              </p>
            </motion.div>
            
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <FeatureCard 
                icon={<Brain className="w-8 h-8" />} 
                title="AI Feedback Engine"
                desc="Proprietary models evaluate 9 distinct attributes in real-time, providing actionable score adjustments."
              />
              <FeatureCard 
                icon={<Timer className="w-8 h-8" />} 
                title="Timed Simulations"
                desc="The most accurate simulation of the CASPer interface. Train your speed and narrative pacing."
              />
              <FeatureCard 
                icon={<BarChart3 className="w-8 h-8" />} 
                title="Deep Insights"
                desc="Heatmaps identify exactly which competencies are pulling down your overall score."
              />
              <FeatureCard 
                icon={<Target className="w-8 h-8" />} 
                title="Scenario Bank"
                desc="60+ premium scenarios covering healthcare ethics, professional boundaries, and interpersonal conflict."
              />
              <FeatureCard 
                icon={<Clapperboard className="w-8 h-8" />} 
                title="Video Masterclass"
                desc="Curated high-contrast video lessons showing you the architecture of a top-tier response."
              />
              <FeatureCard 
                icon={<Trophy className="w-8 h-8" />} 
                title="Global Benchmarks"
                desc="Anonymized rankings let you know where you stand against the current applicant cycle."
              />
            </motion.div>
          </div>
        </section>

        {/* Competencies Section - Inverted for contrast */}
        <section id="methodology" className="py-24 lg:py-32 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeIn} className="max-w-3xl mb-20 text-left">
              <h2 className="text-4xl md:text-6xl font-black text-black mb-8 tracking-tighter">9 Core Skills.</h2>
              <p className="text-xl text-gray-600 font-medium leading-relaxed">
                The CASPer test isn't about being right. It's about demonstrating these specific competencies. Our system tracks all of them.
              </p>
            </motion.div>
            
            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {competencies.map((comp) => (
                <motion.div 
                  key={comp}
                  variants={fadeIn}
                  className="bg-gray-50 border border-gray-100 rounded-xl px-8 py-8 flex flex-col justify-between group hover:border-neon-blue-500/50 hover:bg-white hover:shadow-xl hover:shadow-neon-blue-500/5 transition-all duration-300"
                >
                  <div className="text-neon-blue-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Competency</div>
                  <span className="text-xl font-bold text-black group-hover:text-neon-blue-600 transition-colors">{comp}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 lg:py-32 bg-charcoal-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeIn} className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">Scale your Prep.</h2>
              <p className="text-xl text-gray-400 font-medium">Unlock the full platform. One-time payment, no subscriptions.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-charcoal-950 rounded-[2rem] border border-white/10 p-12 lg:p-16 shadow-[0_0_80px_rgba(59,130,246,0.1)] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue-500/10 rounded-full blur-[100px] -mr-32 -mt-32 transition-transform group-hover:scale-110" />
                
                <div className="text-center mb-12 relative z-10">
                  <span className="inline-block bg-neon-blue-500/10 text-neon-blue-400 text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-[0.3em] mb-6 border border-neon-blue-500/20">
                    Annual Pass
                  </span>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-8xl font-black text-white tracking-tighter">$397</span>
                    <span className="text-gray-500 font-black text-2xl uppercase tracking-tighter">aud</span>
                  </div>
                </div>
                
                <div className="space-y-6 mb-12 relative z-10">
                  <PricingItem text="Unlimited AI marking for all practice sets" />
                  <PricingItem text="Access to the 2026 Scenario Library" />
                  <PricingItem text="Video Masterclass Series (4K resolution)" />
                  <PricingItem text="Personalised Competency Heatmaps" />
                  <PricingItem text="Priority Rater Support" />
                </div>
                
                <button className="relative z-10 block w-full text-center px-8 py-5 text-xl font-black bg-neon-blue-600 text-white rounded-xl hover:bg-neon-blue-500 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-neon-blue-600/30">
                  Get Full Access Now
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-white text-black relative z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-tight">Start Scoring <br />Better, Today.</h2>
            <p className="text-2xl text-gray-600 mb-12 max-w-xl mx-auto font-medium">
              Don't leave your ethics score to guesswork. Join the most advanced prep platform in the world.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#pricing" className="px-10 py-5 text-xl font-extrabold bg-black text-white rounded-xl hover:scale-105 transition-all">
                Get Started
              </a>
              <span className="text-sm font-bold text-gray-400 capitalize">Used by 5,000+ applicants</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-charcoal-950 text-gray-500 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-20 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-10">
                <div className="w-8 h-8 bg-neon-blue-600 rounded-lg" />
                <span className="font-bold text-xl text-white tracking-tighter">CasperTestCoach</span>
              </div>
              <p className="text-lg leading-relaxed max-w-sm mb-10 font-medium">
                SaaS-driven preparation for the modern healthcare applicant. Precision, intelligence, and confidence.
              </p>
              <div className="flex gap-6 grayscale opacity-50 hover:grayscale-0 transition-all">
                <img src="https://img.icons8.com/ios-filled/50/ffffff/twitter.png" className="w-6 h-6" alt="Twitter" />
                <img src="https://img.icons8.com/ios-filled/50/ffffff/linkedin.png" className="w-6 h-6" alt="LinkedIn" />
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">Product</h4>
              <ul className="space-y-4 font-bold">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-[0.3em] mb-10">Legal</h4>
              <ul className="space-y-4 font-bold">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-8">
            <p className="text-sm font-bold tracking-tight">© 2026 CasperTestCoach. All rights reserved.</p>
            <p className="max-w-md text-[10px] uppercase tracking-widest text-center md:text-right font-black opacity-30 leading-loose">
              Not affiliated with Acuity Insights or the official CASPer exam. 
              The most advanced independent coaching platform.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      variants={{
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 }
      }}
      className="bg-charcoal-800 rounded-xl p-10 border border-white/5 hover:border-neon-blue-500/30 hover:bg-neon-blue-500/[0.02] hover:shadow-[0_0_40px_rgba(59,130,246,0.05)] transition-all duration-500 group"
    >
      <div className="w-16 h-16 bg-white/5 text-neon-blue-400 rounded-xl flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-neon-blue-500 group-hover:text-white transition-all duration-500">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-gray-400 leading-relaxed font-medium">{desc}</p>
    </motion.div>
  );
}

function PricingItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4 text-gray-300 font-bold">
      <div className="p-1 bg-neon-blue-500/20 rounded-md shrink-0">
        <Check className="w-4 h-4 text-neon-blue-400" strokeWidth={4} />
      </div>
      <span className="text-lg tracking-tight">{text}</span>
    </div>
  );
}
