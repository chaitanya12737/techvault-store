import type { InventoryBadgeType } from "@/types";

interface InventoryBadgeProps {
  type: InventoryBadgeType;
  size?: "sm" | "md";
}

const BADGE_CONFIG: Record<
  InventoryBadgeType,
  { label: string; className: string }
> = {
  NewArrival: { label: "New Arrival", className: "badge-new" },
  BestSeller: { label: "Best Seller", className: "badge-bestseller" },
  LowStock: { label: "Low Stock", className: "badge-low" },
};

export function InventoryBadge({ type, size = "sm" }: InventoryBadgeProps) {
  const config = BADGE_CONFIG[type];
  const sizeClass =
    size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1";

  return (
    <span
      data-ocid={`badge-${type.toLowerCase()}`}
      className={`inline-flex items-center rounded-full font-display font-semibold tracking-wide uppercase ${sizeClass} ${config.className}`}
    >
      {config.label}
    </span>
  );
}
