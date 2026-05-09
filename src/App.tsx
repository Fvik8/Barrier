import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Zap, 
  Dna, 
  Stethoscope, 
  Menu, 
  X, 
  ArrowRight, 
  ChevronRight,
  Microscope,
  CheckCircle2,
  Globe,
  Award
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-obsidian/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-bio-teal rounded-full flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-obsidian" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter uppercase">Barrier</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase opacity-80">
          <a href="#science" className="hover:text-bio-teal transition-colors">Science</a>
          <a href="#product" className="hover:text-bio-teal transition-colors">Product</a>
          <a href="#trust" className="hover:text-bio-teal transition-colors">Trust</a>
          <button className="px-5 py-2 bg-clinical-white text-obsidian rounded-full font-bold hover:bg-bio-teal transition-all">
            Preserve Access
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-clinical-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-obsidian border-b border-white/10 p-6 flex flex-col gap-6 md:hidden shadow-2xl"
          >
            <a href="#science" className="text-xl font-display uppercase tracking-tight" onClick={() => setIsMenuOpen(false)}>Science</a>
            <a href="#product" className="text-xl font-display uppercase tracking-tight" onClick={() => setIsMenuOpen(false)}>Product</a>
            <a href="#trust" className="text-xl font-display uppercase tracking-tight" onClick={() => setIsMenuOpen(false)}>Trust</a>
            <button className="w-full py-4 bg-bio-teal text-obsidian font-bold rounded-xl uppercase tracking-widest">
              Shop Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-bio-teal/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-prestige-gold/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 font-display">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[10px] uppercase tracking-[0.3em] px-2 py-1 border border-white/20 rounded text-bio-teal font-bold bg-bio-teal/5">
              Available Now: Sequence 01
            </span>
          </div>
          <h1 className="text-6xl lg:text-8xl font-bold leading-[0.9] mb-6 text-gradient uppercase tracking-tighter">
            The Architecture <br /> of Resilience.
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-lg leading-relaxed font-sans">
            Premium oral BPC-157 targeted at the gut-barrier axis. Engineered for systematic repair, neural optimization, and rapid tissue recovery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-bio-teal text-obsidian rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(45,212,191,0.4)] transition-all group">
              Start Your Protocol <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 glass-card rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
              Clinical Abstract
            </button>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
            <div>
              <p className="text-2xl font-bold text-clinical-white">99.8%</p>
              <p className="text-[10px] uppercase tracking-wider text-white/40">Purity Grade</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-clinical-white">S.A.</p>
              <p className="text-[10px] uppercase tracking-wider text-white/40">Gastric Stable</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-clinical-white">2.5mg</p>
              <p className="text-[10px] uppercase tracking-wider text-white/40">Dosage Precision</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="w-full aspect-square glass-card rounded-[2rem] p-1 flex items-center justify-center relative overflow-hidden">
            {/* Visual concept of a peptide molecule */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(45,212,191,0.1),transparent_70%)] animate-pulse" />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="relative w-64 h-64 border border-bio-teal/20 rounded-full flex items-center justify-center"
            >
              <div className="absolute top-0 w-4 h-4 bg-bio-teal rounded-full shadow-[0_0_15px_rgba(45,212,191,1)]" />
              <div className="absolute bottom-0 w-4 h-4 bg-prestige-gold rounded-full shadow-[0_0_15px_rgba(212,175,55,1)]" />
              <Dna className="w-32 h-32 text-clinical-white/20" />
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                 <p className="text-sm font-display uppercase tracking-[0.2em] mb-1 font-bold text-bio-teal">Barrier-01</p>
                 <p className="text-xs text-white/40 font-mono tracking-widest uppercase italic">Sequence: Gly-Pro-Pro...</p>
              </div>
            </div>
          </div>
          
          <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl max-w-[200px]">
            <p className="text-xs italic text-white/60 mb-2 leading-tight">
              "The most significant advancement in oral bioavailability I've encountered."
            </p>
            <p className="text-[10px] uppercase font-bold tracking-tighter">— Dr. Julian Voss, Bio-Tech Advisor</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ScienceSection = () => {
  const steps = [
    {
      title: "Molecular Integrity",
      desc: "Our BPC-157 is synthesized using a proprietary liquid-phase method, ensuring a purity level that exceeds pharmaceutical standards for biological research.",
      icon: <Dna className="w-6 h-6" />
    },
    {
      title: "Gastric Shielding",
      desc: "Typical peptides degrade in stomach acid. Barrier uses a SNAC-carrier technology to bypass enzymatic breakdown, delivering the payload directly to the gut barrier.",
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      title: "Systemic Upregulation",
      desc: "Once absorbed, BPC-157 signals the upregulation of VEGFR2, facilitating the formation of healthy new blood vessels and accelerated collagen synthesis.",
      icon: <Zap className="w-6 h-6" />
    }
  ];

  return (
    <section id="science" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center max-w-3xl mx-auto font-display">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 uppercase tracking-tight">The Science of <span className="text-bio-teal">Recovery</span>.</h2>
          <p className="text-lg text-white/50 font-sans">
            BPC-157 is a pentadecapeptide composed of 15 amino acids. It is a partial sequence of a body protection compound (BPC) that is discovered in and isolated from human gastric juice.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 rounded-[2rem] hover:border-bio-teal/40 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-bio-teal/10 flex items-center justify-center text-bio-teal mb-6 group-hover:bg-bio-teal group-hover:text-obsidian transition-all">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 font-display uppercase tracking-tight">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6 font-sans">
                {step.desc}
              </p>
              <div className="flex items-center text-xs font-bold uppercase tracking-widest text-bio-teal gap-2 cursor-pointer">
                View Data <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductFeature = () => {
  return (
    <section id="product" className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
         <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative aspect-square glass-card rounded-[3rem] overflow-hidden group"
         >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550505393-fa14f3f9f43a?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
            <div className="absolute bottom-10 left-10 p-8 glass-card rounded-2xl max-w-sm">
                <p className="text-xl font-display font-bold uppercase tracking-tighter mb-2">Sequence Protocol 01</p>
                <div className="flex gap-1 mb-3">
                  {[1,2,3,4,5].map(i => <CheckCircle2 key={i} className="w-4 h-4 text-bio-teal" />)}
                </div>
                <p className="text-xs text-white/60 mb-6">30 Daily Servings. Medical-grade UV-protective glass vessel. Tamper-evident seal.</p>
                <p className="text-3xl font-display font-light">$185.00</p>
            </div>
         </motion.div>

         <div>
            <h2 className="text-4xl md:text-6xl font-bold font-display uppercase leading-none mb-8 tracking-tighter">Premium <br /> Bio-Engineering.</h2>
            <div className="space-y-8">
               <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center font-bold font-display">01</div>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-tight mb-2">Gut-Barrier Reinforcement</h4>
                    <p className="text-sm text-white/50 leading-relaxed font-sans">Repair tight junctions and optimize the mucosal lining of the GI tract for peak nutrient absorption and immune defense.</p>
                  </div>
               </div>
               <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center font-bold font-display">02</div>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-tight mb-2">Systemic Anti-Inflammatory</h4>
                    <p className="text-sm text-white/50 leading-relaxed font-sans">Target systemic inflammation at the molecular level, reducing joint discomfort and accelerating workout recovery.</p>
                  </div>
               </div>
               <div className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center font-bold font-display">03</div>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-tight mb-2">Neural Pathway Support</h4>
                    <p className="text-sm text-white/50 leading-relaxed font-sans">Research indicates cross-functional benefits for the Gut-Brain axis, supporting clearer focus and cognitive durability.</p>
                  </div>
               </div>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-12 w-full py-5 bg-clinical-white text-obsidian rounded-2xl font-bold text-xl uppercase tracking-wider hover:bg-bio-teal transition-all"
            >
              Apply For Access
            </motion.button>
            <p className="mt-4 text-[10px] uppercase text-center tracking-[.3em] font-bold text-white/30">Next Batch: May 15th — Limited to 500 Subscribers</p>
         </div>
      </div>
    </section>
  );
};

const TrustSection = () => {
    return (
        <section id="trust" className="py-24 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="flex flex-col items-center p-6 glass-card rounded-[2rem]">
                        <Microscope className="w-8 h-8 mb-4 text-bio-teal" />
                        <p className="text-sm font-bold uppercase tracking-tight">3rd Party Tested</p>
                        <p className="text-[10px] text-white/40 tracking-widest uppercase">Purity Verification</p>
                    </div>
                    <div className="flex flex-col items-center p-6 glass-card rounded-[2rem]">
                        <Globe className="w-8 h-8 mb-4 text-bio-teal" />
                        <p className="text-sm font-bold uppercase tracking-tight">Globally Formulated</p>
                        <p className="text-[10px] text-white/40 tracking-widest uppercase">Pure Sourcing</p>
                    </div>
                    <div className="flex flex-col items-center p-6 glass-card rounded-[2rem]">
                        <Award className="w-8 h-8 mb-4 text-bio-teal" />
                        <p className="text-sm font-bold uppercase tracking-tight">Doctor Formulated</p>
                        <p className="text-[10px] text-white/40 tracking-widest uppercase">Clinical Standards</p>
                    </div>
                    <div className="flex flex-col items-center p-6 glass-card rounded-[2rem]">
                        <Stethoscope className="w-8 h-8 mb-4 text-bio-teal" />
                        <p className="text-sm font-bold uppercase tracking-tight">GMP Certified</p>
                        <p className="text-[10px] text-white/40 tracking-widest uppercase">Facility Grade</p>
                    </div>
                </div>

                <div className="mt-20 p-12 glass-card rounded-[3rem] relative overflow-hidden bg-gradient-to-br from-bio-teal/5 to-transparent">
                    <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-3xl md:text-5xl font-display font-bold uppercase mb-6 tracking-tighter">Not for Everyone. <br /> Engineered for You.</h3>
                            <p className="text-white/60 mb-8 font-sans">Most wellness brands focus on marketing. We focus on peptide stability. Our process takes 3x longer, but the biological outcome is non-negotiable.</p>
                            <div className="flex items-center gap-4">
                                <div className="h-0.5 w-12 bg-bio-teal" />
                                <span className="text-xs uppercase tracking-widest font-bold">Transparency Protocol 0.1</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-6 bg-white/5 rounded-2xl">
                                <p className="text-3xl font-display font-bold">0.0</p>
                                <p className="text-[10px] text-white/40 uppercase tracking-widest">Heavy Metals</p>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl">
                                <p className="text-3xl font-display font-bold">99.9%</p>
                                <p className="text-[10px] text-white/40 uppercase tracking-widest">Peptide Yield</p>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl">
                                <p className="text-3xl font-display font-bold">USA</p>
                                <p className="text-[10px] text-white/40 uppercase tracking-widest">Manufactured</p>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl">
                                <p className="text-3xl font-display font-bold">SNAC</p>
                                <p className="text-[10px] text-white/40 uppercase tracking-widest">Delivery System</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

const Footer = () => {
    return (
        <footer className="py-20 border-t border-white/5 bg-obsidian">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
                <div className="col-span-2">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 bg-bio-teal rounded-full flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-obsidian" />
                        </div>
                        <span className="font-display font-bold text-xl tracking-tighter uppercase">Barrier</span>
                    </div>
                    <p className="text-white/40 max-w-sm mb-6 text-sm leading-relaxed">
                        Los Angeles, California. <br /> Exploring the boundaries of human durability through biotechnological peptide synthesis.
                    </p>
                    <div className="flex gap-4">
                         <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-bio-teal transition-colors cursor-pointer">
                            <div className="w-4 h-4 bg-white/40 rounded-sm" />
                         </div>
                         <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-bio-teal transition-colors cursor-pointer">
                            <div className="w-4 h-4 bg-white/40 rounded-sm" />
                         </div>
                    </div>
                </div>
                <div>
                    <h5 className="font-bold uppercase text-[10px] tracking-widest text-white/60 mb-6">The Lab</h5>
                    <ul className="space-y-4 text-sm text-white/40 font-medium tracking-tight">
                        <li><a href="#" className="hover:text-bio-teal transition-all">Clinical Data</a></li>
                        <li><a href="#" className="hover:text-bio-teal transition-all">Sourcing</a></li>
                        <li><a href="#" className="hover:text-bio-teal transition-all">Formulation</a></li>
                        <li><a href="#" className="hover:text-bio-teal transition-all">Transparency</a></li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-bold uppercase text-[10px] tracking-widest text-white/60 mb-6">Support</h5>
                    <ul className="space-y-4 text-sm text-white/40 font-medium tracking-tight">
                        <li><a href="#" className="hover:text-bio-teal transition-all">Track Order</a></li>
                        <li><a href="#" className="hover:text-bio-teal transition-all">Help Center</a></li>
                        <li><a href="#" className="hover:text-bio-teal transition-all">Subscriptions</a></li>
                        <li><a href="#" className="hover:text-bio-teal transition-all">Privacy</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[10px] text-white/20 uppercase tracking-[.2em]">© 2026 Barrier Biologics. All rights reserved.</p>
                <div className="flex gap-8 text-[10px] text-white/20 uppercase tracking-[.2em]">
                    <span>FDA Disclaimer</span>
                    <span>Longevity Network</span>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-8">
                 <p className="text-[9px] text-white/10 uppercase leading-loose text-center">
                    The statements made regarding these products have not been evaluated by the Food and Drug Administration. The efficacy of these products has not been confirmed by FDA-approved research. These products are not intended to diagnose, treat, cure or prevent any disease.
                 </p>
            </div>
        </footer>
    )
}

const ProtocolQuiz = () => {
    const [step, setStep] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    const questions = [
        {
            q: "What is your primary performance objective?",
            options: ["Optimized Metabolism", "Systemic Recovery", "Cognitive Durability"]
        },
        {
            q: "Current GI Sensitivity Level?",
            options: ["High (Frequent Dysbiosis)", "Moderate", "Occasional Stress Response"]
        }
    ];

    return (
        <>
            <motion.div 
               initial={{ y: 100 }}
               animate={{ y: 0 }}
               className="fixed bottom-10 right-10 z-[60]"
            >
                <button 
                  onClick={() => setIsOpen(true)}
                  className="px-6 py-3 bg-bio-teal text-obsidian font-bold rounded-full shadow-[0_0_30px_rgba(45,212,191,0.3)] hover:scale-105 transition-all flex items-center gap-2"
                >
                    <Zap className="w-4 h-4" /> Personalize Your Protocol
                </button>
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
                        <motion.div 
                           initial={{ opacity: 0 }}
                           animate={{ opacity: 1 }}
                           exit={{ opacity: 0 }}
                           onClick={() => setIsOpen(false)}
                           className="absolute inset-0 bg-obsidian/90 backdrop-blur-xl"
                        />
                        <motion.div 
                           initial={{ scale: 0.9, opacity: 0 }}
                           animate={{ scale: 1, opacity: 1 }}
                           exit={{ scale: 0.9, opacity: 0 }}
                           className="glass-card w-full max-w-xl p-12 rounded-[3rem] relative z-10 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8">
                                <button onClick={() => setIsOpen(false)}><X className="text-white/40 hover:text-white" /></button>
                            </div>

                            {step < questions.length ? (
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-bio-teal font-bold mb-4">Step 0{step + 1} / 02</p>
                                    <h3 className="text-3xl font-display font-bold uppercase mb-8 leading-tight">{questions[step].q}</h3>
                                    <div className="space-y-4">
                                        {questions[step].options.map((opt, i) => (
                                            <button 
                                                key={i}
                                                onClick={() => setStep(step + 1)}
                                                className="w-full text-left p-5 border border-white/10 rounded-2xl hover:bg-white/5 hover:border-bio-teal/50 transition-all font-sans group flex justify-between items-center"
                                            >
                                                {opt}
                                                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 bg-bio-teal/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <ShieldCheck className="w-8 h-8 text-bio-teal" />
                                    </div>
                                    <h3 className="text-3xl font-display font-bold uppercase mb-4">Protocol Identified: Alpha-1</h3>
                                    <p className="text-white/50 mb-8 font-sans">Based on your metrics, we recommend a 90-day loading phase followed by maintenance titration.</p>
                                    <button 
                                        onClick={() => { setIsOpen(false); setStep(0); }}
                                        className="w-full py-4 bg-bio-teal text-obsidian font-bold rounded-xl uppercase tracking-widest"
                                    >
                                        Retrieve Reservation
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default function App() {
  return (
    <div className="min-h-screen bg-obsidian text-clinical-white selection:bg-bio-teal selection:text-obsidian overflow-x-hidden">
      <Navbar />
      <Hero />
      <ScienceSection />
      <ProductFeature />
      <TrustSection />
      <Footer />
      <ProtocolQuiz />
      
      {/* Decorative background element */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-bio-teal/5 rounded-full blur-[150px] -mr-96 -mt-96 opacity-50" />
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-prestige-gold/5 rounded-full blur-[150px] -ml-64 -mb-64 opacity-30" />
      </div>
    </div>
  );
}
