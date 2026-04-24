"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Star, ArrowRight, Package, Truck, Shield, MessageCircle, Play, Zap, Award, Heart } from "lucide-react"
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
  icon_url?: string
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
  const [isVisible, setIsVisible] = useState<Set<string>>(new Set())

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length)
  }

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)
  }

  // Intersection observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll("[data-animate]").forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Banner Slider */}
      {banners.length > 0 && (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0f0f1a] via-[#1a1a2e] to-[#2d2d44]">
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 180, 0, 0.15) 0%, transparent 50%),
                               radial-gradient(circle at 80% 50%, rgba(255, 180, 0, 0.1) 0%, transparent 50%)`,
            }} />
            {/* Geometric pattern overlay */}
            <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative container mx-auto px-4">
            <div className="relative min-h-[550px] md:min-h-[650px] flex items-center">
              {banners.map((banner, index) => (
                <div
                  key={banner.id}
                  className={`absolute inset-0 flex items-center transition-all duration-700 ${
                    index === currentBanner
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 translate-x-8"
                  }`}
                  style={{ display: index === currentBanner ? 'flex' : 'none' }}
                >
                  {/* Text Content */}
                  <div className="flex-1 max-w-2xl py-20">
                    <div className="space-y-6">
                      <div
                        className={`transform transition-all duration-700 delay-100 ${
                          index === currentBanner ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                        }`}
                      >
                        <Badge className="bg-amber/20 text-amber border-amber/30 px-4 py-1.5 text-sm font-medium">
                          Premium Quality
                        </Badge>
                      </div>

                      <h1
                        className={`font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight transform transition-all duration-700 delay-200 ${
                          index === currentBanner ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                        }`}
                      >
                        {banner.title}
                      </h1>

                      {banner.subtitle && (
                        <p
                          className={`text-lg md:text-xl text-white/70 max-w-lg transform transition-all duration-700 delay-300 ${
                            index === currentBanner ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                          }`}
                        >
                          {banner.subtitle}
                        </p>
                      )}

                      <div
                        className={`flex flex-wrap gap-4 pt-4 transform transition-all duration-700 delay-500 ${
                          index === currentBanner ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                        }`}
                      >
                        {banner.cta_text && (
                          <Link href={banner.cta_url || "/products"}>
                            <Button size="lg" className="bg-amber hover:bg-amber-dark text-[#1a1a2e] font-semibold px-8 h-12 group">
                              {banner.cta_text}
                              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                          </Link>
                        )}
                        <Link href="/products">
                          <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 h-12">
                            Browse All
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="hidden lg:block w-[45%] relative">
                    <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0f0f1a]" />
                    <img
                      src={banner.image_url}
                      alt={banner.title}
                      className="w-full h-[500px] object-cover rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-500"
                      style={{
                        maskImage: 'linear-gradient(to left, black 70%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to left, black 70%, transparent 100%)'
                      }}
                    />
                    {/* Decorative elements */}
                    <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-amber/20 rounded-full blur-2xl" />
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#1a1a2e]/50 rounded-full blur-2xl" />
                  </div>
                </div>
              ))}

              {/* Slider controls */}
              {banners.length > 1 && (
                <>
                  <button
                    onClick={prevBanner}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <button
                    onClick={nextBanner}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                    {banners.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentBanner(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          index === currentBanner
                            ? "bg-amber w-8"
                            : "bg-white/40 w-3 hover:bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Wave separator */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 50L48 45.3C96 40.7 192 31.3 288 35C384 38.7 480 56 576 61.3C672 66.7 768 60 864 53.3C960 46.7 1056 40 1152 40C1248 40 1344 46.7 1392 50L1440 50V100H0V50Z" fill="white" />
            </svg>
          </div>
        </section>
      )}

      {/* Trust Bar - Compact horizontal strip */}
      <section className="bg-white border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap">
            {[
              { icon: Truck, text: "Pan-India Delivery" },
              { icon: Shield, text: "Quality Guaranteed" },
              { icon: MessageCircle, text: "WhatsApp Support" },
              { icon: Package, text: "No Minimum Order" },
              { icon: Zap, text: "Fast Production" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                <item.icon className="w-4 h-4 text-amber" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section - Grid of Cards */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-amber text-sm font-semibold tracking-wider uppercase">Shop by Category</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-3 mb-4">
              Everything You Need for Your Business
            </h2>
            <p className="text-muted-foreground">
              From visiting cards to marketing materials, we have all your printing needs covered.
            </p>
          </div>

          {/* Category Grid - Bento style layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-fr">
            {categories.slice(0, 6).map((category, index) => (
              <div
                key={category.id}
                id={`category-${index}`}
                data-animate
                className={`transform transition-all duration-700 ${
                  isVisible.has(`category-${index}`) ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CategoryTile category={category} />
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/products">
              <Button variant="outline" size="lg" className="group">
                View All Products
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section - Magazine Style Layout */}
      {featuredProducts.length > 0 && (
        <section className="py-20 md:py-28 bg-gradient-to-b from-[#faf8f5] to-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              {/* Left side - Text content */}
              <div className="lg:w-1/4 lg:sticky lg:top-32">
                <span className="text-amber text-sm font-semibold tracking-wider uppercase">Featured</span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-3 mb-4">
                  Our Most Popular Products
                </h2>
                <p className="text-muted-foreground mb-6">
                  Trusted by thousands of businesses across India for their printing needs.
                </p>
                <Link href="/products">
                  <Button className="bg-[#1a1a2e] hover:bg-[#2d2d44] text-white group">
                    View All Products
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-6 mt-10">
                  <div>
                    <p className="text-3xl font-bold text-[#1a1a2e]">10K+</p>
                    <p className="text-sm text-muted-foreground">Happy Customers</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#1a1a2e]">500+</p>
                    <p className="text-sm text-muted-foreground">Products</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#1a1a2e]">50+</p>
                    <p className="text-sm text-muted-foreground">Cities Served</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#1a1a2e]">4.9</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber text-amber" /> Rating
                    </p>
                  </div>
                </div>
              </div>

              {/* Right side - Product grid */}
              <div className="lg:w-3/4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {featuredProducts.slice(0, 6).map((product, index) => (
                    <div
                      key={product.id}
                      id={`product-${index}`}
                      data-animate
                      className={`transform transition-all duration-700 ${
                        isVisible.has(`product-${index}`) ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                      }`}
                      style={{ transitionDelay: `${index * 100}ms` }}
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
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us - Alternate section with visual flair */}
      <section className="py-20 md:py-28 bg-[#1a1a2e] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-amber text-sm font-semibold tracking-wider uppercase">Why Printkul</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
              The Printkul Advantage
            </h2>
            <p className="text-white/60">
              We make quality printing accessible, affordable, and hassle-free for every business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: Award,
                title: "Premium Quality",
                desc: "We use only the finest materials and latest printing technology to ensure exceptional results."
              },
              {
                icon: Truck,
                title: "Fast Delivery",
                desc: "Standard delivery in 7-14 days across India. Express options available for urgent orders."
              },
              {
                icon: MessageCircle,
                title: "WhatsApp First",
                desc: "Order with a single WhatsApp message. No complicated forms or payment gateways."
              },
              {
                icon: Heart,
                title: "Customer Love",
                desc: "10,000+ happy customers and counting. See our reviews and testimonials."
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-amber/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-7 h-7 text-amber" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals Section - Bold and Eye-catching */}
      {deals.length > 0 && (
        <section className="py-20 md:py-28 bg-gradient-to-br from-amber/5 via-white to-amber/5">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-amber text-sm font-semibold tracking-wider uppercase">Limited Time</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-3 mb-4">
                Hot Deals & Offers
              </h2>
              <p className="text-muted-foreground">
                Don't miss out on these special offers and discounts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {deals.map((deal, index) => (
                <Link
                  key={deal.id}
                  href={deal.product ? `/${deal.product.subcategory?.category?.slug}/${deal.product.subcategory?.slug}/${deal.product.slug}` : "/deals"}
                  className="group relative bg-gradient-to-br from-[#1a1a2e] via-[#2d2d44] to-[#1a1a2e] rounded-2xl overflow-hidden p-8 min-h-[200px] flex items-center"
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <pattern id={`diagonal-${index}`} width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M-1,1 l2,-2 M0,10 l10,-10 M9,11 l2,-2" stroke="white" strokeWidth="0.5" fill="none"/>
                      </pattern>
                      <rect width="100%" height="100%" fill={`url(#diagonal-${index})`} />
                    </svg>
                  </div>

                  <div className="relative flex-1">
                    {deal.badge_text && (
                      <div className="inline-block bg-amber text-[#1a1a2e] text-xs font-bold px-3 py-1 rounded-full mb-4">
                        {deal.badge_text}
                      </div>
                    )}
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-amber transition-colors">
                      {deal.title}
                    </h3>
                    {deal.description && (
                      <p className="text-white/70 text-sm mb-4 line-clamp-2">
                        {deal.description}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-2 text-amber text-sm font-medium group-hover:gap-3 transition-all">
                      Shop Now
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {deal.image_url && (
                    <div className="hidden md:block w-32 h-32 rounded-xl overflow-hidden ml-4 flex-shrink-0">
                      <img
                        src={deal.image_url}
                        alt={deal.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                </Link>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link href="/deals">
                <Button variant="outline" size="lg" className="group">
                  View All Deals
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section - Final push */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative">
          <div className="bg-gradient-to-br from-[#faf8f5] to-white rounded-3xl p-8 md:p-16 text-center border border-border/50 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#1a1a2e]/5 rounded-full blur-3xl" />
            </div>

            <div className="relative">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
                Need Something Custom?
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
                Contact us on WhatsApp and we'll help you find the perfect print solution for your business.
                Quick response, competitive prices, and quality guaranteed.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <Link href="https://wa.me/919876543210?text=Hi%20Printkul!%20I%27d%20like%20to%20inquire%20about%20custom%20printing." target="_blank">
                  <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white px-8 h-14 group">
                    <MessageCircle className="mr-2 w-5 h-5" />
                    Chat on WhatsApp
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="px-8 h-14">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}