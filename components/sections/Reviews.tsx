import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Icons";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { business, reviews } from "@/data/business";

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-sand/60 py-24 md:py-36" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Google reviews</p>
            <h2 id="reviews-title" className="display mt-5 text-[clamp(2.6rem,5vw,4.4rem)] text-midnight">
              In our clients&rsquo; <em className="text-rose">words</em>
            </h2>
            <div className="mt-10 flex items-end gap-4">
              <span className="display text-[5.5rem] leading-[0.8] text-midnight">{business.google.rating.toFixed(1)}</span>
              <div className="pb-1">
                <Stars value={business.google.rating} className="h-5 w-5" />
                <p className="mt-1.5 text-sm text-muted">Based on {business.google.reviewCount} Google reviews</p>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              A selection of five-star reviews, quoted word for word from Google. Read every review, good and bad, on our Google profile.
            </p>
            <TrackedLink href={business.google.reviewsUrl} external event="reviews_click" location="reviews:view-all" className="btn btn-primary mt-8">
              View all Google reviews
            </TrackedLink>
          </Reveal>

          <div className="columns-1 gap-5 md:columns-2 [&>*]:mb-5">
            {reviews.map((r, i) => (
              <Reveal key={r.author + i} delay={(i % 2) * 0.1} className="break-inside-avoid">
                <figure className="relative rounded-[26px] border border-midnight/8 bg-porcelain p-7 shadow-[0_30px_60px_-45px_rgba(20,28,58,.5)] md:p-8">
                  <Quote className="h-7 w-7 text-champagne" strokeWidth={1.4} aria-hidden />
                  <Stars value={r.rating} className="mt-5 h-4 w-4" />
                  <blockquote className="mt-4 text-[1.02rem] leading-relaxed text-ink/85">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-6 flex items-center justify-between border-t border-midnight/8 pt-5 text-sm">
                    <span className="font-semibold text-midnight">{r.author}</span>
                    <span className="text-muted">Google · {r.when}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
