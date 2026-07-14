import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Splendora Fashion" },
      { name: "description", content: "Reach the Splendora concierge — private appointments, press, and celestial correspondence." },
      { property: "og:title", content: "Contact · Splendora Fashion" },
      { property: "og:description", content: "Reach the Splendora concierge." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <SiteLayout>
      <section className="py-24">
        <div className="container-lux text-center">
          <div className="eyebrow">Private Correspondence</div>
          <h1 className="mt-4 font-display text-6xl md:text-8xl text-gradient-gold">Contact Hub</h1>
          <p className="mt-6 max-w-xl mx-auto text-muted-foreground">
            Whisper into the cosmos. A member of our concierge will answer within one celestial rotation.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-lux grid lg:grid-cols-[1fr_1.2fr] gap-10">
          <aside className="space-y-5">
            <ContactCard
              icon={<Mail className="size-4" />}
              label="Email"
              value="mushthaq.mhd@gmail.com"
              href="mailto:mushthaq.mhd@gmail.com"
            />
            <ContactCard
              icon={<Phone className="size-4" />}
              label="Phone"
              value="+971 55 713 3143"
              href="tel:+971557133143"
            />
            <ContactCard
              icon={<MapPin className="size-4" />}
              label="Atelier"
              value="Dubai · Paris · Milan"
            />

            <div className="glass-panel rounded-xl p-6">
              <div className="eyebrow">Hours</div>
              <ul className="mt-3 space-y-2 text-sm text-ivory/85">
                <li className="flex justify-between"><span>Mon — Fri</span><span className="text-gold">10:00 – 22:00</span></li>
                <li className="flex justify-between"><span>Saturday</span><span className="text-gold">11:00 – 20:00</span></li>
                <li className="flex justify-between"><span>Sunday</span><span className="text-gold">By appointment</span></li>
              </ul>
            </div>
          </aside>

          <div className="glass-panel rounded-xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 size-64 rounded-full opacity-30 blur-3xl"
                 style={{ background: "var(--gradient-rose)" }} />

            {sent ? (
              <div className="relative text-center py-16">
                <div className="mx-auto size-16 rounded-full bg-gold/15 grid place-items-center animate-glow-pulse">
                  <Check className="size-7 text-gold" />
                </div>
                <h3 className="mt-6 font-display text-3xl text-gradient-gold">Message received</h3>
                <p className="mt-3 text-muted-foreground">
                  Your dispatch is now travelling through the cosmos. Expect our reply shortly.
                </p>
                <button onClick={() => setSent(false)} className="btn-ghost-lux mt-8">Send another</button>
              </div>
            ) : (
              <form
                className="relative space-y-8"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="grid sm:grid-cols-2 gap-8">
                  <Field id="name" label="Full Name" />
                  <Field id="email" label="Email Address" type="email" />
                </div>
                <Field id="phone" label="Phone" type="tel" />
                <div className="field-lux">
                  <textarea id="message" placeholder=" " rows={4} required />
                  <label htmlFor="message">Your Message</label>
                </div>
                <button type="submit" className="btn-cosmos btn-cosmos-hover">
                  <Send className="size-4" /> Transmit
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ id, label, type = "text" }: { id: string; label: string; type?: string }) {
  return (
    <div className="field-lux">
      <input id={id} type={type} placeholder=" " required />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <>
      <div className="grid place-items-center size-10 rounded-full bg-gold/10 border border-gold/30 text-gold shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="eyebrow">{label}</div>
        <div className="mt-1 text-ivory truncate">{value}</div>
      </div>
    </>
  );
  const cls = "glass-panel rounded-xl p-5 flex items-center gap-4 transition-all hover:border-gold/40";
  return href ? (
    <a href={href} className={cls}>{inner}</a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
