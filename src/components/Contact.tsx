import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Send, CheckCircle, Mail, MapPin, Clock } from "lucide-react"

const EMAIL = "harshitupadhyay1921@gmail.com"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "success">("idle")

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )

    window.open(`mailto:${EMAIL}?subject=${subject}&body=${body}`, "_self")

    setStatus("success")
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setStatus("idle"), 4000)
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="section-divider mb-24" />
      <div className="absolute inset-0 glow-center pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[hsl(var(--accent-blue))] tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] tracking-tight mb-4">
            Let's <span className="text-gradient-blue">Connect</span>
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] max-w-lg mx-auto">
            Have a project in mind, or just want to say hello? I'd love to hear
            from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[hsl(var(--accent-blue)/0.1)] flex-shrink-0">
                <Mail className="h-4 w-4 text-[hsl(var(--accent-blue))]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[hsl(var(--foreground))] mb-1">
                  Email
                </h4>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                  harshitupadhyay1921@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[hsl(var(--accent-blue)/0.1)] flex-shrink-0">
                <MapPin className="h-4 w-4 text-[hsl(var(--accent-blue))]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[hsl(var(--foreground))] mb-1">
                  Location
                </h4>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                  India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[hsl(var(--accent-blue)/0.1)] flex-shrink-0">
                <Clock className="h-4 w-4 text-[hsl(var(--accent-blue))]" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[hsl(var(--foreground))] mb-1">
                  Availability
                </h4>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                  Open to freelance & internships
                </p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass rounded-2xl p-8 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full h-11 px-4 rounded-lg bg-[hsl(var(--foreground)/0.04)] border border-[hsl(var(--foreground)/0.1)] text-[hsl(var(--foreground))] text-sm placeholder:text-[hsl(var(--muted-foreground)/0.5)] focus:outline-none focus:border-[hsl(var(--accent-blue)/0.5)] focus:ring-1 focus:ring-[hsl(var(--accent-blue)/0.3)] transition-all duration-200"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full h-11 px-4 rounded-lg bg-[hsl(var(--foreground)/0.04)] border border-[hsl(var(--foreground)/0.1)] text-[hsl(var(--foreground))] text-sm placeholder:text-[hsl(var(--muted-foreground)/0.5)] focus:outline-none focus:border-[hsl(var(--accent-blue)/0.5)] focus:ring-1 focus:ring-[hsl(var(--accent-blue)/0.3)] transition-all duration-200"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-[hsl(var(--foreground))] mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, message: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-lg bg-[hsl(var(--foreground)/0.04)] border border-[hsl(var(--foreground)/0.1)] text-[hsl(var(--foreground))] text-sm placeholder:text-[hsl(var(--muted-foreground)/0.5)] focus:outline-none focus:border-[hsl(var(--accent-blue)/0.5)] focus:ring-1 focus:ring-[hsl(var(--accent-blue)/0.3)] transition-all duration-200 resize-none"
                placeholder="Tell me about your project or just say hi..."
              />
            </div>

            <Button
              type="submit"
              variant="glow"
              size="lg"
              className="w-full"
              disabled={status === "success"}
            >
              {status === "success" && (
                <CheckCircle className="mr-2 h-4 w-4" />
              )}
              {status === "idle" && <Send className="mr-2 h-4 w-4" />}
              {status === "success"
                ? "Opening Mail Client..."
                : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
