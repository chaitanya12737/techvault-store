import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
}

export function StarRating({
  rating,
  count,
  size = "sm",
  showCount = true,
}: StarRatingProps) {
  const starSize = size === "sm" ? 12 : size === "md" ? 16 : 20;
  const textClass =
    size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base";

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((starNum) => {
          const i = starNum - 1;
          const filled = i < Math.floor(rating);
          const partial = !filled && i < rating;
          return (
            <span key={starNum} className="relative inline-block">
              <Star
                size={starSize}
                className="text-muted-foreground/30"
                fill="currentColor"
              />
              {(filled || partial) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: filled ? "100%" : `${(rating % 1) * 100}%` }}
                >
                  <Star
                    size={starSize}
                    className="text-[oklch(0.70_0.18_80)]"
                    fill="currentColor"
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
      <span className={`font-mono font-medium text-foreground/80 ${textClass}`}>
        {rating.toFixed(1)}
      </span>
      {showCount && count !== undefined && (
        <span className={`text-muted-foreground ${textClass}`}>
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
}
