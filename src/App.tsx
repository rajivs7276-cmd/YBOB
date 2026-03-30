import React, { useState, useEffect, useRef } from 'react';
import { 
  Gamepad2, 
  Layout, 
  Users, 
  DollarSign, 
  TrendingUp, 
  BarChart3, 
  ShieldCheck, 
  Rocket,
  ChevronRight,
  CheckCircle2,
  Zap,
  Target,
  Trophy,
  Share2,
  Smartphone,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface PlanSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  content: string[];
  examples: string[];
  timeline: string;
}

// --- Data ---
const STRATEGY_PLAN: PlanSection[] = [
  {
    id: 'concept',
    title: 'Game Concept & Core Loop',
    icon: <Gamepad2 className="w-5 h-5" />,
    content: [
      'Genre: Hyper-casual Evolution Runner.',
      'Core Loop: Run → Collect Energy → Upgrade Core → Repeat.',
      'Unique Mechanic: Real-time visual/audio evolution based on AI Level.'
    ],
    examples: ['Level 1: Minimalist wireframe', 'Level 10: Neon Cyberpunk', 'Level 50: Abstract Geometry'],
    timeline: 'Weeks 1-2'
  },
  {
    id: 'ux',
    title: 'User Experience & Design',
    icon: <Layout className="w-5 h-5" />,
    content: [
      'One-hand play: Swipe to move, tap to boost.',
      'Onboarding: 30-second interactive tutorial during first run.',
      'Dopamine Triggers: Screen shake, haptic feedback, and particle bursts on rewards.'
    ],
    examples: ['Satisfying "Pop" sounds', 'Slow-motion finish lines'],
    timeline: 'Weeks 3-4'
  },
  {
    id: 'engagement',
    title: 'Engagement & Retention',
    icon: <Users className="w-5 h-5" />,
    content: [
      'Daily Missions: "Collect 500 Energy", "Reach Level 5".',
      'Social: Global leaderboards and "Ghost" runs of friends.',
      'Push Strategy: Personalized "Your record was broken!" nudges.'
    ],
    examples: ['7-Day Login Streaks', 'Clan-based global events'],
    timeline: 'Weeks 5-6'
  },
  {
    id: 'monetization',
    title: 'Monetization Strategy',
    icon: <DollarSign className="w-5 h-5" />,
    content: [
      'Hybrid Model: Rewarded ads for revives + IAP for skins.',
      'Subscription: "Neon Pass" for ad-free play and 2x energy.',
      'Seamless Integration: Ads only appear when the user opts-in for a bonus.'
    ],
    examples: ['Watch ad to double rewards', 'Premium "Glitch" skin pack'],
    timeline: 'Weeks 7-8'
  },
  {
    id: 'growth',
    title: 'Growth & Virality',
    icon: <TrendingUp className="w-5 h-5" />,
    content: [
      'Referral: Invite a friend for a "Legendary Core".',
      'Shareable: Auto-generated "Death Screen" with stats for Instagram.',
      'Seasonal: Limited-time holiday themes.'
    ],
    examples: ['TikTok "High Score" challenge', 'Referral link bonuses'],
    timeline: 'Ongoing'
  },
  {
    id: 'analytics',
    title: 'Analytics & Optimization',
    icon: <BarChart3 className="w-5 h-5" />,
    content: [
      'KPI Tracking: DAU, MAU, D1/D7 Retention.',
      'A/B Testing: Button colors, ad frequency, and difficulty curves.',
      'AI Personalization: Dynamic difficulty adjustment (DDA).'
    ],
    examples: ['Amplitude for event tracking', 'Firebase Remote Config'],
    timeline: 'Post-Launch'
  },
  {
    id: 'technical',
    title: 'Technical & Compliance',
    icon: <ShieldCheck className="w-5 h-5" />,
    content: [
      'Cross-platform: Built with Unity or React Native Canvas.',
      'Lightweight: Optimized assets for low-end devices (<100MB).',
      'Privacy: GDPR/CCPA compliant data handling.'
    ],
    examples: ['Cloud Save integration', 'Automated crash reporting'],
    timeline: 'Weeks 1-12'
  },
  {
    id: 'launch',
    title: 'Launch & Marketing',
    icon: <Rocket className="w-5 h-5" />,
    content: [
      'Beta: Closed testing with 500 power users.',
      'Influencers: Partner with hyper-casual gaming creators.',
      'ASO: Keyword-rich descriptions and high-CTR icons.'
    ],
    examples: ['TikTok Spark Ads', 'App Store Featured strategy'],
    timeline: 'Weeks 10-14'
  }
];

// --- Components ---

const NeonPreview = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw grid
      ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i + (offset % 40));
        ctx.lineTo(canvas.width, i + (offset % 40));
        ctx.stroke();
      }

      // Draw "Player"
      const playerY = canvas.height * 0.7;
      const playerX = canvas.width / 2 + Math.sin(offset * 0.05) * 50;
      
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#00ffff';
      ctx.fillStyle = '#00ffff';
      ctx.beginPath();
      ctx.arc(playerX, playerY, 10, 0, Math.PI * 2);
      ctx.fill();
      
      offset += 2;
      animationFrameId = window.requestAnimationFrame(render);
    };

    render();
    return () => window.cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="relative w-full h-48 bg-black rounded-xl overflow-hidden border border-cyan-500/30">
      <canvas ref={canvasRef} width={600} height={200} className="w-full h-full" />
      <div className="absolute top-4 left-4">
        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest bg-black/50 px-2 py-1 rounded">
          Technical Preview: Core Engine
        </span>
      </div>
      <div className="absolute bottom-4 right-4 flex gap-2">
        <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
        <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse delay-75" />
        <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse delay-150" />
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState(STRATEGY_PLAN[0].id);

  const activeSection = STRATEGY_PLAN.find(s => s.id === activeTab)!;

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              <Zap className="text-black w-6 h-6 fill-current" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">NEON EVOLUTION</h1>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-mono">Master Strategy Blueprint</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-white/40 uppercase tracking-widest">Project Status</span>
              <span className="text-xs font-medium text-cyan-400">Pre-Production / Planning</span>
            </div>
            <button className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold hover:bg-cyan-400 transition-colors">
              EXPORT PDF
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Navigation Sidebar */}
        <div className="lg:col-span-4 space-y-2">
          <h2 className="text-[11px] font-mono text-white/30 uppercase tracking-[0.3em] mb-6 px-4">Strategy Pillars</h2>
          {STRATEGY_PLAN.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveTab(section.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group ${
                activeTab === section.id 
                ? 'bg-white/5 border border-white/10 text-white' 
                : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${
                activeTab === section.id ? 'bg-cyan-500 text-black' : 'bg-white/5 text-white/40 group-hover:text-white'
              }`}>
                {section.icon}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold">{section.title}</p>
                <p className="text-[10px] opacity-60 font-mono uppercase tracking-wider">{section.timeline}</p>
              </div>
              {activeTab === section.id && (
                <motion.div layoutId="active-indicator" className="ml-auto">
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                </motion.div>
              )}
            </button>
          ))}

          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/5">
            <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-cyan-400" />
              North Star Metric
            </h3>
            <p className="text-xs text-white/60 leading-relaxed">
              D1 Retention {'>'} 45% through adaptive difficulty and sensory evolution.
            </p>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Hero Section */}
              <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  {React.cloneElement(activeSection.icon as React.ReactElement, { className: 'w-32 h-32' })}
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-400 text-[10px] font-mono uppercase tracking-widest">
                      Phase {STRATEGY_PLAN.findIndex(s => s.id === activeTab) + 1}
                    </span>
                    <span className="text-white/20">•</span>
                    <span className="text-[10px] text-white/40 font-mono uppercase tracking-widest">
                      {activeSection.timeline}
                    </span>
                  </div>
                  <h2 className="text-4xl font-bold mb-6 tracking-tight">{activeSection.title}</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Actionable Recommendations</h3>
                      <ul className="space-y-3">
                        {activeSection.content.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                            <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Concrete Examples</h3>
                      <div className="flex flex-wrap gap-2">
                        {activeSection.examples.map((ex, i) => (
                          <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/60">
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Context */}
              {activeTab === 'concept' && (
                <div className="space-y-4">
                  <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest px-2">Visual Style Prototype</h3>
                  <NeonPreview />
                </div>
              )}

              {/* KPI Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Target DAU</p>
                  <p className="text-2xl font-bold font-mono">100K+</p>
                  <div className="mt-2 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-cyan-500" />
                  </div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Est. ARPU</p>
                  <p className="text-2xl font-bold font-mono">$0.45</p>
                  <div className="mt-2 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-purple-500" />
                  </div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Viral K-Factor</p>
                  <p className="text-2xl font-bold font-mono">1.2</p>
                  <div className="mt-2 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-emerald-500" />
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="flex items-center justify-between p-8 rounded-3xl bg-cyan-500 text-black">
                <div>
                  <h3 className="text-xl font-bold">Ready to Begin Development?</h3>
                  <p className="text-sm opacity-80">Phase 1 (Concept & Core Loop) is fully defined.</p>
                </div>
                <button className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  INIT REPO <Rocket className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-40">
            <Smartphone className="w-4 h-4" />
            <span className="text-[10px] font-mono uppercase tracking-widest">Optimized for iOS & Android</span>
          </div>
          <div className="flex gap-8 opacity-40 text-[10px] font-mono uppercase tracking-widest">
            <a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Asset Library</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Compliance</a>
          </div>
          <div className="flex items-center gap-2 opacity-40">
            <Globe className="w-4 h-4" />
            <span className="text-[10px] font-mono uppercase tracking-widest">Global Scale Ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
