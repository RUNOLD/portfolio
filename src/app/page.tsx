"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, Globe2, Sparkles } from "lucide-react";
import Link from "next/link";

// Project data for the bento grid
const PROJECTS = [
  {
    id: 1,
    title: "Ayoola Property Management",
    description: "Enterprise real estate operations platform handling real-time rent settlements.",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2",
    icon: Globe2,
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    href: "/projects/apms",
  },
  {
    id: 2,
    title: "Nexus Cyber Security",
    description: "Advanced threat detection interface with real-time logs.",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
    icon: Cpu,
    tags: ["Next.js", "Framer"],
    href: "#",
  },
  {
    id: 3,
    title: "Synergy Analytics",
    description: "Data visualization dashboard with high-performance charts.",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
    icon: Code2,
    tags: ["D3.js", "WebGL"],
    href: "#",
  },
  {
    id: 4,
    title: "Aura UI Library",
    description: "A luxury component system built for high-end web applications.",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1",
    icon: Sparkles,
    tags: ["UI/UX", "Design System"],
    href: "#",
  },
];

// Inner Card Component with Glow effect
function BentoCard({ project }: { project: typeof PROJECTS[0] }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <Link
      href={project.href}
      data-live-link={project.href !== "#" ? "true" : "false"}
      onMouseMove={handleMouseMove}
      className={`relative group block h-full overflow-hidden rounded-3xl bg-[#03081e] border border-white/5 p-8 flex flex-col justify-between ${project.colSpan} ${project.rowSpan} shadow-2xl backdrop-blur-sm transition-transform hover:scale-[1.02]`}
    >
      {/* Background radial hover glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(0, 240, 255, 0.08),
              transparent 80%
            )
          `,
        }}
      />
      
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100 border border-[#00f0ff]/30 shadow-[inset_0_0_20px_rgba(0,240,255,0.15)]"
        style={{
          maskImage: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              white,
              transparent 80%
            )
          `,
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              white,
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-white/5 rounded-2xl">
            <project.icon className="w-6 h-6 text-[#00f0ff]" />
          </div>
          <motion.div 
            className="p-2 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"
            whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUpRight className="w-5 h-5 text-white" />
          </motion.div>
        </div>

        <div className="mt-auto">
          <h3 className="text-2xl font-semibold mb-2 text-white">{project.title}</h3>
          <p className="text-slate-400 mb-6 text-sm leading-relaxed">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 text-xs rounded-full bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-6 font-sans">
      
      {/* Hero Section */}
      <section id="home" className="min-h-[70vh] flex flex-col justify-center items-start pt-20 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
            <span className="text-xs font-medium tracking-wide text-slate-300">AVAILABLE FOR WORK</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#0ea5e9]">Systems</span> <br />
            That Scale.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl">
            I build management systems for the Nigerian property market. Currently refining Ayoola Property Management Services.
          </p>
        </motion.div>
      </section>

      {/* Projects / Bento Box Section */}
      <section id="projects" className="pt-20 pb-28 scroll-mt-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Selected Works</h2>
            <p className="text-slate-400">A curation of my finest engineering endeavors.</p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[250px] gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${project.colSpan} ${project.rowSpan} h-full`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <BentoCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Decorative Blur Orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#0ea5e9]/10 blur-[150px] pointer-events-none -z-10" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#ffd700]/5 blur-[150px] pointer-events-none -z-10" />

    </main>
  );
}
