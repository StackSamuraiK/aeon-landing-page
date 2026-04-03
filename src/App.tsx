import { motion } from "motion/react";
import { Monitor, Smartphone, ArrowRight, Code2, Sparkles, Cpu } from "lucide-react";

export default function App() {
  const handleRedirect = (url: string) => {
    window.location.href = url;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-olive-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-olive-800/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      </div>

      {/* Navigation */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group cursor-default"
        >
          <div className="w-10 h-10 bg-olive-500 rounded-lg flex items-center justify-center glow-olive transition-transform group-hover:scale-110">
            <Cpu className="text-zinc-950 w-6 h-6" />
          </div>
          <span className="font-display text-2xl font-bold tracking-tighter text-white">AEON</span>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400"
        >
          <a href="#" className="hover:text-olive-400 transition-colors">Technology</a>
          <a href="#" className="hover:text-olive-400 transition-colors">Ecosystem</a>
          <a href="#" className="hover:text-olive-400 transition-colors">Documentation</a>
          <button className="px-4 py-2 bg-zinc-100 text-zinc-950 rounded-full hover:bg-olive-400 transition-all font-semibold">
            Sign In
          </button>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="max-w-4xl w-full text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-olive-950/50 border border-olive-500/20 text-olive-400 text-xs font-mono uppercase tracking-widest"
          >
            <Sparkles className="w-3 h-3" />
            <span>The Vibe Coding Era is Here</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-8xl font-display font-extrabold tracking-tight text-white leading-[0.9]"
          >
            Build at the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-olive-400 to-olive-600">Speed of Thought.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            AEON is the world's first AI-native platform designed for vibe coding. 
            Transform your vision into production-ready software instantly.
          </motion.p>

          {/* Options Grid */}
          <div className="grid md:grid-cols-2 gap-6 mt-16">
            {/* Option 1: Website */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02, translateY: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleRedirect('https://blitz.horizonlab.in')}
              className="glass group p-8 rounded-3xl text-left relative overflow-hidden transition-all hover:border-olive-500/30 hover:bg-zinc-900/60"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Monitor className="w-32 h-32" />
              </div>
              
              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center group-hover:bg-olive-500 group-hover:text-zinc-950 transition-colors">
                  <Monitor className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-olive-400 transition-colors">Build Website</h3>
                  <p className="text-zinc-500 mt-2">Deploy high-performance web experiences with AI-driven design systems.</p>
                </div>
                <div className="flex items-center gap-2 text-olive-400 font-semibold pt-4">
                  <span>Launch Blitz</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.button>

            {/* Option 2: Mobile App */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02, translateY: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleRedirect('http://localhost:3000')}
              className="glass group p-8 rounded-3xl text-left relative overflow-hidden transition-all hover:border-olive-500/30 hover:bg-zinc-900/60"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Smartphone className="w-32 h-32" />
              </div>

              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center group-hover:bg-olive-500 group-hover:text-zinc-950 transition-colors">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-olive-400 transition-colors">Build Mobile App</h3>
                  <p className="text-zinc-500 mt-2">Create native iOS and Android applications using natural language.</p>
                </div>
                <div className="flex items-center gap-2 text-olive-400 font-semibold pt-4">
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <Code2 className="w-4 h-4" />
            <span>Powered by Horizon Lab Engine</span>
          </div>
          <div className="flex gap-8 text-zinc-500 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </div>
          <p className="text-zinc-600 text-xs font-mono">© 2026 AEON SYSTEMS INC.</p>
        </div>
      </footer>
    </div>
  );
}
