import Image from "next/image";
import { cn } from "@/lib/utils";
import type { TeamMember } from "@/types";

interface ChefProfileCardProps {
  chef: TeamMember;
  featured?: boolean;
  className?: string;
}

export function ChefProfileCard({ chef, featured = false, className }: ChefProfileCardProps) {
  return (
    <div
      className={cn(
        "group",
        featured ? "flex flex-col lg:flex-row gap-8 lg:gap-16 items-center" : "text-center",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden flex-shrink-0",
          featured ? "w-full lg:w-96 h-[480px] lg:h-[560px]" : "w-64 h-80 mx-auto",
          "rounded-sm border border-yen-gold/20"
        )}
      >
        <Image
          src={chef.image}
          alt={`${chef.name} — ${chef.role}`}
          fill
          sizes={featured ? "(max-width: 1024px) 100vw, 384px" : "256px"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-yen-ink/80 via-transparent to-transparent" />
        {featured && (
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="yen-gold-line mb-3" />
          </div>
        )}
      </div>
      <div className={cn("flex-1", !featured && "mt-6")}>
        <p className="text-yen-gold text-xs tracking-[0.2em] uppercase font-semibold mb-2">
          {chef.role}
        </p>
        <h3 className={cn("font-display font-bold text-yen-ivory mb-4", featured ? "text-3xl sm:text-4xl" : "text-xl")}>
          {chef.name}
        </h3>
        {chef.bio && (
          <p className={cn("text-yen-ivory/60 leading-relaxed", featured ? "text-base" : "text-sm")}>
            {chef.bio}
          </p>
        )}
      </div>
    </div>
  );
}
