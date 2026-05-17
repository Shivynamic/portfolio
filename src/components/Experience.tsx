import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

function CompanyLogo({ company, logoBg, logo }: { company: string; logoBg: string; logo: string }) {
  if (company === 'Microsoft') {
    return (
      <div className="shrink-0 w-11 h-11 rounded-xl overflow-hidden bg-white p-2">
        <svg viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M0 0h10v10H0z" fill="#f25022"/>
          <path d="M11 0h10v10H11z" fill="#7fba00"/>
          <path d="M0 11h10v10H0z" fill="#00a4ef"/>
          <path d="M11 11h10v10H11z" fill="#ffb900"/>
        </svg>
      </div>
    )
  }
  if (company === 'Niyo Global') {
    return (
      <div className="shrink-0 w-11 h-11 rounded-xl bg-[#111] flex items-center justify-center gap-1.5 px-1.5">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-600 to-gray-900 flex items-center justify-center border border-white/20 shrink-0">
          <span className="text-white font-black text-[10px] leading-none">N</span>
        </div>
        <span className="text-white font-bold text-[10px] leading-none tracking-wide">Niyo</span>
      </div>
    )
  }
  if (company === 'Fractal Analytics') {
    return (
      <div className="shrink-0 w-11 h-11 rounded-xl bg-white flex flex-col items-start justify-center px-1.5 py-1">
        <span className="text-[8px] font-black text-gray-900 leading-none tracking-tighter">frac</span>
        <div className="flex items-center gap-0.5 mt-0.5">
          <span className="text-[8px] font-black text-gray-900 leading-none tracking-tighter">tal</span>
          <div className="flex gap-[2px] ml-0.5">
            <div className="w-[5px] h-[5px] rounded-full bg-orange-500" />
            <div className="w-[5px] h-[5px] rounded-full bg-gray-800" />
            <div className="w-[5px] h-[5px] rounded-full bg-teal-600" />
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm ${logoBg}`}>
      {logo}
    </div>
  )
}

const experiences = [
  {
    role: 'Software Development Engineer 2',
    company: 'Microsoft',
    team: 'Azure Purview · Data Governance',
    period: 'July 2024 – Present',
    location: 'Bangalore, India',
    promotionTimeline: [
      { role: 'SDE 2', from: 'Sep 2025', to: 'Present', current: true },
      { role: 'SDE',   from: 'Jul 2024', to: 'Sep 2025', current: false },
    ],
    bullets: [
      'Orchestrated Copilot Studio multimodal SDK enhancements (voice, text, shared context, media) and customer-journey funnel visualizations, enabling AI-powered enterprise experiences serving 2M+ users.',
      'Spearheaded DRI-led resolution of critical CRIs/ICMs via Kusto queries, deep debugging, and Geneve actions; modernized Purview auth from ADAL to MSAL, eliminating SFI security items and credential exposure incidents through Key Vault-backed secrets and cross-team design reviews.',
      'Owned the full engineering lifecycle of Fabric warehouse sub-item metadata extraction: authored the design proposal, implemented SQL client-based extraction logic, drove cross-team validation and staged production rollout, diagnosed and resolved post-deployment bugs to stabilize the feature, and delivered a production-grade capability now available to enterprise customers scanning Fabric workloads in Purview.',
      'Championed OpenTelemetry adoption across multiple repositories; piloted COGS optimization workflows surfacing ~$1M in non-prod savings (~50% reduction in a billion-dollar subscription) and led resource-cleanup initiatives to retire stale infrastructure.',
      'Served as trusted code reviewer for senior engineers\u2019 PRs, shaping API contracts and reliability patterns; mentored engineers through walkthroughs and design reviews; drove team-wide AI adoption (SWE Agent, AI agents, ADO workflows) and authored runtime scanning architecture docs unblocking team onboarding.',
    ],
    tags: ['C#', 'Go', 'Python', 'Kusto', 'OpenTelemetry', 'Azure', 'Copilot Studio', 'gRPC', '.NET 8'],
    accent: 'purple',
    logo: 'MS',
  },
  {
    role: 'Software Development Engineer',
    company: 'Niyo Global',
    team: 'Fintech · Consumer Banking',
    period: 'Oct 2023 – May 2024',
    location: 'Bangalore, India',
    bullets: [
      'Architected containerized Golang microservices with Kratos, gRPC, and MySQL, applying system design principles to build scalable transaction processing and card-control APIs tuned for high throughput and low latency to meet stringent fintech SLAs.',
      'Rolled out an OpenAI API-based chatbot with fine-tuned LLMs and Dialogflow integration, analyzing interaction logs to improve model prompts and responses and drive higher automated customer support adoption.',
      'Operationalized AI-native customer support by iterating on prompts, context windows, and fallback flows, measuring containment, resolution time, and CSAT to translate model improvements into business impact.',
    ],
    tags: ['Go', 'Kratos', 'gRPC', 'MySQL', 'System Design', 'OpenAI API', 'LLMs', 'Dialogflow', 'Prompt Engineering'],
    accent: 'cyan',
    logo: 'N',
  },
  {
    role: 'Software Engineer',
    company: 'Fractal Analytics',
    team: 'Data Engineering · Data Science · AI Analytics',
    period: 'Mar 2022 – Oct 2023',
    location: 'Mumbai, Maharashtra',
    bullets: [
      'Assembled a Python data-quality assessment framework for Merck\u2019s NBX program using Pandas and Great Expectations, lifting data integrity by ~95% and sharply cutting ETL errors for 50+ stakeholders.',
      'Worked as data engineer and data scientist to replicate and scale AWS ETL pipelines for Next Best Engagement, automating ingestion from ZS Data Manager (10TB+ datasets), performing feature engineering, and deploying Scikit-learn models (regression, classification, clustering) to reduce processing time by 40%.',
      'Partnered with cross-functional teams (data science, marketing, product) to translate ML insights into actionable campaigns, closing the loop from model training to measurable business uplift.',
    ],
    tags: ['Python', 'AWS', 'SQL', 'Scikit-learn', 'Pandas', 'Great Expectations', 'ETL', 'Power BI', 'Data Engineering', 'Data Science', 'Feature Engineering'],
    accent: 'emerald',
    logo: 'F',
  },
  {
    role: 'Project Intern',
    company: 'SATI, Samrat Ashok Technological Institute',
    team: 'Research & Development',
    period: 'Nov 2021 – Feb 2022',
    location: 'Vidisha, India',
    bullets: [
      'Developed a research project on intelligent systems and algorithmic problem-solving.',
      'Built and tested software prototypes in C++ and Java.',
    ],
    tags: ['C++', 'Java', 'Research', 'Algorithms'],
    accent: 'amber',
    logo: 'S',
  },
]

const accentStyles: Record<string, { dot: string; tag: string; logoBg: string; border: string }> = {
  purple: {
    dot: 'bg-purple-400',
    tag: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
    logoBg: 'bg-purple-500/20 text-purple-300',
    border: 'border-purple-500/20',
  },
  cyan: {
    dot: 'bg-cyan-400',
    tag: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
    logoBg: 'bg-cyan-500/20 text-cyan-300',
    border: 'border-cyan-500/20',
  },
  emerald: {
    dot: 'bg-emerald-400',
    tag: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    logoBg: 'bg-emerald-500/20 text-emerald-300',
    border: 'border-emerald-500/20',
  },
  amber: {
    dot: 'bg-amber-400',
    tag: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    logoBg: 'bg-amber-500/20 text-amber-300',
    border: 'border-amber-500/20',
  },
}

export default function Experience() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="experience" className="relative py-28 px-6">
      <div className="orb w-80 h-80 bg-purple-600/15 top-1/2 right-0" />

      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-purple-400 text-sm font-mono mb-3"
        >
          03. experience
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-16"
        >
          Where I’ve worked
        </motion.h2>

        <div className="relative">
          <div className="absolute left-6 top-2 bottom-8 w-px timeline-line hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => {
              const c = accentStyles[exp.accent]
              return (
                <motion.div
                  key={exp.role + exp.period}
                  initial={{ opacity: 0, x: -40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.12 + 0.2 }}
                  className="sm:pl-16 relative"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-4 top-5 w-4 h-4 rounded-full ${c.dot} border-4 border-[#0a0a0f] hidden sm:block z-10`} />

                  <div className={`glow-card rounded-2xl p-6 border ${c.border}`}>
                    <div className="flex items-start gap-4 mb-4">
                      {/* Company logo */}
                      <CompanyLogo company={exp.company} logoBg={c.logoBg} logo={exp.logo} />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <div>
                            <h3 className="text-white font-bold">{exp.role}</h3>
                            <p className="text-purple-400 text-sm font-medium">{exp.company}</p>
                            <p className="text-slate-600 text-xs">{exp.team}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-slate-400 text-xs font-mono">{exp.period}</p>
                            <p className="text-slate-600 text-xs">{exp.location}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Promotion timeline */}
                    {(exp as any).promotionTimeline && (
                      <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-4 pl-3 border-l-2 border-purple-500/25">
                        {(exp as any).promotionTimeline.map((t: { role: string; from: string; to: string; current: boolean }) => (
                          <div key={t.role} className="flex items-center gap-2 text-xs font-mono">
                            <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${t.current ? 'bg-purple-400' : 'bg-slate-600'}`} />
                            <span className={t.current ? 'text-slate-300 font-semibold' : 'text-slate-600'}>{t.role}</span>
                            <span className="text-slate-600">{t.from} – {t.to}</span>
                            {t.current && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">↑ promoted</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="space-y-1.5 mb-4 ml-1">
                      {exp.bullets.map(b => (
                        <li key={b} className="text-slate-400 text-sm leading-relaxed flex gap-3">
                          <span className="text-purple-500 mt-1 shrink-0">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(t => (
                        <span key={t} className={`px-2.5 py-1 text-xs rounded-md border ${c.tag}`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
