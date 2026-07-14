import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/Layout";
import { TiltCard } from "@/components/site/TiltCard";
import { Check, Calendar, Sparkles } from "lucide-react";
import service1 from "@/assets/service-1.jpg";
import service2 from "@/assets/service-2.jpg";
import service3 from "@/assets/service-3.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services · Splendora Fashion" },
      { name: "description", content: "Personal styling, virtual beauty makeovers, and wardrobe planning — Splendora's atelier of concierge services." },
      { property: "og:title", content: "Services · Splendora Fashion" },
      { property: "og:description", content: "Personal styling, virtual beauty makeovers, and wardrobe planning." },
    ],
  }),
  component: Services,
});

const services = [
  {
    id: "styling",
    title: "Personal Styling Consultations",
    eyebrow: "Chapter 01",
    description: "A private audience with our couture director. We compose looks that read like biography — engineered around your silhouette, calendar, and constellation.",
    image: service1,
    price: "From $850",
    duration: "90 minutes",
  },
  {
    id: "beauty",
    title: "Virtual Beauty Makeovers",
    eyebrow: "Chapter 02",
    description: "A cinematic beauty session, mirrored through 4K encrypted stream. Formulations, application, and rituals — mapped to your skin's own aurora.",
    image: service2,
    price: "From $420",
    duration: "60 minutes",
  },
  {
    id: "wardrobe",
    title: "Wardrobe Planning",
    eyebrow: "Chapter 03",
    description: "An archival edit of your existing wardrobe with a season-forward capsule strategy. We keep what sings, retire what whispers.",
    image: service3,
    price: "From $1,650",
    duration: "Half day",
  },
];

function Services() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <SiteLayout>
      <section className="relative py-24">
        <div className="container-lux text-center">
          <div className="eyebrow">The Atelier</div>
          <h1 className="mt-4 font-display text-6xl md:text-8xl text-gradient-gold">Concierge Services</h1>
          <p className="mt-6 max-w-xl mx-auto text-muted-foreground">
            Bespoke rituals of transformation, delivered by our couture and beauty directors — anywhere in the world.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-lux relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden sm:block" />

          <div className="space-y-24">
            {services.map((s, i) => (
              <div key={s.id} className={`grid sm:grid-cols-2 gap-10 items-center ${i % 2 ? "sm:[&>*:first-child]:order-2" : ""}`}>
                <TiltCard intensity={5} className="relative aspect-[5/6] overflow-hidden rounded-xl group">
                  <img src={s.image} alt={s.title} loading="lazy" className="size-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 to-transparent" />
                  <div className="absolute top-6 left-6 glass-panel px-3 py-1 rounded-full text-[10px] tracking-[0.3em] uppercase text-gold">
                    {s.eyebrow}
                  </div>
                </TiltCard>

                <div>
                  <div className="eyebrow">{s.eyebrow}</div>
                  <h3 className="mt-3 font-display text-4xl md:text-5xl">{s.title}</h3>
                  <p className="mt-5 text-muted-foreground leading-relaxed">{s.description}</p>

                  <dl className="mt-8 grid grid-cols-2 gap-4">
                    <div className="glass-card rounded-lg p-4">
                      <dt className="eyebrow">Investment</dt>
                      <dd className="mt-1 font-display text-2xl text-gold">{s.price}</dd>
                    </div>
                    <div className="glass-card rounded-lg p-4">
                      <dt className="eyebrow">Duration</dt>
                      <dd className="mt-1 font-display text-2xl text-ivory">{s.duration}</dd>
                    </div>
                  </dl>

                  <button
                    onClick={() => setOpen(open === s.id ? null : s.id)}
                    className="btn-cosmos btn-cosmos-hover mt-8"
                  >
                    <Calendar className="size-4" />
                    {open === s.id ? "Close booking" : "Book this ritual"}
                  </button>

                  {open === s.id && (
                    <BookingPanel serviceTitle={s.title} onClose={() => setOpen(null)} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function BookingPanel({ serviceTitle, onClose }: { serviceTitle: string; onClose: () => void }) {
  const [confirmed, setConfirmed] = useState<{ date: string; time: string } | null>(null);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const times = ["10:00", "12:30", "15:00", "17:30", "20:00"];
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);

  return (
    <div className="mt-6 glass-panel rounded-xl p-6 animate-reveal-up">
      {confirmed ? (
        <div className="text-center py-6">
          <div className="mx-auto size-14 rounded-full bg-gold/15 grid place-items-center animate-glow-pulse">
            <Check className="size-6 text-gold" />
          </div>
          <div className="mt-4 font-display text-2xl text-ivory">Ritual reserved</div>
          <p className="mt-2 text-sm text-muted-foreground">
            {serviceTitle} · {confirmed.date} at {confirmed.time}. A confirmation is en route.
          </p>
          <button onClick={onClose} className="btn-ghost-lux mt-6">Close</button>
        </div>
      ) : (
        <>
          <div className="eyebrow flex items-center gap-2">
            <Sparkles className="size-3" /> Choose your moment
          </div>
          <div className="mt-4">
            <div className="text-xs text-muted-foreground mb-2">Date</div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {days.map((d, i) => {
                const label = `${d} ${20 + i}`;
                return (
                  <button
                    key={label}
                    onClick={() => setDate(label)}
                    className={`py-3 rounded-lg text-xs border transition-all ${
                      date === label
                        ? "bg-gold text-obsidian border-gold shadow-[0_0_20px] shadow-gold/40"
                        : "border-gold/20 text-ivory/80 hover:border-gold/60"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-5">
            <div className="text-xs text-muted-foreground mb-2">Time</div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {times.map((t) => (
                <button
                  key={t}
                  onClick={() => setTime(t)}
                  className={`py-2 rounded-lg text-xs border transition-all ${
                    time === t
                      ? "bg-rose text-obsidian border-rose shadow-[0_0_20px] shadow-rose/40"
                      : "border-gold/20 text-ivory/80 hover:border-gold/60"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button
            disabled={!date || !time}
            onClick={() => date && time && setConfirmed({ date, time })}
            className="btn-cosmos btn-cosmos-hover mt-6 w-full disabled:opacity-40 disabled:pointer-events-none"
          >
            Confirm Reservation
          </button>
        </>
      )}
    </div>
  );
}
