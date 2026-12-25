import ProjectCard from "@/components/project-card"
import { motion } from "framer-motion"
import { Stars } from "@react-three/drei"
import SafeCanvas from "@/components/safe-canvas"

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
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <ProjectCard
              title="School Web App"
              description="Modern school website with real-time updates and parent portal"
              technologies={["Next.js 15", "TypeScript", "Prisma", "trpc"]}
              imageUrl="https://res.cloudinary.com/dvvbxrs55/image/upload/v1741430719/download_nsirue.png"
              githubUrl="https://github.com/H410M-H/msns-home"
              liveUrl="https://home-msns.vercel.app/"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <ProjectCard
              title="Learning Management System"
              description="Scalable and secure LMS with admin dashboard, student portal, and teacher tools"
              technologies={["React", "Node.js", "GCP", "PostgreSQL"]}
              imageUrl="/msns.png"
              githubUrl="https://github.com/H410M-H/lms-web"
              liveUrl="https://lms.msns.edu.pk/"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <ProjectCard
              title="Emochipk - Product Hunting Tool"
              description="GPT-4 powered content daraz hunt studio with sales forecasting"
              technologies={["Next.js", "Python", "LLMs", "Redis"]}
              imageUrl="/emochipk.png"
              githubUrl=""
              liveUrl="https://emochipk.com/"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}