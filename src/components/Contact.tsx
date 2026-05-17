import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { IconBrandGithub, IconBrandLinkedin, IconMail, IconMapPin } from '@tabler/icons-react'

const links = [
  { icon: <IconMail size={18} />, label: 'shivangi.sharma.shewe@gmail.com', href: 'mailto:shivangi.sharma.shewe@gmail.com' },
  { icon: <IconBrandLinkedin size={18} />, label: 'LinkedIn · shivangi-sharma', href: 'https://linkedin.com/in/shivangi--sharma' },
  { icon: <IconBrandGithub size={18} />, label: 'github.com/Shivynamic', href: 'https://github.com/Shivynamic' },
  { icon: <IconMapPin size={18} />, label: 'Bangalore, India', href: '#' },
]

export default function Contact() {
  const [ref, inView] = useInView(0.2)

  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="orb w-96 h-96 bg-purple-600/15 top-0 left-1/2 -translate-x-1/2" />

      <div className="max-w-3xl mx-auto text-center" ref={ref}>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-purple-400 text-sm font-mono mb-3 text-center"
        >
          05. contact
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold text-white mb-6"
        >
          Let's work together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg leading-relaxed mb-12"
        >
          Whether you have a question, an idea, or just want to say hi, my inbox is always open.
          I'll do my best to get back to you!
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-14"
        >
          <a
            href="mailto:shivangi.sharma.shewe@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105 text-lg"
          >
            <IconMail size={20} />
            Say hello
          </a>
        </motion.div>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.45 }}
          className="grid sm:grid-cols-2 gap-4"
        >
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="glow-card rounded-xl p-4 flex items-center gap-3 text-slate-400 hover:text-white transition-colors group"
            >
              <span className="text-purple-400 group-hover:text-purple-300 transition-colors">{l.icon}</span>
              <span className="text-sm">{l.label}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
