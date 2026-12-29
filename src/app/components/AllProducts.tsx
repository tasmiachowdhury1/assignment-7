"use client";
import React from "react";
import { useEffect, useState } from "react";
import { PackageOpen, ShoppingBasket } from "lucide-react";
import ProductCard, {
    ProductCardData,
    ProductCardSkeleton,
} from "./ProductCard";

export default function AllProducts() {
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

    return (
        <section id="products" className="container-x mt-14 scroll-mt-32">
            <div className="section-head">
                <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-(--primary-lighter) px-3 py-1.5 text-xs font-bold text-(--primary)">
                        <ShoppingBasket size={14} />
                        সম্পূর্ণ তালিকা
                    </span>
                    <h2 className="section-title mt-3">সব পণ্য</h2>
                    <p className="section-sub">
                        {loading
                            ? "পণ্য লোড হচ্ছে..."
                            : `মোট ${products.length.toLocaleString("bn-BD")}টি পণ্যের আজকের দাম দেখানো হচ্ছে`}
                    </p>
                </div>

                {!loading && (
                    <span className="badge badge-flat hidden sm:inline-flex">
                        <PackageOpen size={14} />
                        {products.length.toLocaleString("bn-BD")}টি পণ্য
                    </span>
                )}
            </div>

            {loading ? (
                <div
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                    aria-label="পণ্য লোড হচ্ছে"
                    aria-busy="true"
                >
                    {Array.from({ length: 8 }).map((_, index) => (
                        <ProductCardSkeleton key={index} />
                    ))}
                </div>
            ) : products.length === 0 ? (
                <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
                    <PackageOpen
                        size={38}
                        className="text-(--border-strong)"
                    />
                    <p className="font-semibold text-(--foreground)">
                        কোনো পণ্য পাওয়া যায়নি।
                    </p>
                    <p className="text-sm text-(--muted)">
                        কিছুক্ষণ পর আবার চেষ্টা করুন।
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map((product) => (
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
