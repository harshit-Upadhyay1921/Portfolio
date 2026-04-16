import { Download, MapPin, Calendar, Mail } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Profile() {
  return (
    <section id="profile" className="relative py-24 md:py-32">
      <div className="section-divider mb-24" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Profile image */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative group">
              {/* Glow ring behind image */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[hsl(var(--accent-blue))] via-[hsl(var(--accent-purple))] to-[hsl(var(--accent-cyan))] opacity-30 blur-md group-hover:opacity-50 transition-opacity duration-500" />

              {/* Image container */}
              <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-[hsl(var(--foreground)/0.1)] group-hover:border-[hsl(var(--accent-blue)/0.3)] transition-all duration-500">
                <img
                  src="/images/profile.jpg"
                  alt="Harshit Upadhyay"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Status dot */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[hsl(var(--background)/0.9)] border border-[hsl(var(--foreground)/0.1)] backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="text-xs font-medium text-[hsl(var(--foreground))]">
                  Available
                </span>
              </div>
            </div>
          </div>

          {/* Profile info */}
          <div className="lg:col-span-3">
            <p className="text-sm font-medium text-[hsl(var(--accent-blue-light))] tracking-widest uppercase mb-3">
              Profile
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] tracking-tight mb-2">
              Harshit Upadhyay
            </h2>
            <p className="text-lg text-[hsl(var(--accent-blue-light))] font-medium mb-6">
              Student &amp; MERN Stack Developer
            </p>

            <p className="text-[hsl(var(--muted-foreground))] leading-relaxed mb-8 max-w-xl">
              I'm a driven student developer who thrives on building full-stack
              web applications. From crafting pixel-perfect UIs to designing
              robust backend architectures, I bring ideas to life with clean,
              maintainable code. Currently looking for internships and
              collaborative opportunities to grow and contribute.
            </p>

            {/* Quick info */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                <MapPin className="h-4 w-4 text-[hsl(var(--accent-blue-light))]" />
                India
              </div>
              <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
                <Calendar className="h-4 w-4 text-[hsl(var(--accent-blue-light))]" />
                Student
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://drive.google.com/file/d/1vWArrdQ5HCRyNVSwGeDU7TRlBVAHz8Mt/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "glow", size: "lg" }))}
            >
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
