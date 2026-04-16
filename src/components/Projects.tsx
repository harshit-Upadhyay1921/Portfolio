import { ExternalLink, Github } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const projects = [
  {
    title: "IncidentIQ",
    description:
      "IncidentIQ is a full-stack AI-driven ITSM platform that automates incident classification, smart ticket assignment, SLA tracking, and escalation workflows using the MERN stack and NLP integration. It features role-based dashboards, audit logging, and real-time notifications on slack for efficient and scalable IT support management.",
    image: "/images/collage.png",
    tags: ["React", "Express", "MongoDB", "NLP", "Cron Jobs", "Webhooks", "Node.js", "Tailwind"],
    github: "https://github.com/harshit-Upadhyay1921/AI---Incident-Workflow-Automation-System",
    live: "https://incidentiq.vercel.app/",
  },
  {
    title: "LocalLinc",
    description:
      "LocalLinc is a MERN-based hyperlocal marketplace platform designed to help local businesses digitize promotional sales and increase customer reach within their locality. The platform enables shop owners to create and manage digital sales while allowing customers to discover nearby offers and generate QR-based verifications for in-store redemption.",
    image: "/images/project-taskmanager_1776329292.png",
    tags: ["React", "Express", "MongoDB", "Node.js", "Tailwind", "OpenCage Api"],
    github: "https://github.com/harshit-Upadhyay1921/Hyper_Local_Market",
    live: "https://example.com",
  },
  
]

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="section-divider mb-24" />
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[hsl(var(--accent-blue))] tracking-widest uppercase mb-3">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] tracking-tight mb-4">
            Featured <span className="text-gradient-blue">Work</span>
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] max-w-lg mx-auto">
            A selection of projects that showcase my skills and passion for
            building great software.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-8">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group glass glass-hover rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0 ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative aspect-video lg:aspect-auto overflow-hidden ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--background))] via-transparent to-transparent opacity-60" />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-8 lg:p-10">
                <h3 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-3">
                  {project.title}
                </h3>
                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-md bg-[hsl(var(--accent-blue)/0.1)] text-[hsl(var(--accent-blue-light))] border border-[hsl(var(--accent-blue)/0.15)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "glass", size: "sm" }))}
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Source Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "glow", size: "sm" }))}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
