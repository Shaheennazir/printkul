import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ProductDetailClient } from "./ProductDetailClient"
import { ChevronRight } from "lucide-react"

export const revalidate = 300

interface ProductPageProps {
  params: Promise<{ category: string; subcategory: string; product: string }>
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { category, subcategory, product: productSlug } = await params
  const supabase = await createClient()

  const { data: product } = await supabase
    .from("products")
    .select("name, seo_title, seo_desc, short_desc, base_price")
    .eq("slug", productSlug)
    .single()

  if (!product) return { title: "Product Not Found" }

  return {
    title: product.seo_title || `${product.name} | Printkul`,
    description: product.seo_desc || `${product.short_desc} Starting at ₹${product.base_price}. Order via WhatsApp — fast delivery across India.`,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { category, subcategory, product: productSlug } = await params
  const supabase = await createClient()

  const { data: product } = await supabase
    .from("products")
    .select(`
      *,
      subcategory:subcategories(*, category:categories(slug, name)),
      variants(*)
    `)
    .eq("slug", productSlug)
    .eq("is_active", true)
    .single()

  if (!product) notFound()

  const { data: siteContentArr } = await supabase
    .from("site_content")
    .select("key, value")
    .in("key", ["whatsapp_number", "delivery_info", "gst_note"])

  const siteContent = siteContentArr || []
  const waNumber = siteContent.find((s: any) => s.key === "whatsapp_number")?.value || "919876543210"
  const deliveryInfo = siteContent.find((s: any) => s.key === "delivery_info")?.value || "7–14 business days, pan-India delivery"
  const gstNote = siteContent.find((s: any) => s.key === "gst_note")?.value || "Prices shown are indicative and exclude GST."

  const { data: relatedProducts } = await supabase
    .from("products")
    .select("*, subcategory:subcategories(*)")
    .eq("subcategory_id", product.subcategory_id)
    .eq("is_active", true)
    .neq("id", product.id)
    .limit(4)

  return (
    <div className="min-h-screen">
      {/* Breadcrumbs */}
      <div className="border-b border-border py-4">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-amber">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href={`/${category}`} className="hover:text-amber">{product.subcategory?.category?.name}</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href={`/${category}/${subcategory}`} className="hover:text-amber">{product.subcategory?.name}</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>
      </div>

      <ProductDetailClient
        product={product}
        waNumber={waNumber}
        deliveryInfo={deliveryInfo}
        gstNote={gstNote}
        relatedProducts={relatedProducts || []}
        categorySlug={category}
        subcategorySlug={subcategory}
      />
    </div>
  )
}