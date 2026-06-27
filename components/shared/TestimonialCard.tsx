import { Star } from "lucide-react";
import type { TestimonialItem } from "@/types";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <blockquote className="flex flex-col h-full bg-white/5 border border-yen-gold/15 rounded-sm p-7 hover:border-yen-gold/30 transition-colors">
      {testimonial.rating && (
        <div className="flex gap-1 mb-4">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="size-3.5 fill-yen-gold text-yen-gold" />
          ))}
        </div>
      )}
      <p className="text-yen-ivory/70 text-sm leading-relaxed italic flex-1 mb-5">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <footer className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-yen-gold/20 flex items-center justify-center flex-shrink-0">
          <span className="text-yen-gold font-display font-bold text-sm">
            {testimonial.author[0]}
          </span>
        </div>
        <div>
          <cite className="not-italic font-semibold text-yen-ivory text-sm block">
            {testimonial.author}
          </cite>
          {testimonial.source && (
            <span className="text-yen-ivory/40 text-xs">{testimonial.source}</span>
          )}
        </div>
      </footer>
    </blockquote>
  );
}
