import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import {
    ArrowRight,
    BarChart3,
    Mic2,
    Terminal,
    Shield,
    Cpu,
    Zap,
    Video,
    CheckCircle2,
    XCircle,
    Award,
    BookOpen,
    Loader2,
    Sparkles,
    Code2,
    Mic,
    Square,
    Volume2,
    Activity
} from 'lucide-react';

// --- TYPEWRITER EFFECT COMPONENT ---
const TypewriterText = ({ text, onComplete, className }) => {
    const [displayText, setDisplayText] = useState('');

    useEffect(() => {
        setDisplayText('');
        let index = 0;
        const interval = setInterval(() => {
            setDisplayText(text.slice(0, index + 1));
            index++;
            if (index >= text.length) {
                clearInterval(interval);
                if (onComplete) setTimeout(onComplete, 500);
            }
        }, 30);
        return () => clearInterval(interval);
    }, [text]);

    return <span className={className}>{displayText}</span>;
};

// --- VOICE VISUALIZER COMPONENT (SIRI STYLE) ---
const VoiceVisualizer = ({ isRecording, analyser }) => {
    const canvasRef = React.useRef(null);

    React.useEffect(() => {
        if (!isRecording || !analyser) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrame;

        const render = () => {
            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);
            analyser.getByteFrequencyData(dataArray);

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const width = canvas.width;
            const height = canvas.height;
            const centerY = height / 2;

            // Draw 3 layers of waves for "Gooey/Siri" effect
            const layers = [
                { opacity: 0.1, speed: 0.05, color: '#FFFFFF' },
                { opacity: 0.2, speed: 0.08, color: '#A0A0A0' },
                { opacity: 0.5, speed: 0.12, color: '#FFFFFF' }
            ];

            layers.forEach((layer, index) => {
                ctx.beginPath();
                ctx.strokeStyle = layer.color;
                ctx.lineWidth = index === 2 ? 3 : 1.5;
                ctx.globalAlpha = layer.opacity;

                for (let i = 0; i < width; i++) {
                    const amplitude = (dataArray[Math.floor((i / width) * bufferLength)] / 255) * 60;
                    const y = centerY + Math.sin(i * 0.02 + Date.now() * layer.speed) * amplitude;
                    if (i === 0) ctx.moveTo(i, y);
                    else ctx.lineTo(i, y);
                }
                ctx.stroke();
            });

            animationFrame = requestAnimationFrame(render);
        };

        render();
        return () => cancelAnimationFrame(animationFrame);
    }, [isRecording, analyser]);

    return (
        <canvas 
            ref={canvasRef} 
            className="w-full h-full rounded-[2rem]"
            width={800}
            height={160}
        />
    );
};

// --- NEURAL PARTICLES COMPONENT ---
const NeuralParticles = ({ isTransmitting }) => {
    if (!isTransmitting) return null;
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: '50%', y: '85%' }}
                    animate={{ 
                        opacity: [0, 1, 0],
                        x: ['50%', `${40 + Math.random() * 20}%`],
                        y: ['85%', '40%'],
                        scale: [1, 1.5, 0.5]
                    }}
                    transition={{ 
                        duration: 2 + Math.random(), 
                        repeat: Infinity, 
                        delay: i * 0.15,
                        ease: "easeOut"
                    }}
                    className="absolute w-1 h-1 bg-white/40 rounded-full blur-[1px] shadow-[0_0_8px_white]"
                />
            ))}
        </div>
    );
};

// --- WORD FADE ANIMATION COMPONENT ---
const WordFade = ({ text, onComplete }) => {
    if (!text || typeof text !== 'string') return null;
    const words = text.split(' ');
    
    return (
        <div className="flex flex-wrap justify-center gap-x-[0.3em] gap-y-1">
            {words.map((word, i) => (
                <motion.span
                    key={`${text}-${i}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    onAnimationComplete={() => {
                        if (i === words.length - 1 && onComplete) {
                            onComplete();
                        }
                    }}
                    transition={{ 
                        duration: 0.6, 
                        delay: i * 0.04,
                        ease: [0.2, 0.65, 0.3, 0.9]
                    }}
                    className="inline-block"
                >
                    {word}
                </motion.span>
            ))}
        </div>
    );
};

// --- ROBOT AVATAR COMPONENT ---
const RobotAvatar = ({ isListening, isDecoding }) => {
    return (
        <div className="relative w-32 h-32 flex items-center justify-center">
            {/* Background Glow */}
            <motion.div 
                animate={{ 
                    scale: (isListening || isDecoding) ? [1, 1.2, 1] : [1, 1.05, 1],
                    opacity: isListening ? [0.1, 0.3, 0.1] : isDecoding ? 0.4 : [0.05, 0.1, 0.05],
                    backgroundColor: isDecoding ? '#FFFFFF' : '#FFFFFF'
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-full blur-3xl"
            />
            
            {/* Robot Head */}
            <motion.div 
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-20 h-20 bg-[#111] border border-white/10 rounded-[2.5rem] flex flex-col items-center justify-center shadow-2xl"
            >
                {/* Ears / Sensors */}
                <motion.div 
                    animate={{ height: isListening ? [12, 24, 12] : [12, 14, 12] }}
                    className="absolute -left-1 w-1.5 bg-white/20 rounded-full"
                />
                <motion.div 
                    animate={{ height: isListening ? [12, 24, 12] : [12, 14, 12] }}
                    className="absolute -right-1 w-1.5 bg-white/20 rounded-full"
                />

                {/* Eyes */}
                <div className="flex gap-4 mb-1">
                    <motion.div 
                        animate={{ 
                            scaleY: [1, 1, 0.1, 1, 1],
                            backgroundColor: (isListening || isDecoding) ? '#FFFFFF' : '#fff',
                            boxShadow: isDecoding ? '0 0 15px #FFFFFF' : '0 0 8px rgba(255,255,255,0.4)'
                        }}
                        transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
                        className="w-2.5 h-2.5 rounded-full"
                    />
                    <motion.div 
                        animate={{ 
                            scaleY: [1, 1, 0.1, 1, 1],
                            backgroundColor: (isListening || isDecoding) ? '#FFFFFF' : '#fff',
                            boxShadow: isDecoding ? '0 0 15px #FFFFFF' : '0 0 8px rgba(255,255,255,0.4)'
                        }}
                        transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
                        className="w-2.5 h-2.5 rounded-full"
                    />
                </div>
                
                {/* Mouth / Voice Line */}
                <motion.div 
                    animate={{ 
                        width: (isListening || isDecoding) ? [12, 24, 12] : [12, 14, 12],
                        opacity: (isListening || isDecoding) ? 1 : 0.3
                    }}
                    className="h-0.5 bg-white/40 rounded-full mt-2"
                />
            </motion.div>
        </div>
    );
};

// --- FEEDBACK BENTO COMPONENT ---
const FeedbackBento = ({ feedback }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl px-4"
        >
            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-2xl">
                <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em] mb-3">Neural Score</span>
                <span className="text-4xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">{feedback.score}<span className="text-white/20 text-xl">/10</span></span>
            </div>
            <div className="col-span-2 bg-white/[0.03] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${feedback.score >= 5 ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'}`} />
                    <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.3em]">AI Evaluation</span>
                </div>
                <p className="text-sm text-white/70 leading-relaxed font-medium italic">"{feedback.explanation}"</p>
            </div>
        </motion.div>
    );
};

// --- PROGRESS RING COMPONENT ---
const ProgressRing = ({ current, max }) => {
    const progress = Math.min((current / max) * 100, 100);
    const radius = 9;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <svg className="w-5 h-5 rotate-[-90deg]">
            <circle
                className="text-white/5"
                strokeWidth="2"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="10"
                cy="10"
            />
            <motion.circle
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 0.5 }}
                className={`${progress >= 100 ? 'text-red-500' : 'text-white/40'}`}
                strokeWidth="2"
                strokeDasharray={circumference}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="10"
                cy="10"
            />
        </svg>
    );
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


// --- CONFIGURATION MODAL ---
const ConfigModal = ({ domain, onClose, onStart, showToast }) => {
    const [difficulty, setDifficulty] = useState('Intermediate');
    const [duration, setDuration] = useState('10 min');
    const [isLoading, setIsLoading] = useState(false);

    const difficulties = ['Beginner', 'Intermediate', 'Expert'];
    const durations = ['5 min', '10 min', '15 min'];

    const handleStartInterview = async () => {
        setIsLoading(true);
        const durationMinutes = parseInt(duration.split(' ')[0]);
        const payload = {
            domain: domain.id,
            difficulty: difficulty.toLowerCase(),
            duration_minutes: durationMinutes
        };

        try {
            const response = await fetch('http://127.0.0.1:8000/api/start-interview/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Failed to start interview');

            if (data.first_question) {
                onStart({
                    domainId: domain.id,
                    domainTitle: domain.title,
                    difficulty: difficulty,
                    duration: durationMinutes,
                    sessionId: data.session_id,
                    firstQuestion: data.first_question
                });
            }
        } catch (error) {
            console.error("❌ Interview Start Error:", error.message);
            showToast("Failed to start session", null);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md"
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-[#171717] border border-white/10 w-full max-w-lg rounded-[24px] p-10 shadow-2xl relative overflow-hidden"
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-white/20 hover:text-white transition-all"
                >
                    <ArrowRight className="w-5 h-5 rotate-180" />
                </button>

                <div className="space-y-10">
                    <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">Session Configuration</span>
                        <h2 className="text-3xl font-bold tracking-tight">{domain.title}</h2>
                        <p className="text-white/40 text-[15px] leading-relaxed">{domain.sub}</p>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-4">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 ml-1">Expertise Level</label>
                            <div className="flex flex-wrap gap-2">
                                {difficulties.map((d) => (
                                    <button
                                        key={d}
                                        onClick={() => setDifficulty(d)}
                                        className={`px-6 py-3 text-[11px] font-bold rounded-full transition-all duration-300 border ${difficulty === d
                                                ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                                                : 'bg-white/5 text-white/40 border-white/5 hover:border-white/10 hover:text-white/60'
                                            }`}
                                    >
                                        {d}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 ml-1">Session Length</label>
                            <div className="flex flex-wrap gap-2">
                                {durations.map((t) => (
                                    <button
                                        key={t}
                                        onClick={() => setDuration(t)}
                                        className={`px-6 py-3 text-[11px] font-bold rounded-full transition-all duration-300 border ${duration === t
                                                ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                                                : 'bg-white/5 text-white/40 border-white/5 hover:border-white/10 hover:text-white/60'
                                            }`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleStartInterview}
                        disabled={isLoading}
                        className={`w-full py-5 bg-white text-black font-extrabold rounded-[16px] overflow-hidden relative shadow-[0_20px_40px_rgba(255,255,255,0.05)] transition-all active:scale-[0.98] ${isLoading ? 'opacity-80' : ''}`}
                    >
                        <div className="relative z-10 flex items-center justify-center gap-2 text-sm tracking-tight uppercase">
                            {isLoading ? 'Initializing Neural Engine...' : 'Start Interview Session'}
                            {!isLoading && <ArrowRight className="w-4 h-4" />}
                        </div>
                        {isLoading && (
                            <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent -skew-x-12"
                            />
                        )}
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
};

// --- DOMAIN CARD COMPONENT ---
const DomainCard = ({ domain, onSelect }) => {
    const colorMap = {
        blue: 'group-hover:shadow-[0_20px_50px_rgba(59,130,246,0.2)] group-hover:border-blue-500/30',
        yellow: 'group-hover:shadow-[0_20px_50px_rgba(234,179,8,0.2)] group-hover:border-yellow-500/30',
        green: 'group-hover:shadow-[0_20px_50px_rgba(34,197,94,0.2)] group-hover:border-green-500/30',
        cyan: 'group-hover:shadow-[0_20px_50px_rgba(6,182,212,0.2)] group-hover:border-cyan-500/30',
    };

    const gradientMap = {
        blue: 'bg-[radial-gradient(circle_at_50%_50%,#3b82f6,transparent_70%)]',
        yellow: 'bg-[radial-gradient(circle_at_50%_50%,#eab308,transparent_70%)]',
        green: 'bg-[radial-gradient(circle_at_50%_50%,#22c55e,transparent_70%)]',
        cyan: 'bg-[radial-gradient(circle_at_50%_50%,#06b6d4,transparent_70%)]',
    };

    return (
        <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            onClick={onSelect}
            className={`bg-[#111] border border-white/5 rounded-[2.5rem] p-10 transition-all duration-500 group cursor-pointer relative overflow-hidden flex flex-col h-full min-h-[360px] ${colorMap[domain.color]}`}
        >
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${gradientMap[domain.color]}`} />

            <div className="relative z-10 space-y-8 flex-1 flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-colors">
                    <domain.visual className="w-6 h-6 text-white/40 group-hover:text-white transition-colors" />
                </div>

                <div className="space-y-4">
                    <h3 className="text-3xl font-bold tracking-tight">{domain.title}</h3>
                    <p className="text-white/25 text-[15px] font-medium leading-relaxed">
                        {domain.sub}
                    </p>
                </div>

                <div className="pt-6 mt-auto">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/20 group-hover:text-white transition-all">
                        Initialize Core <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

// --- DOMAIN SELECTION DASHBOARD ---
const DomainSelection = ({ onBack, onStartSession, showToast }) => {
    const [selectedDomain, setSelectedDomain] = useState(null);

    const domains = [
        {
            id: 'python',
            title: 'Python Core',
            sub: 'Master Decorators, Generators, AsyncIO, and Memory Management.',
            visual: Terminal,
            color: 'blue'
        },
        {
            id: 'javascript',
            title: 'JS Core',
            sub: 'Closures, Event Loop, Prototypes, and ES2024 features.',
            visual: Cpu,
            color: 'yellow'
        },
        {
            id: 'golang',
            title: 'Go Core',
            sub: 'Goroutines, Channels, Pointers, and Systems Performance.',
            visual: Zap,
            color: 'cyan'
        },
        {
            id: 'dotnet',
            title: '.NET Core',
            sub: 'C# Syntax, LINQ, Garbage Collection, and Multithreading.',
            visual: Code2,
            color: 'green'
        }
    ];

    return (
        <div className="min-h-screen bg-[#000000] text-white font-sans selection:bg-white selection:text-black antialiased flex flex-col p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-white/[0.02] blur-[120px] rounded-full -translate-y-1/2 -z-10" />

            <header className="max-w-7xl mx-auto w-full flex justify-between items-center mb-24 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_green]" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">Neural Sync Active / v2.0 Beta</span>
                </div>
                <button
                    onClick={onBack}
                    className="text-[11px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-all flex items-center gap-2"
                >
                    <ArrowRight className="w-3 h-3 rotate-180" /> Back to Home
                </button>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center max-w-7xl mx-auto w-full relative z-10">
                <div className="text-center mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-7xl font-bold tracking-tight mb-6"
                    >
                        Choose your <span className="text-white/40">Domain.</span>
                    </motion.h1>
                    <p className="text-white/30 text-lg font-medium max-w-2xl mx-auto">
                        Select a technical stack to configure and begin the neural evaluation session.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full max-w-7xl">
                    {domains.map((domain) => (
                        <DomainCard
                            key={domain.id}
                            domain={domain}
                            onSelect={() => setSelectedDomain(domain)}
                        />
                    ))}
                </div>
            </main>

            <AnimatePresence>
                {selectedDomain && (
                    <ConfigModal
                        domain={selectedDomain}
                        onClose={() => setSelectedDomain(null)}
                        onStart={onStartSession}
                        showToast={showToast}
                    />
                )}
            </AnimatePresence>

            <footer className="max-w-7xl mx-auto w-full text-center py-20 relative z-10 space-y-4">
                <div className="flex items-center justify-center gap-3">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Neural Link Active</span>
                </div>
                <p className="text-[9px] font-bold text-white/5 uppercase tracking-[0.5em]">
                    Brototype Neural Framework &bull; AI Performance Metrics v3.1
                </p>
            </footer>
        </div>
    );
};

// --- INTERVIEW ROOM COMPONENT ---
const InterviewRoom = ({ sessionData, onEnd }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(sessionData.firstQuestion);
    const [history, setHistory] = useState([]);
    const [timeLeft, setTimeLeft] = useState(sessionData.duration * 60);
    const [questionTimeLeft, setQuestionTimeLeft] = useState(20);
    const [isQuestionReady, setIsQuestionReady] = useState(false);
    const [confirmEnd, setConfirmEnd] = useState(false);
    const [toast, setToast] = useState(null);
    const [isRecording, setIsRecording] = useState(false);
    const [isTranscribing, setIsTranscribing] = useState(false);
    const [analyser, setAnalyser] = useState(null);
    const mediaRecorderRef = React.useRef(null);
    const audioChunksRef = React.useRef([]);
    const animationFrameRef = React.useRef(null);
    const [audioLevel, setAudioLevel] = useState(0);
    const [questionCount, setQuestionCount] = useState(1);
    const [currentStage, setCurrentStage] = useState(1);
    const [inputMode, setInputMode] = useState('text'); // 'text' or 'voice'
    const [textAnswer, setTextAnswer] = useState('');
    const [isDecoding, setIsDecoding] = useState(false);
    const [decodingTranscript, setDecodingTranscript] = useState('');
    const [currentFeedback, setCurrentFeedback] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const textareaRef = React.useRef(null);
    const maxAudioLevelRef = React.useRef(0);

    const showToast = (msg, score) => {
        setToast({ msg, score });
        setTimeout(() => setToast(null), 4000);
    };



    // Overall Session Timer
    useEffect(() => {
        if (timeLeft <= 0) { onEnd(history); return; }
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [timeLeft]);

    // Per-Question Timer (Starts after WordFade)
    // REMOVED TIMER LOGIC - Relaxed Mode Active
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const source = audioContext.createMediaStreamSource(stream);
            const analyserNode = audioContext.createAnalyser();
            analyserNode.fftSize = 256;
            source.connect(analyserNode);
            setAnalyser(analyserNode);

            const recorder = new MediaRecorder(stream);
            mediaRecorderRef.current = recorder;
            audioChunksRef.current = [];
            maxAudioLevelRef.current = 0;

            const checkVolume = () => {
                if (!analyserNode) return;
                const dataArray = new Uint8Array(analyserNode.frequencyBinCount);
                analyserNode.getByteFrequencyData(dataArray);
                const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
                if (average > maxAudioLevelRef.current) maxAudioLevelRef.current = average;
                if (recorder.state === 'recording') {
                    requestAnimationFrame(checkVolume);
                }
            };
            requestAnimationFrame(checkVolume);

            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) audioChunksRef.current.push(e.data);
            };

            recorder.onstop = async () => {
                if (maxAudioLevelRef.current < 5) { // Threshold for "silence"
                    showToast("No Voice Detected", null);
                    setIsTranscribing(false);
                    setIsLoading(false);
                    return;
                }
                const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
                handleVoiceSubmit(audioBlob);
                stream.getTracks().forEach(track => track.stop());
            };

            recorder.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Microphone access denied:", err);
            showToast("Microphone Access Required", null);
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const handleTextSubmit = async () => {
        if (isLoading || !textAnswer.trim()) return;
        setIsLoading(true);

        try {
            const response = await fetch('http://127.0.0.1:8000/api/submit-answer/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    session: sessionData.sessionId,
                    question_text: currentQuestion,
                    user_response: textAnswer,
                }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Submission failed');

            const score = data.score_received ?? 0;
            const feedback = data.feedback ?? '';
            const nextQ = data.next_question;

            setHistory(prev => [...prev, { 
                question: currentQuestion, 
                answer: textAnswer, 
                feedback, 
                score, 
                isCorrect: score >= 5
            }]);

            if (data.status === 'completed') {
                showToast("Neural Sync Complete", null);
                setTimeout(() => onEnd(history), 2000);
                return;
            }

            setCurrentQuestion(nextQ);
            setQuestionCount(data.question_number || (questionCount + 1));
            setCurrentStage(data.current_stage || currentStage);
            setTextAnswer('');
            showToast(`Evaluated: ${score}/10`, null);
        } catch (error) {
            console.error('❌ Text Submit Error:', error);
            showToast('Connection error.', null);
        } finally {
            setIsLoading(false);
        }
    };

    const handleVoiceSubmit = async (blob) => {
        setIsTranscribing(true);
        setIsLoading(true);

        const formData = new FormData();
        formData.append('audio', blob, 'recording.webm');
        formData.append('question', currentQuestion);
        formData.append('session', sessionData.sessionId);

        try {
            const response = await fetch('http://127.0.0.1:8000/api/voice-interview/', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Failed to analyze voice');

            const score = data.evaluation?.total_score ?? 0;
            const feedback = data.evaluation?.explanation ?? '';
            const userText = data.transcription || '';
            const nextQ = data.next_question;

            // Logic for reveal sequence
            const isNoInput = userText.length < 5 || userText.toLowerCase().includes('gracias') || userText.toLowerCase().includes('thank you');
            
            if (isNoInput) {
                setDecodingTranscript('SYSTEM: NO TECHNICAL INPUT DETECTED');
                setIsDecoding(true);
                setTimeout(() => {
                    setIsDecoding(false);
                    setDecodingTranscript('');
                    setIsTranscribing(false);
                    setIsLoading(false);
                }, 3000);
                return;
            }

            setDecodingTranscript(userText);
            setCurrentFeedback({ score, explanation: feedback });
            setIsDecoding(true);

            // This starts the chain: Typewriter finishes -> wait 2s -> show Bento -> wait 3s -> next Q
            const onTypeFinish = () => {
                setTimeout(() => {
                    setShowFeedback(true);
                    
                    // Final transition to next question after viewing feedback
                    setTimeout(() => {
                        setHistory(prev => [...prev, { 
                            question: currentQuestion, 
                            answer: userText, 
                            feedback, 
                            score, 
                            isCorrect: score >= 5
                        }]);

                        if (data.status === 'completed') {
                            showToast("Neural Sync Complete", null);
                            setTimeout(() => onEnd(history), 2000);
                            return;
                        }

                        // Reset reveal states and move to next Q
                        setShowFeedback(false);
                        setIsDecoding(false);
                        setDecodingTranscript('');
                        setCurrentQuestion(nextQ);
                        setQuestionCount(data.question_number || (questionCount + 1));
                        setCurrentStage(data.current_stage || currentStage);
                        setIsTranscribing(false);
                        setIsLoading(false);
                    }, 4000); // Give user 4s to read the bento feedback
                }, 2000); // 2s pause after typing transcript
            };

            // We pass this logic down via the UI trigger or just a timer based on length
            // For now, we'll use a fixed timer or handle it in the Typewriter complete
            window.neuralTypeFinish = onTypeFinish;

        } catch (error) {
            console.error('❌ Voice API Error:', error);
            showToast('Transcription error.', null);
            setIsTranscribing(false);
            setIsLoading(false);
        }
    };


    const handleKey = (e) => { 
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            handleTextSubmit(); 
        }
    };

    const handleEndClick = () => {
        if (confirmEnd) { onEnd(history); }
        else { setConfirmEnd(true); setTimeout(() => setConfirmEnd(false), 3000); }
    };

    const getFontSize = (text) => {
        const length = text?.length || 0;
        if (length > 400) return 'text-sm md:text-base';
        if (length > 300) return 'text-base md:text-lg';
        if (length > 200) return 'text-lg md:text-xl';
        if (length > 100) return 'text-xl md:text-2xl';
        return 'text-2xl md:text-4xl';
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="h-screen w-full bg-[#0D0D0D] text-white flex flex-col relative overflow-hidden"
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            
            {/* Neural Transmission Particles */}
            <NeuralParticles isTransmitting={isTranscribing} />

            {/* Toast Notification */}
            <AnimatePresence>
                {toast && (
                    <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
                        className="fixed top-6 right-6 z-[200] bg-[#171717] border border-white/[0.06] rounded-2xl px-6 py-4 shadow-2xl backdrop-blur-xl flex items-center gap-4">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0]">Neural Update</span>
                            <span className="text-sm font-bold text-white/90">{toast.msg}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Header ── matches landing nav exactly ── */}
            <header className="h-20 px-8 flex items-center justify-between relative z-50 border-b border-white/[0.03] bg-[#0D0D0D]/50 backdrop-blur-xl shrink-0">
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#A0A0A0]">Session Active</span>
                    </div>
                    <div className="h-4 w-px bg-white/5" />
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">STAGE {currentStage}</span>
                        <span className="text-xs font-bold text-white/80">{questionCount} / 15</span>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3 px-4 py-1.5 bg-white/5 rounded-full border border-white/10">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0]">Live</span>
                    </div>
                    <button 
                        onClick={handleEndClick}
                        className={`text-[10px] font-bold uppercase tracking-widest transition-all px-4 py-1.5 rounded-full border ${
                            confirmEnd 
                                ? 'text-red-400 border-red-500/30 bg-red-500/10' 
                                : 'text-white/20 border-transparent hover:text-red-400'
                        }`}
                    >
                        {confirmEnd ? 'Confirm?' : 'Terminate'}
                    </button>
                </div>
            </header>

            {/* ── Main: The "Content Zone" (Robot + Question/Transcript/Feedback) ── */}
            <main className="flex-1 flex flex-col items-center justify-start relative z-10 px-8 pt-8 overflow-hidden">
                <div className="w-full max-w-4xl flex flex-col items-center h-full">
                    
                    {/* Zone 2: Robot Avatar (Upper 40%) */}
                    <div className="h-[35%] flex items-center justify-center shrink-0">
                        <RobotAvatar 
                            isListening={isRecording || isTranscribing} 
                            isDecoding={isDecoding && !showFeedback}
                        />
                    </div>

                    {/* Zone 2b: The Narrative Area (Question/Transcript) - With 200px Dead Zone */}
                    <div className="w-full text-center flex flex-col items-center flex-1 min-h-0 pt-8 pb-[200px]">
                        <AnimatePresence mode="wait">
                            {isDecoding ? (
                                <motion.div 
                                    key="decoding"
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    className="w-full flex flex-col items-center h-full"
                                >
                                    {showFeedback ? (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <FeedbackBento feedback={currentFeedback} />
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-6 w-full h-full">
                                            <motion.div 
                                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                                transition={{ duration: 1.5, repeat: Infinity }}
                                                className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full shrink-0"
                                            >
                                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_#ef4444]" />
                                                <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.3em]">Neural Feed Decoded</span>
                                            </motion.div>
                                            <div className="w-full px-4 overflow-hidden">
                                                <div className={`font-bold tracking-tight leading-tight text-center m-0 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] ${getFontSize(decodingTranscript)} ${decodingTranscript.includes('SYSTEM:') ? 'text-orange-500' : 'text-white'}`}>
                                                    <TypewriterText 
                                                        text={decodingTranscript} 
                                                        onComplete={() => window.neuralTypeFinish?.()}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            ) : isLoading ? (
                                <div className="flex flex-col items-center justify-center gap-4 pt-12">
                                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-6 h-6 border-2 border-white/5 border-t-white/40 rounded-full" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/20">Synthesizing Logic...</span>
                                </div>
                            ) : (
                                <motion.div 
                                    key={currentQuestion}
                                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                    className="flex flex-col items-center gap-6 w-full"
                                >
                                    <span className="text-[9px] font-bold uppercase tracking-[0.5em] text-white/20 shrink-0 m-0">Neural Prompt</span>
                                    <div className="w-full px-4">
                                        <h2 className={`font-bold leading-tight tracking-tight text-white m-0 ${getFontSize(currentQuestion)}`}>
                                            <WordFade text={currentQuestion} onComplete={() => setIsQuestionReady(true)} />
                                        </h2>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </main>

            {/* ── Zone 3: Input Dock (Bottom 30%) ── */}
            <footer className="h-[30%] shrink-0 z-50 px-8 pb-8 flex items-center justify-center">
                <div className="w-full max-w-3xl relative h-full flex items-center justify-center">
                    
                    {/* TEXT MODE */}
                    <motion.div 
                        initial={false}
                        animate={{ opacity: inputMode === 'text' ? 1 : 0, scale: inputMode === 'text' ? 1 : 0.96 }}
                        transition={{ duration: 0.3 }}
                        className={`absolute inset-0 flex flex-col justify-end gap-3 ${inputMode !== 'text' ? 'pointer-events-none' : ''}`}
                    >
                        <div className={`relative rounded-[2rem] border backdrop-blur-xl transition-all duration-500 bg-white/[0.02] ${
                            textAnswer.length > 0 ? 'border-white/10' : 'border-white/[0.05]'
                        }`}>
                            <textarea 
                                ref={textareaRef} 
                                value={textAnswer} 
                                onChange={(e) => setTextAnswer(e.target.value)}
                                onKeyDown={handleKey}
                                placeholder="Formulate your response..."
                                rows={1}
                                disabled={isLoading || !isQuestionReady || inputMode !== 'text'}
                                className="w-full bg-transparent border-none outline-none text-[17px] text-white/90 placeholder:text-white/10 px-6 py-5 pr-36 resize-none min-h-[64px] max-h-[120px]" 
                            />
                            
                            <div className="absolute bottom-3.5 right-3.5 flex items-center gap-3">
                                {/* Voice Toggle */}
                                <button 
                                    onClick={() => setInputMode('voice')}
                                    disabled={isLoading || !isQuestionReady}
                                    className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/[0.03] text-white/20 hover:bg-white/10 hover:text-white transition-all border border-white/5"
                                    title="Switch to Voice"
                                >
                                    <Mic className="w-[18px] h-[18px]" />
                                </button>

                                {/* Submit */}
                                <button 
                                    onClick={handleTextSubmit}
                                    disabled={textAnswer.length < 5 || isLoading || !isQuestionReady}
                                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                                        textAnswer.length >= 5 && !isLoading && isQuestionReady
                                            ? 'bg-white text-black hover:scale-105'
                                            : 'bg-white/5 text-white/10 cursor-not-allowed border border-white/5'
                                    }`}
                                >
                                    <ArrowRight className="w-[18px] h-[18px]" />
                                </button>
                            </div>
                        </div>
                        <div className="text-center">
                            <span className="text-[9px] font-bold text-white/5 uppercase tracking-[0.5em]">Ctrl + Enter to submit</span>
                        </div>
                    </motion.div>

                    {/* VOICE MODE */}
                    <motion.div 
                        initial={false}
                        animate={{ opacity: inputMode === 'voice' ? 1 : 0, scale: inputMode === 'voice' ? 1 : 0.96 }}
                        transition={{ duration: 0.3 }}
                        className={`absolute inset-0 flex flex-col items-center justify-between ${inputMode !== 'voice' ? 'pointer-events-none' : ''}`}
                    >
                        {/* Waveform Glass Dock */}
                        <div className="w-full h-20 flex items-center justify-center bg-white/[0.02] border border-white/[0.05] rounded-[2rem] backdrop-blur-xl overflow-hidden">
                            {isRecording ? (
                                <div className="w-full h-full px-8">
                                    <VoiceVisualizer isRecording={isRecording} analyser={analyser} />
                                </div>
                            ) : isTranscribing ? (
                                <div className="flex items-center gap-3">
                                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-white/10 border-t-white/40 rounded-full" />
                                    <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/40">Syncing...</span>
                                </div>
                            ) : (
                                <button 
                                    onClick={() => setInputMode('text')} 
                                    className="px-5 py-2 bg-white/5 rounded-full text-[9px] font-bold text-white/30 uppercase tracking-[0.2em] hover:bg-white/10 hover:text-white transition-all border border-white/5"
                                >
                                    Switch to Keyboard
                                </button>
                            )}
                        </div>

                        {/* Record Button + Cancel */}
                        <div className="flex items-center gap-10 pb-1 h-20">
                            <button
                                onClick={() => setInputMode('text')}
                                className="text-[9px] font-bold text-white/20 uppercase tracking-[0.3em] hover:text-white/60 transition-all w-24 text-center"
                            >
                                Cancel
                            </button>
                            
                            <div className="relative">
                                <AnimatePresence>
                                    {isRecording && (
                                        <motion.div 
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1.6, opacity: 0.15 }}
                                            exit={{ scale: 0.8, opacity: 0 }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute inset-0 bg-white rounded-full blur-[40px]"
                                        />
                                    )}
                                </AnimatePresence>
                                <button
                                    onClick={isRecording ? stopRecording : startRecording}
                                    disabled={isLoading || !isQuestionReady}
                                    className={`w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all duration-500 relative z-10 border ${
                                        isRecording 
                                            ? 'bg-red-500/10 border-red-500/30' 
                                            : isTranscribing
                                                ? 'bg-white/5 border-white/10 cursor-wait'
                                                : 'bg-white text-[#0D0D0D] border-transparent hover:scale-105 active:scale-95'
                                    }`}
                                >
                                    {isTranscribing ? (
                                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-7 h-7 border-2 border-white/10 border-t-white/60 rounded-full" />
                                    ) : isRecording ? (
                                        <Square className="w-7 h-7 text-red-500 fill-red-500" />
                                    ) : (
                                        <Mic className="w-7 h-7" />
                                    )}
                                </button>
                            </div>

                            <div className="w-16" />
                        </div>
                    </motion.div>

                </div>
            </footer>
        </motion.div>
    );
};

const FeedbackAvatar = ({ percentage }) => {
    const state = percentage >= 80 ? 'happy' : percentage >= 40 ? 'neutral' : 'sad';
    const faces = {
        happy: { emoji: "🎉", label: "Super Happy!", color: "text-emerald-400", bg: "bg-emerald-500/20", shadow: "shadow-emerald-500/40" },
        neutral: { emoji: "🤝", label: "Good Effort!", color: "text-yellow-400", bg: "bg-yellow-500/20", shadow: "shadow-yellow-500/40" },
        sad: { emoji: "🤕", label: "Needs Practice", color: "text-red-400", bg: "bg-red-500/20", shadow: "shadow-red-500/40" }
    };
    const current = faces[state];

    return (
        <motion.div 
            animate={state === 'happy' ? { y: [0, -12, 0], scale: [1, 1.05, 1] } : state === 'neutral' ? { y: [0, -5, 0] } : { x: [0, -2, 2, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className={`w-32 h-32 rounded-[3rem] ${current.bg} flex flex-col items-center justify-center gap-2 border border-white/10 ${current.shadow} shadow-2xl backdrop-blur-xl relative group`}
        >
            <div className="absolute inset-0 bg-white/5 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="text-6xl filter drop-shadow-2xl">{current.emoji}</span>
            <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${current.color} relative z-10 mt-1`}>{current.label}</span>
        </motion.div>
    );
};

const EvaluationSummary = ({ history, onRestart, sessionData }) => {
    const totalQuestions = history.length;
    const totalScore = history.reduce((acc, curr) => acc + (Number(curr.score) || 0), 0);
    const averageScore = totalQuestions > 0 ? (totalScore / totalQuestions).toFixed(1) : 0;
    const percentage = totalQuestions > 0 ? Math.round((totalScore / (totalQuestions * 10)) * 100) : 0;
    const pendingTopics = history.filter(h => (Number(h.score) || 0) <= 1 || h.timedOut);
    const masteredTopics = history.filter(h => (Number(h.score) || 0) >= 8);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } }
    };

    return (
        <div className="min-h-screen w-full bg-[#000000] text-white font-sans overflow-y-auto custom-scrollbar selection:bg-white/10 pb-20">
            {/* Header */}
            <header className="sticky top-0 z-50 border-b border-white/[0.04] bg-[#050505]/80 backdrop-blur-xl">
                <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                            <BarChart3 className="w-4 h-4 text-white/60" />
                        </div>
                        <h1 className="text-sm font-black uppercase tracking-[0.3em]">Neural Report</h1>
                    </div>
                    <button onClick={onRestart}
                        className="px-6 py-2 bg-white text-black text-[11px] font-black uppercase tracking-widest rounded-full hover:scale-105 transition-all shadow-lg shadow-white/10">
                        New Session
                    </button>
                </div>
            </header>

            <motion.div 
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-6xl mx-auto px-8 py-12 grid grid-cols-12 gap-6"
            >
                {/* CARD A: Overall Grade & Robot */}
                <motion.div variants={item} className="col-span-12 lg:col-span-4 bg-[#111] rounded-[3rem] p-10 border border-white/5 flex flex-col items-center justify-center text-center gap-8 relative overflow-hidden group h-full min-h-[380px]">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <FeedbackAvatar percentage={percentage} />
                    <div className="space-y-2">
                        <div className="text-6xl font-black tracking-tighter">{percentage}<span className="text-2xl text-white/20">%</span></div>
                        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Overall Precision</p>
                    </div>
                </motion.div>

                {/* CARD B: Quick Stats */}
                <motion.div variants={item} className="col-span-12 md:col-span-6 lg:col-span-4 bg-[#111] rounded-[3rem] p-10 border border-white/5 flex flex-col justify-between group h-full min-h-[380px]">
                    <div className="flex justify-between items-start">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Metrics</span>
                        <Cpu className="w-5 h-5 text-white/10" />
                    </div>
                    <div className="space-y-8 mt-12">
                        <div className="flex items-end justify-between border-b border-white/5 pb-4">
                            <span className="text-xs font-bold text-white/40">Efficiency</span>
                            <span className="text-2xl font-black">{totalQuestions} <span className="text-xs text-white/20">Q</span></span>
                        </div>
                        <div className="flex items-end justify-between border-b border-white/5 pb-4">
                            <span className="text-xs font-bold text-white/40">Average</span>
                            <span className="text-2xl font-black">{averageScore} <span className="text-xs text-white/20">/10</span></span>
                        </div>
                    </div>
                </motion.div>

                {/* CARD D: Strengths (Language Mastery) */}
                <motion.div variants={item} className="col-span-12 md:col-span-6 lg:col-span-4 bg-emerald-500/5 rounded-[3rem] p-10 border border-emerald-500/10 flex flex-col group h-full min-h-[380px]">
                    <div className="flex justify-between items-start">
                        <div className="space-y-1">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500/40">Core Expertise</span>
                            <h2 className="text-2xl font-bold tracking-tight">Language Mastery</h2>
                        </div>
                        <CheckCircle2 className="w-6 h-6 text-emerald-500/20" />
                    </div>
                    <div className="mt-8 space-y-3 overflow-y-auto custom-scrollbar pr-2">
                        {masteredTopics.length > 0 ? masteredTopics.map((t, i) => (
                            <div key={i} className="flex items-center gap-4 text-xs text-emerald-400/80 font-bold bg-emerald-500/10 px-5 py-3 rounded-2xl border border-emerald-500/10">
                                <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                <span className="line-clamp-1">{t.question}</span>
                            </div>
                        )) : <p className="text-xs text-white/20 italic">Awaiting mastery verification...</p>}
                    </div>
                </motion.div>

                {/* CARD C: Language Gaps to Fix */}
                {pendingTopics.length > 0 && (
                    <motion.div variants={item} className="col-span-12 bg-red-500/5 rounded-[3rem] p-12 border border-red-500/10 flex flex-col gap-10">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
                                <XCircle className="w-6 h-6 text-red-500/60" />
                            </div>
                            <div className="space-y-1">
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500/40">Knowledge Review</span>
                                <h2 className="text-2xl font-bold tracking-tight">Language Gaps to Fix</h2>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pendingTopics.map((t, i) => (
                                <div key={i} className="bg-red-500/5 border border-red-500/10 p-8 rounded-[2.5rem] space-y-6 hover:bg-red-500/10 transition-colors">
                                    <p className="text-base font-bold text-red-100/90 leading-snug">{t.question}</p>
                                    <div className="h-[1px] bg-red-500/10 w-full" />
                                    <div className="space-y-3">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-red-500/40">AI Feed</span>
                                        <p className="text-[13px] text-red-100/40 leading-relaxed font-medium">{t.feedback}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* CARD E: Detailed Review */}
                <motion.div variants={item} className="col-span-12 space-y-6">
                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 pl-4">Neural Log Review</h2>
                    <div className="space-y-4">
                        {history.map((item, idx) => (
                            <ExpandableCard key={idx} item={item} idx={idx} />
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

const ExpandableCard = ({ item, idx }) => {
    const [isOpen, setIsOpen] = useState(false);
    const score = Number(item.score) || 0;
    const isHigh = score >= 8;
    const isLow = score <= 4;

    return (
        <motion.div 
            layout
            onClick={() => setIsOpen(!isOpen)}
            className="bg-[#111] border border-white/[0.05] rounded-[2rem] overflow-hidden cursor-pointer hover:border-white/10 transition-colors group"
        >
            <div className="p-8 flex items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <span className="text-xs font-black text-white/10 tabular-nums">{(idx + 1).toString().padStart(2, '0')}</span>
                    <h3 className="text-sm font-bold text-white/80 group-hover:text-white transition-colors leading-snug max-w-xl">{item.question}</h3>
                </div>
                <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shrink-0 border ${
                    isHigh ? 'text-emerald-400 bg-emerald-400/5 border-emerald-400/20' : 
                    isLow ? 'text-red-400 bg-red-400/5 border-red-400/20' : 
                    'text-blue-400 bg-blue-400/5 border-blue-400/20'
                }`}>
                    {score}/10
                </div>
            </div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-8 pb-8 space-y-6"
                    >
                        <div className="h-[1px] bg-white/5 w-full" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/20 block">Neural Input</span>
                                <p className="text-sm text-white/40 leading-relaxed italic">"{item.answer || 'No input recorded'}"</p>
                            </div>
                            <div className="space-y-3">
                                <span className="text-[9px] font-black uppercase tracking-widest text-white/20 block">AI Logic Feed</span>
                                {score <= 1 ? (
                                    <p className="text-sm text-white/70 leading-relaxed">{item.feedback}</p>
                                ) : (
                                    <p className="text-xs text-white/20 italic">No correction needed for high-scoring responses.</p>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};


// --- MAIN APP COMPONENT ---
const App = () => {
    const [view, setView] = useState('home');
    const [sessionData, setSessionData] = useState(null);
    const [history, setHistory] = useState([]);
    const [toast, setToast] = useState(null);

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(null), 4000);
    };

    const handleStartSession = (data) => {
        setSessionData(data);
        setHistory([]);
        setView('interview');
    };

    const handleEndSession = (sessionHistory) => {
        setHistory(sessionHistory);
        setView('evaluation');
    };

    return (
        <AnimatePresence mode="wait">
            {view === 'home' && (
                <motion.div
                    key="home"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <HomeView onStart={() => setView('hub')} />
                </motion.div>
            )}
            {view === 'hub' && (
                <motion.div
                    key="hub"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <DomainSelection
                        onBack={() => setView('home')}
                        onStartSession={handleStartSession}
                        showToast={showToast}
                    />
                </motion.div>
            )}
            {view === 'interview' && sessionData && (
                <motion.div
                    key="interview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <InterviewRoom
                        sessionData={sessionData}
                        onEnd={handleEndSession}
                    />
                </motion.div>
            )}
            {view === 'evaluation' && (
                <motion.div
                    key="evaluation"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <EvaluationSummary
                        history={history}
                        sessionData={sessionData}
                        onRestart={() => setView('hub')}
                    />
                </motion.div>
            )}
            {/* Global Toast */}
            <AnimatePresence>
                {toast && (
                    <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
                        className="fixed top-6 right-6 z-[300] bg-[#1a1a1a]/80 border border-white/10 rounded-2xl px-6 py-4 shadow-2xl backdrop-blur-xl flex items-center gap-4">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                        <span className="text-sm font-bold text-white/90">{toast}</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </AnimatePresence>
    );
};

export default App;
