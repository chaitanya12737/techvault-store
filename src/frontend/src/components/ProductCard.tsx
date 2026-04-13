import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types";
import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { InventoryBadge } from "./InventoryBadge";
import { StarRating } from "./StarRating";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    toast.success(`${product.title} added to cart`, {
      description: "Quantity: 1",
      duration: 3500,
    });
  };

  return (
    <Link
      to="/products/$productId"
      params={{ productId: String(product.id) }}
      data-ocid="product-card"
      className="group flex flex-col rounded-lg bg-card border border-border overflow-hidden transition-smooth hover:border-primary/30 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted/40">
        <img
          src={product.images[0] ?? "/assets/images/placeholder.svg"}
          alt={product.title}
          className="h-full w-full object-cover transition-smooth group-hover:scale-105"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/assets/images/placeholder.svg";
          }}
        />
        {product.inventoryBadge && (
          <div className="absolute top-2 left-2">
            <InventoryBadge type={product.inventoryBadge} size="sm" />
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <span className="text-sm font-display font-semibold text-muted-foreground">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <p className="text-xs text-muted-foreground font-display uppercase tracking-wider">
          {product.category}
        </p>
        <h3 className="text-sm font-display font-semibold text-foreground leading-tight line-clamp-2 min-w-0">
          {product.title}
        </h3>
        <StarRating
          rating={product.rating.average}
          count={product.rating.count}
          size="sm"
        />

        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
          <span className="text-lg font-display font-bold text-foreground">
            $
            {product.price.toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}
          </span>
          <Button
            size="sm"
            variant="default"
            data-ocid="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="gap-1.5 shrink-0"
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart size={14} />
            <span className="hidden sm:inline">Add</span>
          </Button>
        </div>
      </div>
    </Link>
  );
}
