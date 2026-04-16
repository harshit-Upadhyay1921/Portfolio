import { Code2, GraduationCap, Rocket } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "MERN Stack Developer",
    description:
      "Building full-stack applications with MongoDB, Express.js, React, and Node.js.",
  },
  {
    icon: GraduationCap,
    title: "Student",
    description:
      "Currently pursuing my B.tech in computer science from G.L.A University, while actively building real-world projects and sharpening my skills.",
  },
  {
    icon: Rocket,
    title: "Problem Solver",
    description:
      "Passionate about writing clean, efficient code and tackling complex engineering challenges.",
  },
]

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="section-divider mb-24" />
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-sm font-medium text-[hsl(var(--accent-blue))] tracking-widest uppercase mb-3">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] tracking-tight mb-6">
            A bit about <span className="text-gradient-blue">who I am</span>
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] text-lg leading-relaxed max-w-2xl">
            I'm Harshit Upadhyay, a Computer Engineering student and self-taught developer passionate about building scalable and user-centric web applications. I enjoy working across both frontend and backend, and I am comfortable adapting to different technologies based on project needs.
            While I have experience with modern JavaScript ecosystems, I am currently expanding into backend development with Django and exploring system design concepts to build more robust applications.
            Beyond coding, I actively explore new technologies, work on real-world projects, and continuously improve my problem-solving skills.
          </p>
        </div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <div
              key={item.title}
              className="group glass glass-hover rounded-xl p-6 transition-all duration-300"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-[hsl(var(--accent-blue)/0.1)] mb-5">
                <item.icon className="h-5 w-5 text-[hsl(var(--accent-blue))]" />
              </div>
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
