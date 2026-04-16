import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dot grid background */}
      <div className="absolute inset-0 bg-dot-grid" />

      {/* Radial glow */}
      <div className="absolute inset-0 glow-top" />

      {/* Hero image overlay - subtle */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "url(/images/hero-abstract_1776329195.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(var(--foreground)/0.1)] bg-[hsl(var(--foreground)/0.04)] mb-8 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--accent-blue)/0.6)]" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[hsl(var(--accent-blue))]" />
          </span>
          <span className="text-sm text-[hsl(var(--muted-foreground))]">
            Open to opportunities
          </span>
        </div>

        {/* Main heading */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-6 animate-slide-up"
        >
          <span className="text-gradient-hero">Hi, I'm </span>
          <br />
          <span className="text-[hsl(var(--foreground))]">Harshit Upadhyay</span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg md:text-xl text-[hsl(var(--muted-foreground))] max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up"
          style={{ animationDelay: "0.15s" }}
        >
          A passionate student developer crafting modern, performant web
          experiences with the MERN stack. I turn ideas into clean,
          production-ready code.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <a href="#projects" className={cn(buttonVariants({ variant: "glow", size: "lg" }))}>
            View My Work
          </a>
          <a href="#contact" className={cn(buttonVariants({ variant: "glass", size: "lg" }))}>
            <Mail className="mr-2 h-4 w-4" />
            Contact Me
          </a>
        </div>

        {/* Social links */}
        <div
          className="flex items-center justify-center gap-4 animate-slide-up"
          style={{ animationDelay: "0.45s" }}
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-[hsl(var(--foreground)/0.1)] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:border-[hsl(var(--foreground)/0.25)] hover:bg-[hsl(var(--foreground)/0.05)] transition-all duration-300"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full border border-[hsl(var(--foreground)/0.1)] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:border-[hsl(var(--foreground)/0.25)] hover:bg-[hsl(var(--foreground)/0.05)] transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:harshitupadhyay1921@gmail.com"
            className="p-3 rounded-full border border-[hsl(var(--foreground)/0.1)] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:border-[hsl(var(--foreground)/0.25)] hover:bg-[hsl(var(--foreground)/0.05)] transition-all duration-300"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-[hsl(var(--muted-foreground)/0.5)] hover:text-[hsl(var(--muted-foreground))] transition-colors"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
