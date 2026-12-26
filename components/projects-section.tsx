import ProjectCard from "@/components/project-card"
import { motion } from "framer-motion"
import { Stars } from "@react-three/drei"
import SafeCanvas from "@/components/safe-canvas"

const projects = [
  {
    title: "Syncbay — Hybrid-Compute PaaS",
    description:
      "Live at syncbay.app. A hybrid-compute platform-as-a-service: Next.js/TypeScript/tRPC control plane on Vercel, AWS Aurora, EventBridge and Lambda for data and jobs, Cloudflare at the edge, and Polar/Stripe billing.",
    technologies: ["Next.js", "TypeScript", "tRPC", "Vercel", "AWS Aurora", "EventBridge", "Lambda", "Cloudflare", "Polar", "Stripe"],
    imageUrl: "/globe.svg",
    githubUrl: "https://github.com/H410M-H/syncbay",
    liveUrl: "https://syncbay.app",
  },
  {
    title: "AegisPay — Raast-Native Payments (In Development)",
    description:
      "A Raast-native payment platform for Pakistan, built as a TypeScript monorepo. Currently in development — design and foundation work, not yet a live payment product.",
    technologies: ["TypeScript", "Monorepo", "Raast", "Payments"],
    imageUrl: "/window.svg",
    githubUrl: "https://github.com/H410M-H/AegisPay",
    liveUrl: "",
  },
  {
    title: "MSNS Learning Management System / ERP",
    description:
      "The LMS at the heart of the M. S. Naz High School digital ecosystem, with admin tooling for the school — Next.js, tRPC, Prisma and PostgreSQL, live for staff and students.",
    technologies: ["Next.js 15", "TypeScript", "tRPC", "Prisma", "PostgreSQL"],
    imageUrl: "/msns.png",
    githubUrl: "https://github.com/H410M-H/msns-build",
    liveUrl: "https://lms.msns.edu.pk/",
  },
  {
    title: "MSNS School Website & Prospectus",
    description:
      "Public website for M. S. Naz High School plus the bilingual Prospectus 2027-2028 — print and digital editions produced with a custom publishing pipeline.",
    technologies: ["Next.js 15", "TypeScript", "Prisma", "tRPC"],
    imageUrl: "https://res.cloudinary.com/dvvbxrs55/image/upload/v1741430719/download_nsirue.png",
    githubUrl: "https://github.com/H410M-H/msns-home",
    liveUrl: "https://msns.edu.pk",
  },
  {
    title: "Executive Mochi — E-Commerce Platform",
    description:
      "E-commerce platform for Executive Mochi (executivemochi.pk) on Next.js, tRPC, Prisma and PostgreSQL, covering catalog, inventory and orders, with a WhatsApp Business Catalog integration designed for the shop module.",
    technologies: ["Next.js", "TypeScript", "tRPC", "Prisma", "PostgreSQL"],
    imageUrl: "/emochipk.png",
    githubUrl: "https://github.com/MSNS-DEV/emochipk",
    liveUrl: "https://executivemochi.pk",
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-10 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <SafeCanvas desktopOnly>
          <Stars radius={100} depth={50} count={180} factor={4} />
        </SafeCanvas>
      </div>

      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-16 text-center bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent"
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
