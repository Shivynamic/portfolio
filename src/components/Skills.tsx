import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { IconBrain, IconCode, IconServer, IconDeviceMobile, IconCloud, IconDatabase, IconAward } from '@tabler/icons-react'

const categories = [
  {
    title: 'AI / ML & Agents',
    icon: <IconBrain size={16} />,
    color: 'purple',
    skills: ['LLMs', 'Generative AI', 'AI Agents', 'OpenAI APIs', 'Prompt Engineering', 'RAG', 'Embeddings', 'Context Management', 'Fine-Tuning', 'GenAI Workflows', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Claude Code', 'Gemini CLI', 'Cursor AI'],
  },
  {
    title: 'Languages',
    icon: <IconCode size={16} />,
    color: 'cyan',
    skills: ['Python', 'Go', 'C#', 'JavaScript', 'TypeScript', 'Java', 'C', 'C++', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: <IconDeviceMobile size={16} />,
    color: 'pink',
    skills: ['ReactJS', 'Next.js', 'HTML', 'CSS', 'SCSS', 'Node.js', 'Express.js', 'Material UI', 'Bootstrap'],
  },
  {
    title: 'Backend & Systems',
    icon: <IconServer size={16} />,
    color: 'emerald',
    skills: ['Distributed Systems', 'Microservices', 'REST APIs', 'gRPC', 'System Design', 'Scalable Architecture', 'Technical Leadership', 'Kratos', '.NET 8', 'Docker', 'Kubernetes'],
  },
  {
    title: 'Cloud & Infra',
    icon: <IconCloud size={16} />,
    color: 'amber',
    skills: ['Azure', 'AWS', 'Kubernetes', 'Docker', 'OpenTelemetry', 'CI/CD', 'Kusto', 'Power BI', 'Monitoring & Observability'],
  },
  {
    title: 'Data & Databases',
    icon: <IconDatabase size={16} />,
    color: 'violet',
    skills: ['SQL (Advanced)', 'MySQL', 'MongoDB', 'PostgreSQL', 'Pandas', 'Great Expectations', 'Data Pipelines', 'ETL'],
  },
]

const certifications = [
  { label: 'AWS Certified Solutions Architect – Associate', accent: 'text-amber-400 border-amber-500/30 bg-amber-500/8' },
  { label: 'Code Jam to I/O for Women 2022, Global Rank 1.5K', accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/8' },
  { label: 'Google Hash Code, Team Global Rank 7603', accent: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/8' },
]

const colorMap: Record<string, string> = {
  purple: 'bg-purple-500/10 text-purple-300 border-purple-500/20 hover:border-purple-400/60 hover:bg-purple-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20 hover:border-cyan-400/60 hover:bg-cyan-500/20',
  emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20 hover:border-emerald-400/60 hover:bg-emerald-500/20',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20 hover:border-amber-400/60 hover:bg-amber-500/20',
  pink: 'bg-pink-500/10 text-pink-300 border-pink-500/20 hover:border-pink-400/60 hover:bg-pink-500/20',
  violet: 'bg-violet-500/10 text-violet-300 border-violet-500/20 hover:border-violet-400/60 hover:bg-violet-500/20',
}

const dotMap: Record<string, string> = {
  purple: 'bg-purple-400',
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-400',
  pink: 'bg-pink-400',
  violet: 'bg-violet-400',
}

const iconBg: Record<string, string> = {
  purple: 'bg-purple-500/15 text-purple-400',
  cyan: 'bg-cyan-500/15 text-cyan-400',
  emerald: 'bg-emerald-500/15 text-emerald-400',
  amber: 'bg-amber-500/15 text-amber-400',
  pink: 'bg-pink-500/15 text-pink-400',
  violet: 'bg-violet-500/15 text-violet-400',
}

export default function Skills() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="orb w-96 h-96 bg-cyan-600/10 bottom-0 left-0" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-purple-400 text-sm font-mono mb-3"
        >
          02. skills
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
        >
          What I work with
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-slate-500 mb-12"
        >
          From agentic AI to cloud-scale systems. My complete toolkit.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.08 + 0.2 }}
              className="glow-card rounded-2xl p-5"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className={`p-1.5 rounded-lg ${iconBg[cat.color]}`}>{cat.icon}</div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${dotMap[cat.color]}`} />
                  <h3 className="text-white text-sm font-semibold">{cat.title}</h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: ci * 0.08 + si * 0.04 + 0.3 }}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border cursor-default transition-all duration-200 ${colorMap[cat.color]}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        {/* Certifications & Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-amber-500/15 text-amber-400"><IconAward size={16} /></div>
            <h3 className="text-white text-sm font-semibold">Certifications &amp; Achievements</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {certifications.map(c => (
              <span
                key={c.label}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border ${c.accent}`}
              >
                {c.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
