import { OrbitalWhisper } from "./BrandEcho";
import { VirgoConstellation } from "./VirgoConstellation";

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="section-y relative overflow-hidden"
      aria-labelledby="philosophy-heading"
    >
      {/* Virgo — faint discovery, never competing with the hero mark */}
      <VirgoConstellation
        idPrefix="philosophy-virgo"
        tone="dusk"
        className="pointer-events-none absolute -right-[18%] top-[8%] h-[min(70vw,520px)] w-[min(70vw,520px)] opacity-[0.1] md:-right-[8%] md:top-[12%] md:opacity-[0.12]"
      />

      <OrbitalWhisper className="pointer-events-none absolute -left-8 bottom-[12%] h-28 w-28 text-ink opacity-40 md:left-8 md:h-36 md:w-36" />

      <div className="section-pad relative mx-auto max-w-3xl text-center">
        <div className="section-intro mx-auto">
          <p className="section-label">Philosophy</p>
          <h2
            id="philosophy-heading"
            className="section-heading mt-5 font-serif text-[clamp(2.35rem,5vw,3.85rem)] leading-[1.1]"
          >
            Our Philosophy
          </h2>
        </div>

        <div className="mx-auto max-w-xl space-y-9 text-lg leading-[2] text-ink/60 md:space-y-11 md:text-[1.15rem]">
          <p className="font-serif text-[clamp(1.35rem,2.5vw,1.75rem)] leading-[1.55] text-ink">
            Technology should help people become more human, not less.
          </p>

          <p>
            We believe the most meaningful innovations are those that deepen
            self-awareness, strengthen relationships, and create greater
            understanding between people.
          </p>

          <p>
            Our products are designed to encourage reflection instead of
            distraction, curiosity instead of judgment, and wisdom instead of
            noise.
          </p>

          <p className="pt-4">
            Everything I create is born from lived experience, a deep desire to
            be understood, and a lifelong fascination with the patterns that
            shape who we are and how we relate to one another.
          </p>

          <p>
            Through technology, I bring these patterns into awareness, creating
            opportunities for recognition, understanding and deeper connection.
          </p>

          <p className="font-serif text-[clamp(1.25rem,2.2vw,1.5rem)] leading-[1.55] text-ink">
            triplevirgo is where my curiosity, creativity and love for the human
            experience come together.
          </p>
        </div>
      </div>
    </section>
  );
}
