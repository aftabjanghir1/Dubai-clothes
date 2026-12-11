import { ExternalLink, Star } from "lucide-react";
import { MAPS_VIEW_URL, STORE } from "@/src/lib/store-info";

const themes = [
  { title: "Wide product variety", text: "Customers mention the range of shoes and clothing available in one shop." },
  { title: "Reasonable pricing", text: "Prices are commonly described as reasonable for the quality on offer." },
  { title: "Helpful customer service", text: "The shop team is noted for being helpful when choosing products." },
];

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="rounded-3xl bg-cobalt-soft p-7">
          <p className="font-display text-6xl font-bold text-cobalt">
            {STORE.googleRating}
            <Star className="ml-2 inline h-9 w-9 -translate-y-1 fill-marigold text-marigold" aria-label="stars" />
          </p>
          <p className="mt-2 text-lg font-semibold text-ink">Google rating</p>
          <p className="text-ink/70">{STORE.reviewCountLabel} customer reviews on Google Maps</p>
          <a
            href={MAPS_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-dark"
          >
            Read reviews on Google <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">What customers say</h2>
          <p className="mt-2 text-ink/70">General themes from the shop&apos;s Google listing.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {themes.map((t) => (
              <li key={t.title} className="rounded-2xl border border-ink/10 bg-white p-5">
                <div className="flex gap-0.5 text-marigold" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <h3 className="mt-3 font-semibold text-ink">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
