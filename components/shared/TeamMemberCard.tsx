import Image from "next/image";
import type { TeamMember } from "@/types";

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <div className="group text-center">
      <div className="relative w-40 h-40 mx-auto mb-4 overflow-hidden rounded-full border-2 border-yen-gold/20 group-hover:border-yen-gold/50 transition-colors">
        <Image
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          fill
          sizes="160px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          unoptimized
        />
      </div>
      <h3 className="font-display font-semibold text-yen-ivory text-lg group-hover:text-yen-gold transition-colors">
        {member.name}
      </h3>
      <p className="text-yen-gold text-xs tracking-[0.15em] uppercase mt-1">
        {member.role}
      </p>
    </div>
  );
}
