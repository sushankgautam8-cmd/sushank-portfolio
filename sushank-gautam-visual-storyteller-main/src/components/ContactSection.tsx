import { useState } from "react";
import { Button } from "@/components/ui/button";

const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1493901311798677685/HyN41_fmZWk-BbwGhfyjcOEoXRPovfjvHmNu0BOgQDUSHGQfMN9TnWgRLuxxsCIec2SR";

export function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    try {
      await fetch(DISCORD_WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [
            {
              title: "📩 New Contact Message",
              color: 0x00ffa3,
              fields: [
                { name: "Name", value: formData.name, inline: true },
                { name: "Email", value: formData.email, inline: true },
                { name: "Message", value: formData.message },
              ],
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });
      setSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch {
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-neon-purple/5 blur-[150px]" />

      <div className="mx-auto max-w-3xl px-6">
        <div className="section-fade mb-16 space-y-4 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neon-mint">Get in Touch</p>
          <h2 className="font-heading text-4xl font-bold md:text-5xl">
            Let's Build Something <span className="gradient-text">Amazing</span>
          </h2>
          <p className="text-muted-foreground">Together.</p>
        </div>

        <form className="glass-card space-y-6 p-8 md:p-12" onSubmit={handleSubmit}>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-neon-mint/50 focus:ring-1 focus:ring-neon-mint/20"
                placeholder="Your name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-border bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-neon-mint/50 focus:ring-1 focus:ring-neon-mint/20"
                placeholder="your@email.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full rounded-lg border border-border bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-neon-mint/50 focus:ring-1 focus:ring-neon-mint/20 resize-none"
              placeholder="Tell me about your project..."
            />
          </div>
          <Button variant="neon" size="lg" className="w-full" disabled={sending}>
            {sent ? "✓ Message Sent!" : sending ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
    </section>
  );
}
