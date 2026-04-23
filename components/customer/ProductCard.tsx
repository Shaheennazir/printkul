import Link from "next/link"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
  product: {
    id: string
    slug: string
    name: string
    short_desc?: string
    thumbnail_url?: string
    base_price: string
    price_note?: string
    is_featured?: boolean
    category_slug: string
    subcategory_slug: string
  }
  showFeaturedBadge?: boolean
}

export function ProductCard({ product, showFeaturedBadge = true }: ProductCardProps) {
  const href = `/${product.category_slug}/${product.subcategory_slug}/${product.slug}`

  return (
    <Link href={href} className="group">
      <div className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg hover:border-amber/30 transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-square bg-muted overflow-hidden">
          {product.thumbnail_url ? (
            <img
              src={product.thumbnail_url}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#faf8f5] to-[#f5f0e8]">
              <span className="text-4xl text-[#e8e4dc]">P</span>
            </div>
          )}

          {showFeaturedBadge && product.is_featured && (
            <Badge className="absolute top-3 left-3 bg-amber text-white text-xs">
              Featured
            </Badge>
          )}

          {/* Quick view overlay */}
          <div className="absolute inset-0 bg-[#1a1a2e]/0 group-hover:bg-[#1a1a2e]/10 transition-colors" />
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-[#1a1a2e] mb-1 group-hover:text-amber transition-colors line-clamp-1">
            {product.name}
          </h3>

          {product.short_desc && (
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {product.short_desc}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-[#1a1a2e]">
                ₹{product.base_price}
              </span>
              {product.price_note && (
                <span className="text-xs text-muted-foreground ml-1">
                  {product.price_note}
                </span>
              )}
            </div>
            <span className="text-xs font-medium text-amber group-hover:translate-x-1 transition-transform">
              View →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}