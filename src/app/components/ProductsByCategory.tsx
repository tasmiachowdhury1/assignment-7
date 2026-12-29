"use client";
import React from "react";
import { useEffect, useMemo, useState } from "react";
import {
    ArrowUpDown,
    PackageOpen,
    RotateCw,
    SearchX,
} from "lucide-react";
import ProductCard, {
    ProductCardData,
    ProductCardSkeleton,
} from "./ProductCard";

type Category = {
    id: string | number;
    slug: string;
    nameBn: string;
    icon: string;
};

type Product = ProductCardData & {
    categoryNameBn?: string;
};

type Props = {
    slug: string;
};

const BASE_URL =
    "https://openapi.programming-hero.com/api/bazardor";

type SortOption =
    | "default"
    | "price-low"
    | "price-high"
    | "name";

export default function ProductByCategory({ slug }: Props) {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [sortBy, setSortBy] = useState<SortOption>("default");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadData() {
            setLoading(true);
            setError("");

            try {
                const [productsResponse, categoriesResponse] =
                    await Promise.all([
                        fetch(
                            `${BASE_URL}/products?category=${encodeURIComponent(slug)}`
                        ),
                        fetch(`${BASE_URL}/categories`),
                    ]);

                if (!productsResponse.ok) {
                    throw new Error("পণ্য লোড করা যায়নি");
                }

                if (!categoriesResponse.ok) {
                    throw new Error("ক্যাটাগরি লোড করা যায়নি");
                }

                const productsData = await productsResponse.json();
                const categoriesData =
                    await categoriesResponse.json();

                if (cancelled) return;

                setProducts(
                    Array.isArray(productsData) ? productsData : []
                );

                setCategories(
                    Array.isArray(categoriesData)
                        ? categoriesData
                        : []
                );
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "কিছু একটা সমস্যা হয়েছে"
                    );
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadData();

        return () => {
            cancelled = true;
        };
    }, [slug]);

    const category = categories.find(
        (item) => item.slug === slug
    );

    const sortedProducts = useMemo(() => {
        const result = [...products];

        if (sortBy === "price-low") {
            result.sort(
                (a, b) => Number(a.today) - Number(b.today)
            );
        } else if (sortBy === "price-high") {
            result.sort(
                (a, b) => Number(b.today) - Number(a.today)
            );
        } else if (sortBy === "name") {
            result.sort((a, b) =>
                a.nameBn.localeCompare(b.nameBn, "bn")
            );
        }

        return result;
    }, [products, sortBy]);

    if (loading) {
        return (
            <div className="space-y-4">
                <div className="card flex items-center gap-4 p-5">
                    <div className="skel h-14 w-14 rounded-2xl" />
                    <div className="flex-1 space-y-2">
                        <div className="skel h-6 w-48" />
                        <div className="skel h-4 w-64 max-w-full" />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map(
                        (_, index) => (
                            <ProductCardSkeleton key={index} />
                        )
                    )}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
                <SearchX
                    size={38}
                    className="text-(--price-hike)"
                />
                <p className="font-semibold text-(--foreground)">
                    {error}
                </p>
                <button
                    onClick={() => window.location.reload()}
                    className="btn btn-primary"
                >
                    <RotateCw size={17} />
                    আবার চেষ্টা করুন
                </button>
            </div>
        );
    }

    const categoryName =
        category?.nameBn ??
        products[0]?.categoryNameBn ??
        "পণ্যের ক্যাটাগরি";

    const categoryIcon =
        category?.icon ?? "🛒";

    return (
        <div>
            <section className="card-soft relative overflow-hidden p-5 sm:p-6">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-(--primary-lighter) blur-2xl"
                />

                <div className="relative flex items-center gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white text-4xl ring-1 ring-(--border)">
                        <span aria-hidden="true">
                            {categoryIcon}
                        </span>
                    </span>

                    <div className="min-w-0">
                        <h1 className="text-2xl font-extrabold tracking-tight text-(--foreground) sm:text-3xl">
                            {categoryName}
                        </h1>
                        <p className="mt-1 text-sm text-(--muted)">
                            {products.length.toLocaleString("bn-BD")}
                            টি পণ্যের আজকের দাম ও পরিবর্তন
                        </p>
                    </div>
                </div>
            </section>

            <section className="card mt-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-(--foreground)">
                    <PackageOpen
                        size={16}
                        className="text-(--primary-light)"
                    />
                    মোট{" "}
                    {sortedProducts.length.toLocaleString("bn-BD")}টি
                    পণ্য
                </p>

                <label className="flex items-center gap-2.5">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-(--muted)">
                        <ArrowUpDown size={15} />
                        সাজান
                    </span>

                    <select
                        value={sortBy}
                        onChange={(event) =>
                            setSortBy(
                                event.target.value as SortOption
                            )
                        }
                        className="field w-auto cursor-pointer py-2 text-sm"
                        aria-label="পণ্য সাজান"
                    >
                        <option value="default">ডিফল্ট</option>
                        <option value="price-low">
                            দাম: কম থেকে বেশি
                        </option>
                        <option value="price-high">
                            দাম: বেশি থেকে কম
                        </option>
                        <option value="name">নাম অনুযায়ী</option>
                    </select>
                </label>
            </section>

            <div className="mt-6">
                {sortedProducts.length === 0 ? (
                    <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
                        <SearchX
                            size={38}
                            className="text-(--border-strong)"
                        />
                        <p className="font-semibold text-(--foreground)">
                            এই ক্যাটাগরিতে কোনো পণ্য পাওয়া
                            যায়নি।
                        </p>
                        <p className="text-sm text-(--muted)">
                            অন্য ক্যাটাগরি থেকে দেখে নিন।
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {sortedProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
