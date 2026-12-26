"use client"

import React, { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Code, Cloud, GraduationCap, ShoppingCart, CreditCard, FileText, ChevronRight } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { motion } from "framer-motion"

interface Service {
  title: string
  description: string
  icon: React.ReactNode
  features: string[]
  detailedDescription: string
}

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  const services: Service[] = [
    {
      title: "Full-Stack Product Development",
      description: "End-to-end web products with Next.js, TypeScript and tRPC — from schema design to production deployment.",
      icon: <Code className="h-10 w-10 text-primary" />,
      features: ["Next.js & React", "TypeScript", "tRPC APIs", "Prisma & PostgreSQL", "Tailwind CSS"],
      detailedDescription:
        "The same stack behind Syncbay, the MSNS LMS and Executive Mochi: Next.js and React on the front end, tRPC for type-safe APIs, and Prisma with PostgreSQL for data. I own the full path from database schema and API design through deployment and production maintenance.",
    },
    {
      title: "Platform & Cloud Infrastructure",
      description: "Production platforms across Vercel, AWS and Cloudflare, with CI/CD and billing wired in.",
      icon: <Cloud className="h-10 w-10 text-primary" />,
      features: ["Vercel", "AWS Aurora / Lambda / EventBridge", "Cloudflare", "Railway", "GitHub Actions CI/CD"],
      detailedDescription:
        "Syncbay runs its control plane on Vercel with AWS Aurora, EventBridge and Lambda behind it and Cloudflare at the edge. I design and operate that kind of hybrid setup, including deployment pipelines, domains and observability basics.",
    },
    {
      title: "LMS & Institutional Systems",
      description: "Learning management and school/ERP systems with admin tooling, built for real staff and students.",
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      features: ["LMS / ERP", "Admin Dashboards", "Role-Based Access", "Public Websites", "Data Pipelines"],
      detailedDescription:
        "I run the MSNS digital ecosystem end to end: the public school website, the LMS/ERP live at lms.msns.edu.pk, and the admin tooling around them, including requirements documentation and pipelines that turn spreadsheet records into structured data.",
    },
    {
      title: "E-Commerce Platforms",
      description: "Catalog, inventory and order systems for online stores, including WhatsApp commerce.",
      icon: <ShoppingCart className="h-10 w-10 text-primary" />,
      features: ["Catalog & Inventory", "Orders", "WhatsApp Business Catalog", "Storefronts"],
      detailedDescription:
        "Executive Mochi's platform covers catalog, inventory and orders on Next.js, tRPC, Prisma and PostgreSQL, with a WhatsApp Business Catalog integration designed for its shop module. I build store systems that match how the business actually sells.",
    },
    {
      title: "Payments & Billing",
      description: "Subscription billing with Polar and Stripe; Raast-native payments in development with AegisPay.",
      icon: <CreditCard className="h-10 w-10 text-primary" />,
      features: ["Polar Billing", "Stripe", "Subscriptions", "Raast (AegisPay, in development)"],
      detailedDescription:
        "Syncbay bills through Polar and Stripe. Separately, AegisPay is my in-development Raast-native payment platform (TypeScript monorepo) — design and foundation work today, aimed at Pakistan's Raast rails.",
    },
    {
      title: "Technical Documentation & Publishing",
      description: "SRS and architecture documentation, plus print-ready institutional publications.",
      icon: <FileText className="h-10 w-10 text-primary" />,
      features: ["SRS & Architecture Docs", "Prospectus Publishing", "Print-Ready PDF", "Bilingual Editions"],
      detailedDescription:
        "From the MSNS LMS requirements and architecture documentation to the bilingual MSNS Prospectus 2027-2028 (print and digital editions via a custom publishing pipeline), I write the documents that keep a product buildable and presentable.",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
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
    <section id="services" className="py-20 backdrop-blur-md relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 to-purple-500/10 opacity-20" />

      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl md:text-4xl font-bold mb-12 md:mb-16 text-center bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent"
        >
          Professional Services
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glass-panel h-full flex flex-col border-white/20 hover:border-primary/40 transition-all group hover:shadow-lg">
                <CardHeader className="p-4 md:p-6">
                  <div className="flex justify-center mb-3 md:mb-4">
                    <div className="p-3 md:p-4 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl backdrop-blur-sm">
                      {React.cloneElement(service.icon as React.ReactElement<{ className?: string }>, {
                        className: "h-6 w-6 md:h-8 md:w-8 text-primary transition-transform group-hover:scale-110"
                      })}
                    </div>
                  </div>
                  <CardTitle className="text-xl md:text-2xl text-center font-semibold">
                    {service.title}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm md:text-base text-center mt-2">
                    {service.description}
                  </p>
                </CardHeader>

                <CardContent className="flex-grow p-4 md:p-6 pt-0">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {service.features.map((feature, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className={`text-xs md:text-sm font-medium bg-gradient-to-br ${badgeColors[i % 3]} bg-clip-text text-transparent border-white/20 hover:border-primary/40`}
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-4 md:p-6 pt-0">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        className="w-full gap-2 text-primary hover:bg-primary/10 text-sm md:text-base"
                        onClick={() => setSelectedService(service)}
                      >
                        Explore Details
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-[95vw] md:max-w-2xl border-white/20 backdrop-blur-xl">
                      <DialogHeader>
                        <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
                          <div className="p-3 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl">
                            {selectedService?.icon}
                          </div>
                          <DialogTitle className="text-2xl md:text-3xl text-center md:text-left bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                            {selectedService?.title}
                          </DialogTitle>
                        </div>
                      </DialogHeader>

                      <div className="space-y-6 text-sm md:text-base">
                        <p className="text-foreground leading-relaxed">
                          {selectedService?.detailedDescription}
                        </p>

                        <div className="border-t border-white/20 pt-6">
                          <h4 className="font-semibold text-lg mb-4">Key Features</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {selectedService?.features.map((feature, i) => (
                              <div key={i} className="flex items-start gap-3">
                                <div className="p-1.5 bg-primary/10 rounded-lg mt-0.5">
                                  <ChevronRight className="h-4 w-4 text-primary" />
                                </div>
                                <span className="flex-1">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
