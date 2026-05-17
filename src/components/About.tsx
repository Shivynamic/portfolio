import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { IconCode, IconDatabase, IconBrain, IconTrophy } from '@tabler/icons-react'

const stats = [
  { icon: <IconCode size={18} />, value: '4.5+', label: 'Years building software' },
  { icon: <IconTrophy size={18} />, value: '450+', label: 'Problems solved on platforms' },
  { icon: <IconDatabase size={18} />, value: '50+', label: 'GitHub repositories' },
  { icon: <IconBrain size={18} />, value: '\u221e', label: 'Curiosity for agentic AI' },
]

export default function About() {
  const [ref, inView] = useInView(0.2)

  return (
    <section id="about" className="relative py-28 px-6">
      <div className="orb w-72 h-72 bg-purple-700/15 top-0 right-0" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-purple-400 text-sm font-mono mb-3"
        >
          01. about me
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-12"
        >
          Who I am
        </motion.h2>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Avatar + stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-2 flex flex-col items-center gap-6"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-purple-500 via-violet-400 to-cyan-500 blur-xl opacity-20 scale-105" />
              {/* Gradient border ring */}
              <div className="relative p-px rounded-[2rem] bg-gradient-to-br from-purple-500/60 via-violet-400/30 to-cyan-500/40">
                <div className="relative w-52 h-[490px] rounded-[2rem] overflow-hidden bg-[#0a0a0f]">
                  <img
                    src="/about-photo.jpg"
                    alt="Shivangi Sharma"
                    className="w-full h-full object-cover"
                    style={{ objectPosition: 'center 0%' }}
                  />
                  {/* Bottom fade */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-8 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, #0a0a0f 0%, transparent 100%)' }}
                  />
                </div>
              </div>
              {/* HUD corners */}
              <div className="absolute -top-1.5 -left-1.5 w-5 h-5 border-t-2 border-l-2 border-purple-400/70 rounded-tl-xl pointer-events-none" />
              <div className="absolute -top-1.5 -right-1.5 w-5 h-5 border-t-2 border-r-2 border-purple-400/70 rounded-tr-xl pointer-events-none" />
              <div className="absolute -bottom-1.5 -left-1.5 w-5 h-5 border-b-2 border-l-2 border-cyan-400/50 rounded-bl-xl pointer-events-none" />
              <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 border-b-2 border-r-2 border-cyan-400/50 rounded-br-xl pointer-events-none" />
            </div>

            <div className="grid grid-cols-2 gap-3 w-full">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="glow-card rounded-xl p-3 text-center"
                >
                  <div className="text-purple-400 mb-1 flex justify-center">{s.icon}</div>
                  <p className="text-white font-bold text-lg">{s.value}</p>
                  <p className="text-slate-500 text-xs leading-tight">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="md:col-span-3 space-y-5 text-slate-400 leading-relaxed"
          >
            <p>
              Hey! I’m <span className="text-white font-semibold">Shivangi Sharma</span>, a software
              engineer passionate about building systems that think, adapt, and scale. I’m currently
              a <span className="text-purple-400 font-semibold">Software Development Engineer 2 at Microsoft</span>,
              owning platform capabilities on the Azure Purview / Data Governance team and driving engineering decisions at scale.
            </p>
            <p>
              Before Microsoft, I was an SDE at{' '}
              <span className="text-cyan-400">Niyo Global</span> (fintech) and a Software Engineer at{' '}
              <span className="text-emerald-400">Fractal Analytics</span> (AI analytics). Each role deepened
              my obsession with intelligent automation, data pipelines, and agentic software that does
              more with less human intervention.
            </p>
            <p>
              I build full-stack products (MERN, Next.js, React), craft browser extensions,
              design data pipelines, and love exploring the intersection of{' '}
              <span className="text-purple-400">AI agents</span>,{' '}
              <span className="text-cyan-400">autonomous workflows</span>, and great developer experience.
            </p>
            <p>
              When not coding, you’ll find me writing on{' '}
              <a href="https://medium.com/@shivangi.sharma.shewe" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline underline-offset-2">Medium</a>{' '}
              or grinding DSA on LeetCode &amp; GeeksForGeeks.
            </p>

            {/* Agentic philosophy card */}
            <div className="glow-card rounded-2xl p-5 border-l-2 border-purple-500">
              <p className="text-xs text-purple-400 font-mono mb-2">// philosophy</p>
              <p className="text-slate-300 text-sm italic">
                “The best software is software that works autonomously — reasoning, adapting,
                and acting without needing a human in the loop for every decision.”
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
