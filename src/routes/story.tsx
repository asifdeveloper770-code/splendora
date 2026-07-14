import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import story from "@/assets/story.jpg";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Story · Splendora Fashion" },
      { name: "description", content: "The artistic vision of Splendora Fashion — a timeline through couture, beauty, and cosmic style." },
      { property: "og:title", content: "Story · Splendora Fashion" },
      { property: "og:description", content: "The artistic vision behind Splendora Fashion." },
    ],
  }),
  component: Story,
});

const chapters = [
  { year: "2019", title: "The First Sketch", copy: "Founded in a candle-lit atelier in Dubai — a manifesto against sameness. The first line was drawn in gold ink on obsidian velvet." },
  { year: "2021", title: "The Beauty Lab", copy: "We launched Splendora's Beauty Lab: bespoke formulations engineered like couture. Each ritual is composed for a single skin." },
  { year: "2023", title: "Avant-Garde Runway", copy: "Our sculptural couture debuted in Paris — critics called it 'wearable architecture from another planet.'" },
  { year: "2026", title: "The Cosmos of Style", copy: "A digital sanctuary opens. An interactive lookbook, private dispatches, and celestial concierge — all in one obsidian portal." },
];

function Story() {
  return (
    <SiteLayout>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={story} alt="" className="size-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/70 to-background" />
        </div>
        <div className="container-lux text-center">
          <div className="eyebrow">Chronicles</div>
          <h1 className="mt-4 font-display text-6xl md:text-9xl text-gradient-gold">Our Story</h1>
          <p className="mt-6 max-w-2xl mx-auto text-muted-foreground">
            Splendora Fashion is a house built on obsession — with silhouette,
            with light, with the private choreography of dressing.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-lux max-w-4xl">
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
            <div className="space-y-24">
              {chapters.map((c, i) => (
                <div
                  key={c.year}
                  className={`relative grid md:grid-cols-2 gap-8 items-center animate-reveal-up`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className={`${i % 2 ? "md:order-2 md:text-left" : "md:text-right"} pl-12 md:pl-0`}>
                    <div className="font-display text-6xl md:text-8xl text-gradient-gold leading-none">{c.year}</div>
                    <div className="mt-3 font-display text-3xl text-ivory">{c.title}</div>
                  </div>
                  <div className={`${i % 2 ? "md:order-1 md:text-right" : ""} pl-12 md:pl-0`}>
                    <p className="text-muted-foreground leading-relaxed">{c.copy}</p>
                  </div>
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-4 size-3 rounded-full bg-gold shadow-[0_0_20px] shadow-gold" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-lux">
          <div className="glass-panel rounded-2xl p-10 md:p-16 text-center">
            <div className="eyebrow">Manifesto</div>
            <blockquote className="mt-6 font-display text-3xl md:text-5xl leading-tight text-gradient-gold italic">
              "We do not chase trends. We compose atmospheres."
            </blockquote>
            <div className="mt-6 text-sm tracking-[0.32em] uppercase text-muted-foreground">— The Splendora House</div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
