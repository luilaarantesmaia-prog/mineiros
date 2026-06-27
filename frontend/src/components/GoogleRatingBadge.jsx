import React from "react";
import { Star } from "lucide-react";

export const GoogleRatingBadge = ({ compact = false, dark = false }) => {
  const base = dark
    ? "bg-white/10 backdrop-blur-md border border-white/20 text-white"
    : "bg-white text-[#6B3A2A] border border-[#6B3A2A]/15";
  return (
    <div
      data-testid="google-rating-badge"
      className={`inline-flex items-center gap-2 rounded-full ${base} px-3 py-1.5 ${compact ? "text-xs" : "text-sm"} font-ui mn-shadow-card`}
    >
      <span className="font-bold tracking-wide">G</span>
      <span className="flex items-center gap-0.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className={`${compact ? "h-3 w-3" : "h-3.5 w-3.5"} fill-[#F4A261] text-[#F4A261]`} />
        ))}
      </span>
      <span className="font-bold">4.9</span>
      <span className={`${dark ? "text-white/70" : "text-[#6B3A2A]/70"}`}>· 659+</span>
    </div>
  );
};
