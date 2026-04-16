const skills = [
  { name: "React", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML / CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "Django(learning)", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "Git / GitHub", category: "tools" },
  { name: "Cursor API", category: "tools" },
  { name: "Vercel", category: "tools" },
  { name: "Render", category: "tools" },
  { name: "VS Code", category: "tools" },
  { name: "Postman", category: "tools" },
]

const categoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools & Workflow",
}

export function Skills() {
  const grouped = skills.reduce<Record<string, typeof skills>>(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = []
      acc[skill.category].push(skill)
      return acc
    },
    {}
  )

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="section-divider mb-24" />
      <div className="absolute inset-0 glow-center pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[hsl(var(--accent-blue))] tracking-widest uppercase mb-3">
            Tech Stack
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] tracking-tight mb-4">
            Skills & <span className="text-gradient-blue">Technologies</span>
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] max-w-lg mx-auto">
            The tools and technologies I use daily to bring ideas to life.
          </p>
        </div>

        {/* Skill groups */}
        <div className="space-y-12">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-sm font-medium text-[hsl(var(--muted-foreground))] tracking-wider uppercase mb-5">
                {categoryLabels[category]}
              </h3>
              <div className="flex flex-wrap gap-3">
                {items.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium text-[hsl(var(--foreground))] border border-[hsl(var(--foreground)/0.1)] bg-[hsl(var(--foreground)/0.03)] hover:bg-[hsl(var(--foreground)/0.07)] hover:border-[hsl(var(--accent-blue)/0.3)] hover:shadow-[var(--shadow-glow)] transition-all duration-300 cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
