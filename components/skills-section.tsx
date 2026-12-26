"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import { Code, Database, Layout, Cloud, CreditCard, GraduationCap, ShoppingCart, FileText } from "lucide-react"
import React from "react"

interface SkillArea {
  title: string
  description: string
  icon: React.ReactNode
  skills: string[]
}

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState("development")

  const skillAreas: Record<string, SkillArea[]> = {
    development: [
      {
        title: "Frontend Development",
        description: "Responsive, accessible interfaces with modern frameworks.",
        icon: <Layout className="h-8 w-8 text-primary" />,
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
      },
      {
        title: "Backend Development",
        description: "Type-safe APIs and data layers for production products.",
        icon: <Database className="h-8 w-8 text-primary" />,
        skills: ["Node.js", "tRPC", "Prisma ORM", "PostgreSQL", "REST API Design", "Python"],
      },
      {
        title: "Full Stack Solutions",
        description: "End-to-end ownership from schema design to deployment.",
        icon: <Code className="h-8 w-8 text-primary" />,
        skills: ["Next.js + tRPC", "TypeScript Monorepos", "CI/CD", "GitHub Actions"],
      },
      {
        title: "Cloud & DevOps",
        description: "The platforms Syncbay and MSNS actually run on.",
        icon: <Cloud className="h-8 w-8 text-primary" />,
        skills: ["Vercel", "AWS Aurora", "AWS EventBridge & Lambda", "Cloudflare", "Railway", "S3-compatible Storage"],
      },
    ],
    specialized: [
      {
        title: "Payments & Billing",
        description: "Subscription billing in production; Raast payments in development.",
        icon: <CreditCard className="h-8 w-8 text-primary" />,
        skills: ["Polar", "Stripe", "Subscriptions", "Raast (AegisPay, in development)"],
      },
      {
        title: "LMS & Institutional Systems",
        description: "School digital ecosystems, LMS/ERP and admin tooling.",
        icon: <GraduationCap className="h-8 w-8 text-primary" />,
        skills: ["LMS / ERP", "Admin Dashboards", "Role-Based Access", "Excel-to-JSON Pipelines"],
      },
      {
        title: "E-Commerce",
        description: "Catalog, inventory, orders and WhatsApp commerce.",
        icon: <ShoppingCart className="h-8 w-8 text-primary" />,
        skills: ["Catalog & Inventory", "Orders", "WhatsApp Business Catalog"],
      },
      {
        title: "Documentation & Publishing",
        description: "Requirements, architecture docs and print-ready publications.",
        icon: <FileText className="h-8 w-8 text-primary" />,
        skills: ["SRS Authoring", "Architecture Documentation", "Print-Ready PDF Pipelines", "Flutter (Mobile)"],
      },
    ],
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  const badgeColors = [
    'from-primary to-purple-500',
    'from-cyan-400 to-blue-500',
    'from-green-400 to-emerald-500'
  ]

  return (
    <section id="skills" className="py-20 bg-background/90 backdrop-blur-md relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 to-purple-500/10 opacity-15" />

      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl font-bold mb-16 text-center bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent"
        >
          Technical Expertise
        </motion.h2>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex justify-center mb-12">
            <TabsList className="glass-panel p-1 rounded-2xl backdrop-blur-lg border border-white/20">
              <TabsTrigger
                value="development"
                className="px-6 py-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/80 data-[state=active]:to-purple-500/80 data-[state=active]:text-white"
              >
                Development
              </TabsTrigger>
              <TabsTrigger
                value="specialized"
                className="px-6 py-2 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-400/80 data-[state=active]:to-blue-500/80 data-[state=active]:text-white"
              >
                Specialized
              </TabsTrigger>
            </TabsList>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {Object.entries(skillAreas).map(([key, areas]) => (
              <TabsContent key={key} value={key}>
                <div className="grid lg:grid-cols-2 gap-6">
                  {areas.map((area, index) => (
                    <motion.div key={index} variants={itemVariants}>
                      <Card className="glass-panel border-white/20 hover:border-primary/40 transition-all group hover:shadow-xl">
                        <CardHeader className="pb-4">
                          <div className="flex items-start gap-4">
                            <div className="p-4 bg-primary/10 rounded-2xl">
                              {React.cloneElement(area.icon as React.ReactElement<{ className?: string }>, {
                                className: "h-8 w-8 text-primary transition-transform group-hover:scale-110"
                              })}
                            </div>
                            <div>
                              <CardTitle className="text-2xl bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                                {area.title}
                              </CardTitle>
                              <p className="text-muted-foreground mt-2">{area.description}</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {area.skills.map((skill, i) => (
                              <Badge
                                key={i}
                                variant="outline"
                                className={`border-opacity-50 bg-gradient-to-br ${badgeColors[i % 3]} bg-clip-text text-transparent border-white/20 hover:border-primary/40`}
                              >
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </motion.div>
        </Tabs>
      </div>
    </section>
  )
}
