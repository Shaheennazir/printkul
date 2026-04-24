"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Menu, X, Search, User, ChevronDown, Phone, LogOut, LayoutDashboard } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface Category {
  id: string
  slug: string
  name: string
  subcategories?: Subcategory[]
}

interface Subcategory {
  id: string
  slug: string
  name: string
  category_id: string
}

export function Navbar() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function fetchCategories() {
      const { data } = await supabase
        .from("categories")
        .select("*, subcategories(*)")
        .eq("is_active", true)
        .order("sort_order")

      if (data) {
        setCategories(data)
      }
    }

    async function fetchUser() {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUser(user)
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .maybeSingle()
        if (profile?.role === "admin") {
          setIsAdmin(true)
        }
      }
      setIsLoading(false)
    }

    fetchCategories()
    fetchUser()

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white"
      }`}
    >
      {/* Top bar */}
      <div className="border-b border-border/50">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between text-sm">
          <div className="hidden md:flex items-center gap-4 text-muted-foreground">
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              Order via WhatsApp
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Pan-India Delivery</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Quality Guaranteed</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#1a1a2e] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="font-heading text-2xl font-bold text-[#1a1a2e]">
              Printkul
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {categories.slice(0, 6).map((category) => (
              <div
                key={category.id}
                className="relative"
                onMouseEnter={() => setActiveMegaMenu(category.id)}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-[#1a1a2e] hover:text-amber transition-colors">
                  {category.name}
                  <ChevronDown className="w-4 h-4" />
                </button>

                {/* Mega Menu */}
                {activeMegaMenu === category.id && category.subcategories && (
                  <div className="absolute top-full left-0 w-[600px] bg-white shadow-xl rounded-lg border border-border p-6 animate-fade-in">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-[#1a1a2e] mb-3">
                          {category.name}
                        </h3>
                        <ul className="space-y-2">
                          {category.subcategories.map((sub) => (
                            <li key={sub.id}>
                              <Link
                                href={`/${category.slug}/${sub.slug}`}
                                className="text-sm text-muted-foreground hover:text-amber transition-colors"
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-[#faf8f5] rounded-lg p-4">
                        <p className="font-semibold text-[#1a1a2e] mb-2">
                          Popular in {category.name}
                        </p>
                        <p className="text-sm text-muted-foreground mb-3">
                          Explore our range of quality print products
                        </p>
                        <Link
                          href={`/${category.slug}`}
                          className="text-sm font-medium text-amber hover:underline"
                        >
                          View all →
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <Link
              href="/deals"
              className="text-sm font-medium text-amber hover:text-amber-dark transition-colors"
            >
              Deals
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-[#1a1a2e]" />
            </button>

            {/* User Account / Login */}
            {!isLoading && (
              user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger className="p-2 hover:bg-muted rounded-lg transition-colors flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#1a1a2e] rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {user.email?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    </div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-3 py-2">
                      <p className="text-sm font-medium">{user.email}</p>
                      {isAdmin && (
                        <p className="text-xs text-amber">Admin User</p>
                      )}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <Link href="/account" className="flex items-center gap-2 w-full">
                        <User className="w-4 h-4" />
                        My Account
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Link href="/account/orders" className="flex items-center gap-2 w-full">
                        <Phone className="w-4 h-4" />
                        My Orders
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Link href="/admin" className="flex items-center gap-2 text-amber w-full">
                            <LayoutDashboard className="w-4 h-4" />
                            Admin Panel
                          </Link>
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={async () => {
                        await supabase.auth.signOut()
                        window.location.href = "/"
                      }}
                      className="flex items-center gap-2 text-red-600 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link href="/login">
                  <Button variant="outline" size="sm" className="hidden sm:flex">
                    Login
                  </Button>
                </Link>
              )
            )}

            {/* Mobile menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger
                render={(props: React.HTMLAttributes<HTMLButtonElement>) => (
                  <button
                    {...props}
                    className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
                    aria-label="Menu"
                  />
                )}
              >
                <Menu className="w-5 h-5 text-[#1a1a2e]" />
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <div className="flex flex-col gap-6 mt-6">
                  <Link
                    href="/"
                    className="text-lg font-semibold text-[#1a1a2e]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Home
                  </Link>

                  {categories.map((category) => (
                    <div key={category.id}>
                      <Link
                        href={`/${category.slug}`}
                        className="text-lg font-semibold text-[#1a1a2e] mb-2 block"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {category.name}
                      </Link>
                      {category.subcategories && (
                        <ul className="ml-4 space-y-1">
                          {category.subcategories.map((sub) => (
                            <li key={sub.id}>
                              <Link
                                href={`/${category.slug}/${sub.slug}`}
                                className="text-sm text-muted-foreground hover:text-amber"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}

                  <Link
                    href="/deals"
                    className="text-lg font-semibold text-amber"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Deals
                  </Link>
                  <Link
                    href="/about"
                    className="text-lg font-medium text-[#1a1a2e]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    About
                  </Link>
                  <Link
                    href="/contact"
                    className="text-lg font-medium text-[#1a1a2e]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Search bar */}
      {isSearchOpen && (
        <div className="border-t border-border/50 bg-white animate-fade-up">
          <div className="container mx-auto px-4 py-4">
            <form action="/search" method="get" className="flex gap-2">
              <input
                type="search"
                name="q"
                placeholder="Search products..."
                className="flex-1 px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                autoFocus
              />
              <button
                type="submit"
                className="px-6 py-2 bg-[#1a1a2e] text-white rounded-lg hover:bg-[#2d2d44] transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  )
}