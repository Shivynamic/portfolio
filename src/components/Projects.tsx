import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { IconBrandGithub, IconExternalLink } from '@tabler/icons-react'

const tagIconMap: Record<string, string> = {
  'React': '/skills/react.jpg',
  'ReactJS': '/skills/react.jpg',
  'Node.js': '/skills/node.png',
  'Express': '/skills/express.png',
  'MongoDB': '/skills/mdb.png',
  'Python': '/skills/python.png',
  'MySQL': '/skills/mysql.png',
  'HTML': '/skills/html.png',
  'CSS': '/skills/css.png',
  'Java': '/skills/java.png',
  'Git': '/skills/git.png',
  'SQL': '/skills/sql.png',
  'Material UI': '/skills/mui.png',
  'SCSS': '/skills/scss.png',
}

const projects = [
  {
    title: 'Vibe Connect',
    desc: 'A full-featured social media platform built with the MERN stack. Users can create profiles, add/remove friends, post images and thoughts, like/unlike posts, view comments, and visit anyone’s profile. Fully responsive.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'MERN'],
    accent: 'purple',
    category: 'Full Stack',
    featured: true,
    image: '/projects/Vibeconnect.png',
    github: 'https://github.com/Shivynamic/socialapp',
    demo: 'https://socialappclient-5vqp.onrender.com/',
  },
  {
    title: 'Burger Thirst',
    desc: 'A responsive e-commerce food ordering app built with Next.js, integrated with PayPal for payments and MongoDB as the backend database. Users can browse, order, and pay seamlessly.',
    tags: ['Next.js', 'MongoDB', 'PayPal API', 'React'],
    accent: 'amber',
    category: 'Full Stack',
    featured: true,
    image: '/projects/burger.jpeg',
    github: 'https://github.com/Shivynamic/BurgerThirst',
    demo: 'https://burger-thirst.vercel.app/',
  },
  {
    title: 'Hue Palette: Chrome Extension',
    desc: 'A Chrome extension built with Manifest v3 and React that lets users pick any color from any browser window and instantly get its hex value. Published and usable on any Chromium browser.',
    tags: ['React', 'Chrome Extension', 'Manifest v3', 'JavaScript'],
    accent: 'pink',
    category: 'Extensions',
    featured: false,
    image: '/projects/huepal.png',
    github: 'https://github.com/Shivynamic/HuePalette-chrome-extension/',
    demo: 'https://vimeo.com/845936175?share=copy',
  },
  {
    title: 'YouTube Bookmark Extension',
    desc: 'A Chrome extension that allows users to timestamp and bookmark specific moments in any YouTube video for later reference. Built with Manifest v3 and React.',
    tags: ['React', 'Chrome Extension', 'Manifest v3', 'YouTube API'],
    accent: 'cyan',
    category: 'Extensions',
    featured: false,
    image: '/projects/Ytbookmark.png',
    github: 'https://github.com/Shivynamic/Yt-bookmark-chrome-extension',
    demo: 'https://www.canva.com/design/DAFpO5IQRU8/1GmyzsxcMlE_ynj2KQYTZg/watch',
  },
  {
    title: 'Rapid Compile',
    desc: 'A fast in-browser online compiler for HTML, CSS, and JavaScript using ReactJS. Shows live output in a split window without waiting for a browser refresh.',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    accent: 'emerald',
    category: 'Tools',
    featured: false,
    image: '/projects/RapidCompile.png',
    github: 'https://github.com/Shivynamic/RapidCompile',
    demo: 'https://shivynamic.github.io/RapidCompile/',
  },
  {
    title: 'Car Racing Game',
    desc: 'A browser-based arcade car racing game built in vanilla JavaScript. Players race against AI cars and score points until they crash, with increasing difficulty.',
    tags: ['JavaScript', 'HTML Canvas', 'CSS', 'Game Dev'],
    accent: 'violet',
    category: 'Tools',
    featured: false,
    image: '/projects/Carracing.png',
    github: 'https://github.com/Shivynamic/Car-Racing-Game',
    demo: 'https://car-racing-game-phi.vercel.app/',
  },
  {
    title: 'Azure Resource Spend Analyzer',
    desc: 'PowerShell + Python pipeline that aggregates cost data across 14 Azure subscriptions, resolves creators via activity logs using 4-tier attribution, and generates formatted Excel reports for team review.',
    tags: ['PowerShell', 'Python', 'Azure CLI', 'Azure Cost Management', 'openpyxl'],
    accent: 'cyan',
    category: 'Cloud & AI',
    featured: false,
    github: '#',
  },
  {
    title: 'Agentic RBAC Provisioner',
    desc: 'Autonomous PowerShell script that grants Reader role access across Azure subscriptions by switching tenants, verifying guest account existence, and assigning roles with zero human steps required.',
    tags: ['PowerShell', 'Azure AD', 'RBAC', 'Automation', 'Agentic'],
    accent: 'purple',
    category: 'Cloud & AI',
    featured: false,
    github: '#',
  },
]

const accentTag: Record<string, string> = {
  purple: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  pink: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
  violet: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
}

const accentBorder: Record<string, string> = {
  purple: 'hover:border-purple-500/50',
  cyan: 'hover:border-cyan-500/50',
  emerald: 'hover:border-emerald-500/50',
  amber: 'hover:border-amber-500/50',
  pink: 'hover:border-pink-500/50',
  violet: 'hover:border-violet-500/50',
}

const CATEGORIES = ['All', 'Full Stack', 'Extensions', 'Tools', 'Cloud & AI']

function TagPill({ tag, accent }: { tag: string; accent: string }) {
  const iconSrc = tagIconMap[tag]
  return (
    <span className={`px-2 py-1 text-xs rounded-md border flex items-center gap-1.5 ${accentTag[accent]}`}>
      {iconSrc && (
        <img src={iconSrc} alt={tag} className="w-3.5 h-3.5 rounded-sm object-contain bg-white/10" />
      )}
      {tag}
    </span>
  )
}

export default function Projects() {
  const [ref, inView] = useInView(0.05)
  const [activeCategory, setActiveCategory] = useState('All')

  const featured = projects.filter(p => p.featured && (activeCategory === 'All' || (p as any).category === activeCategory))
  const rest = projects.filter(p => !p.featured && (activeCategory === 'All' || (p as any).category === activeCategory))

  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="orb w-96 h-96 bg-purple-700/10 bottom-0 right-0" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-purple-400 text-sm font-mono mb-3"
        >
          04. projects
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-4"
        >
          Things I’ve built
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-slate-500 mb-8"
        >
          From consumer apps and browser extensions to agentic cloud automation.
        </motion.p>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                  : 'border-white/10 text-slate-500 hover:border-white/20 hover:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Featured */}
        <AnimatePresence mode="wait">
          {featured.length > 0 && (
            <motion.div
              key={activeCategory + '-featured'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 gap-6 mb-8"
            >
              {featured.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.5, delay: i * 0.1, type: 'spring', stiffness: 300 }}
                  className={`glow-card ${accentBorder[p.accent]} rounded-2xl overflow-hidden flex flex-col group cursor-default`}
                >
                  {(p as any).image && (
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={(p as any).image}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                      <span className="absolute top-3 left-3 text-xs font-mono text-purple-400 bg-black/60 px-2 py-1 rounded-md border border-purple-500/30 backdrop-blur-sm">
                        Featured
                      </span>
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-white font-bold text-lg">{p.title}</h3>
                      <div className="flex gap-2 shrink-0 pt-0.5">
                        {p.github && p.github !== '#' && (
                          <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                            <IconBrandGithub size={19} />
                          </a>
                        )}
                        {p.demo && (
                          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                            <IconExternalLink size={19} />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{p.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map(t => <TagPill key={t} tag={t} accent={p.accent} />)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + '-grid'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {rest.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, delay: i * 0.07, type: 'spring', stiffness: 300 }}
                className={`glow-card ${accentBorder[p.accent]} rounded-2xl overflow-hidden flex flex-col group cursor-default`}
              >
                {(p as any).image && (
                  <div className="relative h-32 overflow-hidden">
                    <img
                      src={(p as any).image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                    {!(p as any).image && (
                      <div className={`w-9 h-9 rounded-xl ${accentTag[p.accent]} border flex items-center justify-center text-xs font-bold`}>
                        {p.title[0]}
                      </div>
                    )}
                    <div className={`flex gap-2 ${(p as any).image ? 'ml-auto' : ''}`}>
                      {p.github && p.github !== '#' && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-white transition-colors">
                          <IconBrandGithub size={17} />
                        </a>
                      )}
                      {p.demo && (
                        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-white transition-colors">
                          <IconExternalLink size={17} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2">{p.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed flex-1 mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map(t => <TagPill key={t} tag={t} accent={p.accent} />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Blog CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="mt-10 glow-card rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-purple-500/20"
        >
          <div>
            <p className="text-white font-semibold mb-1">✍️ I also write</p>
            <p className="text-slate-400 text-sm">Technical articles, tutorials, and deep-dives on Medium: from Chrome extensions to AI pipelines.</p>
          </div>
          <a
            href="https://medium.com/@shivangi.sharma.shewe"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2.5 rounded-full border border-purple-500/40 text-purple-400 hover:bg-purple-500/10 transition-all text-sm"
          >
            Read on Medium ↗
          </a>
        </motion.div>
      </div>
    </section>
  )
}
