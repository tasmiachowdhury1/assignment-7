"use client";
import React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { TrendingDown, ArrowUpRight } from "lucide-react";
import ProductCard, {
    ProductCardData,
    ProductCardSkeleton,
} from "./ProductCard";

export default function PriceDecreased() {
    const [products, setProducts] = useState<ProductCardData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch(
                    "https://openapi.programming-hero.com/api/bazardor/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();
                setProducts(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    const topProducts = [...products]
        .filter(
            (product) =>
                product.change?.dir === "down" &&
                Number(product.change.pct)
        )
        .sort(
            (a, b) => Number(a.change?.pct) - Number(b.change?.pct)
        )
        .slice(0, 4);

    return (
        <section className="container-x mt-14">
            <div className="section-head">
                <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-(--primary-lighter) text-(--primary-light) ring-1 ring-(--primary-light)/15">
                        <TrendingDown size={22} strokeWidth={2.5} />
                    </span>
                    <div>
                        <h2 className="section-title">
                            আজ দাম কমেছে
                        </h2>
                        <p className="section-sub">
                            সবচেয়ে বেশি কমা পণ্যগুলো
                        </p>
                    </div>
                </div>

                <Link
                    href="/#products"
                    className="hidden items-center gap-1 text-sm font-semibold text-(--primary-light) transition hover:text-(--primary) sm:inline-flex"
                >
                    সব দেখুন
                    <ArrowUpRight size={16} />
                </Link>
            </div>

            {loading ? (
                <div
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
                    aria-label="পণ্য লোড হচ্ছে"
                    aria-busy="true"
                >
                    {Array.from({ length: 4 }).map((_, index) => (
                        <ProductCardSkeleton key={index} />
                    ))}
                </div>
            ) : topProducts.length === 0 ? (
                <div className="card px-6 py-10 text-center text-sm text-(--muted)">
                    আজ কোনো পণ্যের দাম কমেনি।
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {topProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
