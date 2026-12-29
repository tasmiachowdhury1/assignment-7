"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, CalendarDays, LayoutGrid } from "lucide-react";
import AuthMenu from "@/app/components/AuthMenu";

type Category = {
    id: string;
    slug: string;
    nameBn: string;
    icon: string;
};

function Skeleton() {
    return (
        <div
            className="flex items-center gap-2 py-1"
            aria-hidden="true"
        >
            {Array.from({ length: 8 }).map((_, index) => (
                <div
                    key={index}
                    className="skel h-9 w-20 shrink-0 rounded-full"
                />
            ))}
        </div>
    );
}

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [categories, setCategories] = useState<Category[]>([]);
    const [todaysDate, setTodaysDate] = useState("");
    const pathname = usePathname();

    useEffect(() => {
        // defer to avoid a server/client clock mismatch during hydration
        const timer = setTimeout(() => {
            setTodaysDate(
                new Intl.DateTimeFormat("bn-BD", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                }).format(new Date())
            );
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        async function fetchCategories() {
            try {
                const response = await fetch(
                    "https://openapi.programming-hero.com/api/bazardor/categories"
                );
                if (!response.ok) {
                    throw new Error("Failed to fetch categories");
                }
                const data = await response.json();
                setCategories(data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        }
        fetchCategories();
    }, []);

    return (
        <header className="sticky top-0 z-50 border-b border-(--border) bg-white/85 backdrop-blur-lg supports-[backdrop-filter]:bg-white/75">
            <div className="container-x">
                <div className="flex min-h-20 items-center justify-between gap-4">
                    <Link
                        href="/"
                        className="group flex items-center gap-3"
                    >
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-(--primary-lighter) p-2 ring-1 ring-(--border) transition group-hover:ring-(--primary-light)">
                            <Image
                                src="/logo-icon.png"
                                alt=""
                                width={24}
                                height={24}
                            />
                        </span>
                        <span className="leading-tight">
                            <span className="block text-xl font-extrabold tracking-tight text-(--primary)">
                                বাজার দর
                            </span>
                            <span className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-(--muted)">
                                <CalendarDays size={12} />
                                {todaysDate}
                            </span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-2">
                        <AuthMenu />
                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="rounded-xl border border-(--border) p-2.5 text-(--primary) transition hover:bg-(--primary-lighter) sm:hidden"
                            aria-label={
                                menuOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন"
                            }
                            aria-expanded={menuOpen}
                        >
                            {menuOpen ? (
                                <X size={20} />
                            ) : (
                                <Menu size={20} />
                            )}
                        </button>
                    </div>
                </div>

                <div className="border-t border-(--border)">
                    <nav
                        className="no-scrollbar hidden items-center gap-1.5 overflow-x-auto py-2.5 sm:flex"
                        aria-label="পণ্যের ক্যাটাগরি"
                    >
                        {categories.length === 0 ? (
                            <Skeleton />
                        ) : (
                            <>
                                <Link
                                    href="/#products"
                                    data-active={pathname === "/"}
                                    className="nav-pill"
                                >
                                    <LayoutGrid size={15} />
                                    সব পণ্য
                                </Link>
                                {categories.map((category) => (
                                    <Link
                                        key={category.id}
                                        href={
                                            category.slug
                                                ? `/category/${category.slug}`
                                                : "/"
                                        }
                                        data-active={
                                            pathname ===
                                            `/category/${category.slug}`
                                        }
                                        className="nav-pill"
                                    >
                                        <span aria-hidden="true">
                                            {category.icon}
                                        </span>
                                        <span>{category.nameBn}</span>
                                    </Link>
                                ))}
                            </>
                        )}
                    </nav>
                </div>

                {menuOpen && (
                    <div className="fade-up border-t border-(--border) py-3 sm:hidden">
                        <nav
                            className="flex flex-col gap-1"
                            aria-label="পণ্যের ক্যাটাগরি"
                        >
                            <Link
                                href="/#products"
                                onClick={() => setMenuOpen(false)}
                                className="nav-pill"
                            >
                                <LayoutGrid size={16} />
                                সব পণ্য
                            </Link>
                            {categories.map((category) => (
                                <Link
                                    key={category.id}
                                    href={
                                        category.slug
                                            ? `/category/${category.slug}`
                                            : "/"
                                    }
                                    onClick={() => setMenuOpen(false)}
                                    className="nav-pill justify-start"
                                >
                                    <span
                                        className="text-base"
                                        aria-hidden="true"
                                    >
                                        {category.icon}
                                    </span>
                                    <span>{category.nameBn}</span>
                                </Link>
                            ))}
                        </nav>
                        <div className="mt-3 border-t border-(--border) pt-3">
                            <AuthMenu />
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}
