import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import {
  IconArrowDown, IconBrandGithub, IconBrandLinkedin,
  IconBrandTwitter, IconBrandMedium, IconMail,
  IconBrandYoutube, IconBrandLeetcode
} from '@tabler/icons-react'

const socials = [
  { icon: <IconBrandGithub size={20} />, href: 'https://github.com/Shivynamic', label: 'GitHub' },
  { icon: <IconBrandLinkedin size={20} />, href: 'https://linkedin.com/in/shivangi--sharma', label: 'LinkedIn' },
  { icon: <IconBrandTwitter size={20} />, href: 'https://x.com/shewetweets', label: 'Twitter' },
  { icon: <IconBrandYoutube size={20} />, href: 'https://www.youtube.com/playlist?list=PLzx-_kRo3HZt5a6BE1_nIEw0e5Vn7Ft8f', label: 'YouTube' },
  { icon: <IconBrandMedium size={20} />, href: 'https://medium.com/@shivangi.sharma.shewe', label: 'Blog' },
  { icon: <IconBrandLeetcode size={20} />, href: 'https://leetcode.com/u/aigen1305/', label: 'LeetCode' },
  { icon: <span className="text-xs font-bold leading-none tracking-tight">GFG</span>, href: 'https://www.geeksforgeeks.org/profile/shewe__codes', label: 'GFG' },
  { icon: <IconMail size={20} />, href: 'mailto:shivangi.sharma.shewe@gmail.com', label: 'Email' },
]

// Simulated agent log lines for the terminal effect
const agentLines = [
  '> agent.init()  :  Shivangi Sharma loaded',
  '> scanning skills... [C#][Python][React][Azure] ✓',
  '> experience.fetch()  :  Microsoft, Niyo, Fractal.ai',
  '> projects.classify()  :  450+ problems solved',
  '> status: building agentic systems at scale',
]

export default function Hero() {
  const [termLine, setTermLine] = useState(0)

  useEffect(() => {
    if (termLine < agentLines.length - 1) {
      const t = setTimeout(() => setTermLine(l => l + 1), 900)
      return () => clearTimeout(t)
    }
  }, [termLine])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-purple-600/20 top-1/4 -left-48" />
      <div className="orb w-80 h-80 bg-cyan-500/15 bottom-1/4 -right-20" />
      <div className="orb w-64 h-64 bg-violet-800/20 top-1/2 left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center pt-20">
        {/* LEFT — text */}
        <div className="text-left">
          {/* Agent badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono border border-purple-500/30 bg-purple-500/10 text-purple-300 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            agent.status: online · Microsoft SDE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl sm:text-6xl font-bold tracking-tight mb-4 leading-tight"
          >
            <span className="text-white">Shivangi</span>{' '}
            <span className="gradient-text block">Sharma</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg sm:text-xl text-slate-400 mb-5 flex items-center gap-2 flex-wrap"
          >
            <span>Building</span>
            <span className="text-cyan-400 font-semibold">
              <TypeAnimation
                sequence={[
                  'agentic AI systems',
                  2000,
                  'data scanning pipelines',
                  2000,
                  'full-stack products',
                  2000,
                  'cloud-scale infrastructure',
                  2000,
                  'Chrome extensions',
                  2000,
                ]}
                repeat={Infinity}
                speed={55}
              />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="text-slate-400 text-base leading-relaxed mb-8 max-w-lg"
          >
            SDE 2 at <span className="text-white font-medium">Microsoft</span> · previously at{' '}
            <span className="text-purple-400">Niyo</span> &amp;{' '}
            <span className="text-cyan-400">Fractal Analytics</span>. I craft intelligent systems,
            ship full-stack products, and obsess over clean, agentic architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-3 mb-8"
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-medium transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5"
            >
              View projects
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-slate-700 hover:border-purple-500/50 text-slate-300 font-medium transition-all duration-200 hover:-translate-y-0.5"
            >
              Resume ↗
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center gap-3"
          >
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="p-2.5 rounded-full border border-slate-800 text-slate-400 hover:text-purple-400 hover:border-purple-500/50 transition-all duration-200 hover:-translate-y-1"
              >
                {s.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — avatar + terminal */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col items-center gap-6"
        >
          {/* Avatar — squircle with HUD frame */}
          <div className="relative self-center">
            {/* Ambient glow behind */}
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-purple-600/30 via-violet-500/15 to-cyan-500/20 blur-2xl" />

            {/* Gradient border ring */}
            <div className="relative p-px rounded-[2rem] bg-gradient-to-br from-purple-500/60 via-violet-400/30 to-cyan-500/40">
              {/* Image container */}
              <div className="relative w-[200px] h-[248px] rounded-[2rem] overflow-hidden bg-[#0a0a0f]">
                <img
                  src="/avatar.png"
                  alt="Shivangi Sharma"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center 18%' }}
                />
                {/* Subtle purple tint overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-violet-900/20 via-transparent to-transparent pointer-events-none" />
                {/* Bottom fade — blends photo into background */}
                <div
                  className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, #0a0a0f 0%, transparent 100%)' }}
                />
              </div>
            </div>

            {/* HUD corner brackets */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-purple-400/80 rounded-tl-xl pointer-events-none" />
            <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-purple-400/80 rounded-tr-xl pointer-events-none" />
            <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-cyan-400/60 rounded-bl-xl pointer-events-none" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-cyan-400/60 rounded-br-xl pointer-events-none" />

            {/* Online badge */}
            <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#0d0d14]/90 border border-green-500/30 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[10px] text-green-400 font-mono tracking-wide">online</span>
            </div>
          </div>

          {/* Agent terminal */}
          <div className="w-full glow-card rounded-2xl overflow-hidden">
            <div className="px-4 py-2.5 bg-white/5 border-b border-white/5 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-2 text-xs text-slate-500 font-mono">agent.terminal</span>
            </div>
            <div className="p-4 font-mono text-xs space-y-2 min-h-[130px]">
              {agentLines.slice(0, termLine + 1).map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={i === termLine ? 'text-cyan-400' : 'text-slate-500'}
                >
                  {line}
                  {i === termLine && <span className="cursor ml-1">█</span>}
                </motion.p>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-slate-600 cursor-pointer hover:text-slate-400 transition-colors"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <IconArrowDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}
