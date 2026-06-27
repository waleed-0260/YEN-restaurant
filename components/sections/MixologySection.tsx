import Image from "next/image";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";

const cocktails = [
  { name: "Jasmine Drift", nameCh: "茉莉漂流", description: "Osmanthus-infused gin, lychee liqueur, yuzu, house jasmine cordial" },
  { name: "Red Lantern", nameCh: "紅燈籠", description: "Five-spice bourbon, dried tangerine peel bitters, honey, aromatic smoke" },
  { name: "Dragon's Pearl", nameCh: "龍珠", description: "Aged rum, pu-erh tea syrup, tamarind, fresh lime, chrysanthemum foam" },
  { name: "Golden Pavilion", nameCh: "金閣", description: "Champagne, elderflower, lychee rose water, gold leaf — a YEN signature" },
];

export function MixologySection() {
  return (
    <section className="bg-yen-ivory py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeReveal direction="right">
            <div className="space-y-6">
              <SectionHeading
                label="Mixology Elevated"
                title="Cantonese Craft in Every Glass"
                subtitle="YEN's cocktail program draws its soul from Chinese culinary philosophy — rare botanicals, hand-foraged citrus, aged spirits, and a deep respect for flavour harmony."
                align="left"
              />
              <p className="text-yen-ink/60 text-base leading-relaxed">
                Led by our bar team, each cocktail is conceived as a dish — balanced, intentional,
                and layered with the same thoughtfulness that defines the kitchen. Ingredients like
                osmanthus, pu-erh, chrysanthemum, and dried tangerine peel sit alongside premium
                spirits to create a program that feels unmistakably of this place and this kitchen.
              </p>
              <p className="text-yen-ink/60 text-base leading-relaxed italic">
                &ldquo;Mixology Elevated with Cantonese Craft.&rdquo;
              </p>
              <div className="space-y-4 pt-2">
                {cocktails.map((c) => (
                  <div key={c.name} className="flex items-start gap-4 py-3 border-b border-yen-jade/10">
                    <div className="w-1.5 h-1.5 rounded-full bg-yen-gold mt-2 flex-shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-yen-ink">{c.name}</span>
                        <span className="text-yen-ink/30 text-sm">{c.nameCh}</span>
                      </div>
                      <p className="text-yen-ink/50 text-sm">{c.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeReveal>

          <FadeReveal direction="left" delay={0.15}>
            <div className="relative h-[480px] lg:h-[600px] rounded-sm overflow-hidden">
              <Image
                src="/images/placeholder-portrait.svg"
                alt="YEN cocktail program — Cantonese-inspired mixology"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-br from-yen-ink/30 to-transparent" />
              <div className="absolute top-6 right-6">
                <div className="bg-yen-gold/90 px-4 py-2 rounded-sm">
                  <p className="text-yen-ink font-display font-bold text-sm tracking-wide">
                    Bar Program
                  </p>
                </div>
              </div>
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
