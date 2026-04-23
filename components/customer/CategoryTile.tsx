import Link from "next/link"
import Image from "next/image"

interface CategoryTileProps {
  category: {
    slug: string
    name: string
    description?: string
    banner_url?: string
    icon_url?: string
  }
}

export function CategoryTile({ category }: CategoryTileProps) {
  return (
    <Link
      href={`/${category.slug}`}
      className="group relative bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg hover:border-amber/30 transition-all duration-300"
    >
      {/* Background image or gradient */}
      <div className="aspect-[4/3] relative">
        {category.banner_url ? (
          <img
            src={category.banner_url}
            alt={category.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1a1a2e] to-[#2d2d44] flex items-center justify-center">
            {category.icon_url ? (
              <img src={category.icon_url} alt="" className="w-16 h-16 opacity-50" />
            ) : (
              <span className="text-6xl font-bold text-white/20">
                {category.name.charAt(0)}
              </span>
            )}
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3 className="font-heading text-xl font-semibold text-white mb-1">
            {category.name}
          </h3>
          {category.description && (
            <p className="text-sm text-white/80 line-clamp-2">
              {category.description}
            </p>
          )}
          <span className="inline-flex items-center gap-1 text-amber text-sm font-medium mt-3 group-hover:gap-2 transition-all">
            Explore
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  )
}