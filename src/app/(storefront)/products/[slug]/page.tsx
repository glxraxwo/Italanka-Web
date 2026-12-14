import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readDbCached as readDb } from "@/lib/db";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

// Cached and refreshed in the background (and right after any admin change), so pages open fast.
export const revalidate = 60;

/** Build every product page ahead of time, so it opens instantly. */
export async function generateStaticParams() {
  try {
    const db = await readDb();
    return db.products.filter((p) => p.active).map((item) => ({ slug: item.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const db = await readDb();
    const product = db.products.find((p) => p.slug === slug || p.id === slug);
    if (!product) return { title: "Product Not Found" };

    const title = product.name.en;
    const description = product.shortDescription.en || product.description.en;
    const url = `${SITE_URL}/products/${product.slug}`;
    const images = product.imageUrl ? [{ url: product.imageUrl, alt: title }] : undefined;

    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: {
        type: "website",
        url,
        title: `${title} | ${SITE_NAME}`,
        description,
        images,
      },
    };
  } catch {
    return { title: "Industrial Abrasive Product" };
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const product = db.products.find((p) => p.slug === slug || p.id === slug);

  if (!product) {
    notFound();
  }

  const category = db.categories.find((c) => c.id === product.categoryId);
  const related = db.products
    .filter((p) => p.active && p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, 4);

  const firstSku = product.skus?.[0];
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name.en,
    description: product.shortDescription.en || product.description.en,
    image: product.imageUrl ? [product.imageUrl] : undefined,
    sku: firstSku?.code || product.id,
    brand: {
      "@type": "Brand",
      name: product.brand || SITE_NAME,
    },
    category: category?.name.en,
    offers:
      firstSku && firstSku.unitPrice > 0
        ? {
            "@type": "Offer",
            priceCurrency: db.settings.currencyCode || "EUR",
            price: firstSku.unitPrice,
            availability:
              firstSku.stockBoxes > 0
                ? "https://schema.org/InStock"
                : "https://schema.org/PreOrder",
            url: `${SITE_URL}/products/${product.slug}`,
          }
        : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient
        product={product}
        category={category}
        relatedProducts={related}
        currencySymbol={db.settings.currencySymbol}
      />
    </>
  );
}
