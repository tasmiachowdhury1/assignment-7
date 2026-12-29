import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ChevronRight,
    Home,
    TrendingUp,
    TrendingDown,
    Minus,
    ArrowDownNarrowWide,
    ArrowUpNarrowWide,
    Scale,
    Store,
    CalendarClock,
} from "lucide-react";

const BASE_URL = "https://api.api-store.workers.dev/api/bazardor";

type Market = {
    market: string;
    division: string;
    max: number;
    min: number;
};

type Product = {
    id: string | number;
    nameBn: string;
    image: string;
    category: string;
    categoryNameBn: string;
    today: number;
    yesterday: number;
    unit: string;
    change?: {
        dir: string;
        pct: number;
    } | null;
    markets: Market[];
};

type Props = {
    params: Promise<{ id: string }>;
};

export default async function ProductDetails({ params }: Props) {
    const { id } = await params;

    const response = await fetch(`${BASE_URL}/products/${id}`);

    if (!response.ok) {
        notFound();
    }

    const product: Product = await response.json();
    const today = Number(product.today);
    const yesterday = Number(product.yesterday);
    const difference = today - yesterday;
    const markets = Array.isArray(product.markets)
        ? product.markets
        : [];

    const highestPrice = markets.length
        ? Math.max(...markets.map((market) => Number(market.max)))
        : 0;

    const averagePrice = markets.length
        ? markets.reduce(
              (total, market) =>
                  total +
                  (Number(market.min) + Number(market.max)) / 2,
              0
          ) / markets.length
        : 0;

    const changeDir = product.change?.dir;
    const changePct = Number(product.change?.pct ?? 0);

    return (
        <main className="container-x py-8">
            <nav
                aria-label="ব্রেডক্রাম্ব"
                className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-(--muted)"
            >
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 transition hover:text-(--primary-light)"
                >
                    <Home size={14} />
                    হোম
                </Link>
                <ChevronRight size={14} />
                <Link
                    href={`/category/${product.category}`}
                    className="transition hover:text-(--primary-light)"
                >
                    {product.categoryNameBn}
                </Link>
                <ChevronRight size={14} />
                <span className="font-semibold text-(--foreground)">
                    {product.nameBn}
                </span>
            </nav>

            {/* ── product header ─────────────────────── */}
            <section className="card-soft relative overflow-hidden p-5 sm:p-7">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-(--primary-lighter) blur-2xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-28 left-10 h-56 w-56 rounded-full bg-(--accent-light) blur-2xl"
                />

                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-4">
                        <span className="emoji-tile h-16 w-16 rounded-2xl text-4xl">
                            {product.image}
                        </span>

                        <div className="min-w-0">
                            <span className="badge badge-flat">
                                {product.categoryNameBn}
                            </span>
                            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-(--foreground) sm:text-3xl">
                                {product.nameBn}
                            </h1>
                            <p className="mt-1 text-sm text-(--muted)">
                                প্রতি {product.unit}
                            </p>

                            <p
                                className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold ${
                                    difference > 0
                                        ? "text-(--price-hike)"
                                        : difference < 0
                                            ? "text-(--primary-light)"
                                            : "text-(--muted)"
                                }`}
                            >
                                {difference > 0 ? (
                                    <TrendingUp size={16} />
                                ) : difference < 0 ? (
                                    <TrendingDown size={16} />
                                ) : (
                                    <Minus size={16} />
                                )}
                                {difference > 0
                                    ? `গতকালের তুলনায় আজ দাম বেড়েছে ${difference.toLocaleString("bn-BD")} টাকা`
                                    : difference < 0
                                        ? `গতকালের তুলনায় আজ দাম কমেছে ${Math.abs(difference).toLocaleString("bn-BD")} টাকা`
                                        : "গতকালের তুলনায় আজ দাম অপরিবর্তিত"}
                            </p>
                        </div>
                    </div>

                    <div className="shrink-0 rounded-3xl bg-gradient-to-br from-(--primary) to-(--primary-light) px-6 py-5 text-center text-white shadow-[var(--shadow-md)] sm:min-w-56">
                        <p className="text-xs font-semibold uppercase tracking-wider text-white/75">
                            আজকের দাম
                        </p>

                        <p className="mt-2 text-4xl font-extrabold leading-none">
                            {today.toLocaleString("bn-BD")}
                        </p>

                        <p className="mt-1.5 text-xs text-white/80">
                            টাকা / {product.unit}
                        </p>

                        <div className="mt-3 flex justify-center">
                            {changeDir === "up" ? (
                                <span className="badge bg-white/15 text-white ring-1 ring-white/25">
                                    <TrendingUp
                                        size={13}
                                        strokeWidth={3}
                                    />
                                    {changePct.toLocaleString("bn-BD")}%
                                </span>
                            ) : changeDir === "down" ? (
                                <span className="badge bg-white/15 text-white ring-1 ring-white/25">
                                    <TrendingDown
                                        size={13}
                                        strokeWidth={3}
                                    />
                                    {changePct.toLocaleString("bn-BD")}%
                                </span>
                            ) : (
                                <span className="badge bg-white/15 text-white ring-1 ring-white/25">
                                    <Minus
                                        size={13}
                                        strokeWidth={3}
                                    />
                                    ০.০%
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── summary ────────────────────────────── */}
            <section className="mt-6">
                <h2 className="section-title mb-4">
                    দামের সারসংক্ষেপ
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="card p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-(--muted)">
                                সর্বনিম্ন দাম
                            </p>
                            <span className="rounded-xl bg-(--primary-lighter) p-2 text-(--primary-light)">
                                <ArrowDownNarrowWide size={18} />
                            </span>
                        </div>

                        <p className="mt-3 text-3xl font-extrabold text-(--primary-light)">
                            {yesterday.toLocaleString("bn-BD")}{" "}
                            <span className="text-sm font-semibold text-(--muted)">
                                টাকা
                            </span>
                        </p>

                        <p className="mt-2 flex items-center gap-1.5 text-xs text-(--muted)">
                            <Store size={13} />
                            সবচেয়ে কম দামের বাজার
                        </p>
                    </div>

                    <div className="card p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-(--muted)">
                                সর্বোচ্চ দাম
                            </p>
                            <span className="rounded-xl bg-(--price-hike-light) p-2 text-(--price-hike)">
                                <ArrowUpNarrowWide size={18} />
                            </span>
                        </div>

                        <p className="mt-3 text-3xl font-extrabold text-(--price-hike)">
                            {highestPrice.toLocaleString("bn-BD")}{" "}
                            <span className="text-sm font-semibold text-(--muted)">
                                টাকা
                            </span>
                        </p>

                        <p className="mt-2 flex items-center gap-1.5 text-xs text-(--muted)">
                            <Store size={13} />
                            সবচেয়ে বেশি দামের বাজার
                        </p>
                    </div>

                    <div className="card p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-(--muted)">
                                গড় দাম
                            </p>
                            <span className="rounded-xl bg-(--accent-light) p-2 text-(--accent-dark)">
                                <Scale size={18} />
                            </span>
                        </div>

                        <p className="mt-3 text-3xl font-extrabold text-(--primary)">
                            {Math.round(averagePrice).toLocaleString(
                                "bn-BD"
                            )}{" "}
                            <span className="text-sm font-semibold text-(--muted)">
                                টাকা
                            </span>
                        </p>

                        <p className="mt-2 flex items-center gap-1.5 text-xs text-(--muted)">
                            <CalendarClock size={13} />
                            প্রতি {product.unit}
                        </p>
                    </div>
                </div>
            </section>

            {/* ── market table ───────────────────────── */}
            <section className="mt-8">
                <h2 className="section-title mb-4">
                    বাজারভিত্তিক আজকের দাম
                </h2>

                <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="bg-(--surface-2) text-xs font-bold uppercase tracking-wide text-(--muted)">
                                    <th className="px-4 py-3.5">
                                        বাজার
                                    </th>
                                    <th className="px-4 py-3.5">
                                        বিভাগ
                                    </th>
                                    <th className="px-4 py-3.5 text-right">
                                        সর্বনিম্ন
                                    </th>
                                    <th className="px-4 py-3.5 text-right">
                                        সর্বোচ্চ
                                    </th>
                                    <th className="px-4 py-3.5 text-right">
                                        গড়
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {markets.map((market, index) => (
                                    <tr
                                        key={`${market.market}-${index}`}
                                        className="border-t border-(--border) transition hover:bg-(--surface-2)"
                                    >
                                        <td className="px-4 py-3.5 font-semibold text-(--foreground)">
                                            <span className="flex items-center gap-2">
                                                <span
                                                    aria-hidden="true"
                                                    className="h-1.5 w-1.5 rounded-full bg-(--primary-light)"
                                                />
                                                {market.market}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3.5 text-(--muted)">
                                            {market.division}
                                        </td>

                                        <td className="px-4 py-3.5 text-right font-medium">
                                            {Number(
                                                market.min
                                            ).toLocaleString("bn-BD")}{" "}
                                            <span className="text-xs text-(--muted)">
                                                টাকা
                                            </span>
                                        </td>

                                        <td className="px-4 py-3.5 text-right font-medium">
                                            {Number(
                                                market.max
                                            ).toLocaleString("bn-BD")}{" "}
                                            <span className="text-xs text-(--muted)">
                                                টাকা
                                            </span>
                                        </td>

                                        <td className="px-4 py-3.5 text-right font-bold text-(--primary)">
                                            {Math.round(
                                                (Number(market.min) +
                                                    Number(
                                                        market.max
                                                    )) /
                                                    2
                                            ).toLocaleString("bn-BD")}{" "}
                                            <span className="text-xs font-medium text-(--muted)">
                                                টাকা
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {markets.length === 0 && (
                        <p className="px-4 py-10 text-center text-sm text-(--muted)">
                            কোনো বাজারের তথ্য পাওয়া যায়নি।
                        </p>
                    )}
                </div>

                <p className="mt-4 flex items-center gap-2 text-xs text-(--muted)">
                    <CalendarClock size={14} />
                    সকল দাম সম্ভাব্য — বাজার অবস্থার ওপর নির্ভর
                    করে পরিবর্তিত হতে পারে।
                </p>
            </section>
        </main>
    );
}
