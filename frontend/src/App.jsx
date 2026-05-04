import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  BarChart3, 
  Mic2, 
  Terminal, 
  Shield, 
  Cpu,
  Video
} from 'lucide-react';

// --- TYPEWRITER EFFECT COMPONENT ---
const TypewriterText = ({ text }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, index + 1));
      index++;
      if (index >= text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayText}</span>;
};

// --- AUTH COMPONENT ---
const AuthView = ({ onBackToHome }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    alert('Logged in successfully!');
  };

  return (
    <div className="h-screen w-full flex bg-[#0D0D0D] items-center justify-center p-6 relative">
      <button 
        onClick={onBackToHome}
        className="absolute top-10 left-10 text-white/40 hover:text-white transition-all text-sm font-medium flex items-center gap-2"
      >
        <ArrowRight className="rotate-180 w-4 h-4" /> Back to Home
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-[#171717] border border-white/5 p-10 rounded-[2rem] shadow-2xl"
      >
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h2>
          <p className="text-[#A0A0A0] text-sm font-medium">Access your NextStep AI dashboard.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-[11px] font-bold text-white/30 uppercase tracking-widest ml-1">Username or Email</label>
            <input 
              type="text" 
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-4 text-white focus:border-white/20 outline-none transition-all"
              placeholder="name@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[11px] font-bold text-white/30 uppercase tracking-widest ml-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0D0D0D] border border-white/5 rounded-xl px-4 py-4 text-white focus:border-white/20 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-white/90 transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? "Authenticating..." : "Sign In"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

// --- HOME PAGE COMPONENT ---
const HomeView = ({ onStart }) => {
  return (
    <div className="bg-[#0D0D0D] min-h-screen text-white font-sans selection:bg-white/10 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/[0.03] bg-[#0D0D0D]/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-[#0D0D0D] font-bold text-sm tracking-tighter italic">N</span>
            </div>
            <span className="text-xl font-bold tracking-tight">NextStep AI</span>
          </div>
          <div className="flex items-center gap-8">
            <button className="text-sm font-semibold text-[#A0A0A0] hover:text-white transition-all">Features</button>
            <button className="text-sm font-semibold text-[#A0A0A0] hover:text-white transition-all">Pricing</button>
            <button 
              onClick={onStart}
              className="px-6 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-white/90 transition-all"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center px-8 pt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">System Online</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-8">
              Master your next <br />
              <span className="text-[#A0A0A0]">interview with AI.</span>
            </h1>
            <p className="text-lg md:text-xl text-[#A0A0A0] leading-relaxed max-w-lg mb-10 font-medium">
              Role-based simulations tailored to your specific technical stack. The intelligent platform that bridges the gap between practice and performance.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={onStart}
                className="w-full sm:w-auto px-10 py-5 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-3 transition-all hover:scale-[1.02]"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl transition-all hover:bg-white/10">
                View Docs
              </button>
            </div>
          </motion.div>

          {/* AI Interviewer Dashboard Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full relative"
          >
            <div className="bg-[#171717] rounded-[2.5rem] border border-white/5 p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.02] blur-[100px] rounded-full"></div>
              
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4 px-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">AI Analysis Session</span>
                </div>
              </div>

              {/* Main Visualizer Area */}
              <div className="aspect-video bg-[#0D0D0D] rounded-3xl mb-6 relative flex flex-col items-center justify-center border border-white/5 overflow-hidden">
                <div className="relative z-10 text-center mb-6">
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Mic2 className="w-8 h-8 text-white/80" />
                  </motion.div>
                  <div className="flex items-center justify-center gap-1.5">
                    {[...Array(8)].map((_, i) => (
                      <motion.div 
                        key={i}
                        animate={{ height: [8, 24, 8], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 0.8 + Math.random(), repeat: Infinity }}
                        className="w-1 bg-white/60 rounded-full"
                      />
                    ))}
                  </div>
                </div>

                {/* AI Transcript Box */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#171717]/80 backdrop-blur-md border border-white/5 p-4 rounded-2xl">
                  <p className="text-[13px] text-white/80 font-medium leading-relaxed">
                    <TypewriterText text="I've noticed your explanation of the architectural patterns was very concise. Can you elaborate on the scalability implications?" />
                  </p>
                </div>
              </div>

              {/* Toolbar */}
              <div className="flex justify-center gap-6">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl transition-all"><Video className="w-5 h-5 text-white/60" /></div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl transition-all"><Mic2 className="w-5 h-5 text-white/60" /></div>
                <div className="p-4 bg-white/10 border border-white/10 rounded-2xl transition-all"><Terminal className="w-5 h-5 text-white" /></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SCROLLING VALUE PROPOSITION --- */}
      <div className="relative z-10">
        {/* Section A: The Problem */}
        <motion.section 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            initial: { opacity: 0 },
            animate: { 
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="py-32 px-8 flex flex-col items-center text-center"
        >
          <motion.h2 
            variants={{
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white/10 mb-12 max-w-4xl"
          >
            Interviews are high-stakes. Preparation shouldn't be.
          </motion.h2>
          <motion.p 
            variants={{
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="text-xl md:text-2xl text-[#A0A0A0] leading-relaxed max-w-2xl font-medium"
          >
            NextStep AI removes the anxiety of the unknown. We provide a safe, high-fidelity environment to fail, learn, and perfect your pitch before you ever step into the room.
          </motion.p>
        </motion.section>

        {/* Section B: The Simulation */}
        <motion.section 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            initial: { opacity: 0 },
            animate: { 
              opacity: 1,
              transition: { staggerChildren: 0.3 }
            }
          }}
          className="py-32 px-8 flex flex-col items-center overflow-hidden"
        >
          <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left side: Text content */}
            <motion.div 
              variants={{
                initial: { opacity: 0, x: -20 },
                animate: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
              }}
              className="text-center lg:text-left"
            >
              <h3 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-8">
                The Live Simulation
              </h3>
              <p className="text-[#A0A0A0] text-xl font-medium leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
                Experience industry-standard mock interview simulations with zero-latency AI analysis. Our neural engine evaluates your logic and presence in real-time.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold text-white/40 uppercase tracking-widest">Low Latency</div>
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold text-white/40 uppercase tracking-widest">Real-time Analysis</div>
              </div>
            </motion.div>
            
            {/* Right side: Animated Terminal Visual */}
            <motion.div 
              variants={{
                initial: { opacity: 0 },
                animate: { opacity: 1, transition: { duration: 0.8, delay: 0.2, ease: "easeOut" } }
              }}
              className="relative w-full"
            >
              <div className="bg-[#1A1A1A] rounded-[2rem] border border-white/10 p-8 shadow-2xl relative overflow-hidden group">
                {/* Subtle Shimmer Effect */}
                <motion.div 
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.01] to-transparent -skew-x-12"
                />

                {/* Terminal Header */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                  </div>
                  <div className="text-[10px] font-bold text-white/20 uppercase tracking-widest">NextStep_AI_Terminal</div>
                </div>

                {/* Terminal Content */}
                <div className="font-mono text-sm md:text-base leading-relaxed space-y-4 min-h-[160px]">
                  <div className="flex items-start gap-3">
                    <span className="text-green-500 font-bold">ai@nextstep:~$</span>
                    <div className="text-white/80">
                      <TypewriterText text="Analyzing your response... Checking for technical depth and clarity." />
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="inline-block w-2 h-4 bg-white/40 ml-1 translate-y-0.5"
                      />
                    </div>
                  </div>
                  
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3 }}
                    className="text-white/20 italic"
                  >
                    {">"} Initializing neural feedback weights...
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4 }}
                    className="text-white/20 italic"
                  >
                    {">"} Calculating scorecard parameters...
                  </motion.div>
                </div>

                {/* Status Bar */}
                <div className="mt-8 flex items-center justify-between text-[10px] font-bold text-white/10 uppercase tracking-widest">
                  <span>Connection: Secure</span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                    Live Input
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Section C: Actionable Insights */}
        <motion.section 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            initial: { opacity: 0 },
            animate: { 
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="py-32 px-8 flex flex-col items-center"
        >
          <div className="max-w-5xl w-full flex flex-col lg:flex-row gap-24 items-center">
            <div className="flex-1 text-center lg:text-left">
              <motion.h2 
                variants={{
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
                }}
                className="text-5xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-12"
              >
                Actionable <br />
                <span className="text-white/40">Insights</span>
              </motion.h2>
              <motion.div 
                variants={{
                  initial: { scaleX: 0 },
                  animate: { scaleX: 1, transition: { duration: 1, ease: "circOut" } }
                }}
                className="w-32 h-1.5 bg-white/10 rounded-full mb-8 lg:mx-0 mx-auto origin-left" 
              />
            </div>
            <div className="flex-1 space-y-16">
              {[
                { title: "Technical Depth", desc: "Our AI evaluates the complexity and accuracy of your logic, ensuring your knowledge matches industry standards." },
                { title: "Communication Clarity", desc: "Master the art of explaining complex topics simply. We track your pace, tone, and vocabulary." },
                { title: "Body Language", desc: "Real-time analysis of eye contact and presence through our vision-integrated simulations." }
              ].map((insight, idx) => (
                <motion.div 
                  key={idx} 
                  variants={{
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                  }}
                  className="space-y-4"
                >
                  <h4 className="text-2xl font-extrabold tracking-tighter text-white">{insight.title}</h4>
                  <p className="text-[#A0A0A0] text-lg font-medium leading-relaxed">{insight.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>

      <footer className="py-20 border-t border-white/5 text-center px-8">
        <p className="text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
          &copy; 2024 NextStep AI &bull; Built for the next generation of developers
        </p>
      </footer>
    </div>
  );
};

// --- REFINED TECHNICAL LOOPS ---
const TerminalLoop = () => (
  <div className="w-full h-40 bg-[#0A0A0A] rounded-xl border border-white/5 overflow-hidden relative group font-mono text-[11px]">
    <div className="flex items-center gap-1.5 px-3 py-2 bg-white/5 border-b border-white/5">
      <div className="w-2 h-2 rounded-full bg-white/10" />
      <div className="w-2 h-2 rounded-full bg-white/10" />
      <div className="w-2 h-2 rounded-full bg-white/10" />
      <span className="text-[9px] text-white/20 ml-2 uppercase tracking-widest">bash — nextstep-cli</span>
    </div>
    <motion.div 
      animate={{ y: [0, -180] }}
      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      className="p-4 text-white/40 leading-relaxed"
    >
      <div className="flex gap-3 text-green-500/60">
        <span>$</span>
        <span>pip install nextstep-ai</span>
      </div>
      <div className="text-white/10">Collecting nextstep-ai...</div>
      <div className="text-white/10">Installing dependencies...</div>
      <div className="mt-2 text-blue-400/50"># Initializing Django ORM layer...</div>
      <div className="text-white/10">Checking model scalability...</div>
      <div className="text-white/10">Analyzing QuerySet performance...</div>
      <div className="mt-2 text-green-500/60">$ python manage.py test</div>
    </motion.div>
    <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]" />
  </div>
);

const ComponentLoop = () => (
  <div className="w-full h-40 bg-[#0A0A0A] rounded-xl border border-white/5 overflow-hidden relative flex items-center justify-center">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />
    <motion.div 
      animate={{ rotate: 360, rotateY: 360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="w-20 h-20 border border-white/10 rounded-lg relative"
    >
      <div className="absolute inset-0 border border-white/5 rounded-full scale-125" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white/20 rounded-full" />
    </motion.div>
  </div>
);

const QueryLoop = () => (
  <div className="w-full h-40 bg-[#0A0A0A] rounded-xl border border-white/5 overflow-hidden relative flex items-center justify-center font-mono">
    <div className="space-y-3 w-full px-6">
      <motion.div 
        animate={{ width: ['20%', '60%', '20%'] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="h-1 bg-white/10 rounded-full"
      />
      <motion.div 
        animate={{ width: ['40%', '80%', '40%'] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        className="h-1 bg-white/10 rounded-full"
      />
      <motion.div 
        animate={{ width: ['10%', '50%', '10%'] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        className="h-1 bg-white/10 rounded-full"
      />
    </div>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02),transparent)]" />
  </div>
);

// --- DOMAIN SELECTION DASHBOARD ---
const DomainSelection = ({ onBack }) => {
  const domains = [
    { 
      id: 'django',
      title: 'Django Backend', 
      sub: 'Evaluate your mastery of MVT architecture, Django ORM optimization, and RESTful API security.',
      visual: TerminalLoop 
    },
    { 
      id: 'react', 
      title: 'React Frontend', 
      sub: 'Test your expertise in State Management, Hook patterns, and Virtual DOM performance.',
      visual: ComponentLoop 
    },
    { 
      id: 'sql', 
      title: 'Database (SQL)', 
      sub: 'Showcase your skills in Advanced SQL joins, window functions, and query indexing.',
      visual: QueryLoop 
    }
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white font-sans selection:bg-white selection:text-black antialiased flex flex-col p-8 md:p-12">
      {/* Header Bar */}
      <header className="max-w-7xl mx-auto w-full flex justify-between items-center mb-20">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">Neural Sync Active / v2.0 Beta</span>
        </div>
        <button 
          onClick={onBack}
          className="text-[11px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-all flex items-center gap-2"
        >
          <ArrowRight className="w-3 h-3 rotate-180" /> Back to Home
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center max-w-7xl mx-auto w-full">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Choose your <span className="text-[#A0A0A0]">Domain.</span>
          </motion.h1>
          <p className="text-[#A0A0A0] text-lg font-medium max-w-2xl mx-auto">
            Select your technical stack to begin the neural evaluation session.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mb-20">
          {domains.map((domain) => (
            <motion.div 
              key={domain.id}
              whileHover={{ y: -8 }}
              className="bg-[#171717] border border-white/5 rounded-[24px] p-8 transition-all duration-500 group cursor-pointer hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
            >
              {/* Subtle Outer Glow on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_50%,white,transparent_70%)]" />

              <div className="relative z-10 space-y-8">
                <div className="opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                  <domain.visual />
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold tracking-tight">{domain.title}</h3>
                  <p className="text-[#A0A0A0] text-[15px] font-medium leading-relaxed">
                    {domain.sub}
                  </p>
                </div>

                <button className="w-full py-4 bg-white text-black font-bold rounded-full flex items-center justify-center gap-2 transition-all group-hover:scale-[1.02] active:scale-[0.98]">
                  Start Interview <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <footer className="max-w-7xl mx-auto w-full text-center py-12">
        <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">
          NextStep AI &bull; Brototype Neural Framework
        </p>
      </footer>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
const App = () => {
  const [view, setView] = useState('home');

  return (
    <AnimatePresence mode="wait">
      {view === 'home' ? (
        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <HomeView onStart={() => setView('hub')} />
        </motion.div>
      ) : (
        <motion.div
          key="hub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <DomainSelection onBack={() => setView('home')} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default App;
