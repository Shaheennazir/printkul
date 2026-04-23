"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ProductCard } from "@/components/customer/ProductCard"
import { CategoryTile } from "@/components/customer/CategoryTile"

interface Banner {
  id: string
  title: string
  subtitle?: string
  image_url: string
  cta_text?: string
  cta_url?: string
}

interface Category {
  id: string
  slug: string
  name: string
  description?: string
  banner_url?: string
  subcategories?: { id: string; slug: string; name: string }[]
}

interface Product {
  id: string
  slug: string
  name: string
  short_desc?: string
  thumbnail_url?: string
  base_price: string
  price_note?: string
  is_featured?: boolean
  subcategory?: {
    slug: string
    category?: { slug: string }
  }
}

interface Deal {
  id: string
  title: string
  description?: string
  badge_text?: string
  image_url?: string
  product?: Product
}

interface HomePageClientProps {
  categories: Category[]
  featuredProducts: Product[]
  banners: Banner[]
  deals: Deal[]
}

export function HomePageClient({
  categories,
  featuredProducts,
  banners,
  deals,
}: HomePageClientProps) {
  const [currentBanner, setCurrentBanner] = useState(0)

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length)
  }

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner Slider */}
      {banners.length > 0 && (
        <section className="relative bg-[#1a1a2e]">
          <div className="container mx-auto px-4">
            <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-xl">
              {banners.map((banner, index) => (
                <div
                  key={banner.id}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === currentBanner ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={banner.image_url}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/90 via-[#1a1a2e]/60 to-transparent" />

                  <div className="absolute inset-0 flex items-center">
                    <div className="max-w-xl px-8 md:px-16">
                      <h1 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4 animate-fade-up">
                        {banner.title}
                      </h1>
                      {banner.subtitle && (
                        <p className="text-white/80 text-lg mb-6 animate-fade-up stagger-1">
                          {banner.subtitle}
                        </p>
                      )}
                      {banner.cta_text && (
                        <Link href={banner.cta_url || "/products"}>
                          <Button className="bg-amber hover:bg-amber-dark text-white animate-fade-up stagger-2">
                            {banner.cta_text}
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Slider controls */}
              {banners.length > 1 && (
                <>
                  <button
                    onClick={prevBanner}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <button
                    onClick={nextBanner}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {banners.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentBanner(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentBanner ? "bg-amber" : "bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1a1a2e]">
                Shop by Category
              </h2>
              <p className="text-muted-foreground mt-1">
                Find exactly what you need for your business
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-medium text-amber hover:underline hidden sm:block"
            >
              View all products →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((category, index) => (
              <div
                key={category.id}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CategoryTile category={category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-16 md:py-24 bg-[#faf8f5]">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1a1a2e]">
                  Our Most Popular Products
                </h2>
                <p className="text-muted-foreground mt-1">
                  Trusted by thousands of businesses across India
                </p>
              </div>
              <Link
                href="/products"
                className="text-sm font-medium text-amber hover:underline hidden sm:block"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard
                    product={{
                      ...product,
                      category_slug: product.subcategory?.category?.slug || "",
                      subcategory_slug: product.subcategory?.slug || "",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trust Badges */}
      <section className="py-12 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🚚", title: "Pan-India Delivery", desc: "Ship to all cities" },
              { icon: "✓", title: "Quality Guarantee", desc: "Premium materials" },
              { icon: "💬", title: "WhatsApp Support", desc: "Quick responses" },
              { icon: "1", title: "No Minimum", desc: "Order just 1 piece" },
            ].map((badge, index) => (
              <div
                key={index}
                className="text-center animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <h3 className="font-semibold text-[#1a1a2e]">{badge.title}</h3>
                <p className="text-sm text-muted-foreground">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals Section */}
      {deals.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🏷️</span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1a1a2e]">
                  Hot Deals
                </h2>
              </div>
              <Link
                href="/deals"
                className="text-sm font-medium text-amber hover:underline hidden sm:block"
              >
                View all deals →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {deals.map((deal) => (
                <Link
                  key={deal.id}
                  href={deal.product ? `/${deal.product.subcategory?.category?.slug}/${deal.product.subcategory?.slug}/${deal.product.slug}` : "/deals"}
                  className="group relative bg-gradient-to-r from-amber to-amber-dark rounded-xl overflow-hidden"
                >
                  <div className="flex items-center gap-6 p-6 md:p-8">
                    <div className="flex-1">
                      {deal.badge_text && (
                        <Badge className="bg-white text-amber mb-3">
                          {deal.badge_text}
                        </Badge>
                      )}
                      <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-2">
                        {deal.title}
                      </h3>
                      {deal.description && (
                        <p className="text-white/80 text-sm mb-4">
                          {deal.description}
                        </p>
                      )}
                      <span className="inline-flex items-center gap-1 text-white font-medium group-hover:gap-2 transition-all">
                        Shop now
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                    {deal.image_url && (
                      <div className="hidden md:block w-32 h-32 rounded-lg overflow-hidden">
                        <img
                          src={deal.image_url}
                          alt={deal.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mid Banner */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-[#1a1a2e] rounded-xl overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
              <div className="flex-1">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
                  Need something custom?
                </h2>
                <p className="text-white/70 mb-6">
                  Contact us on WhatsApp and we&apos;ll help you find the perfect print solution for your business.
                </p>
                <Link href="/contact">
                  <Button className="bg-amber hover:bg-amber-dark text-white">
                    Get in Touch
                  </Button>
                </Link>
              </div>
              <div className="text-6xl">📦</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}