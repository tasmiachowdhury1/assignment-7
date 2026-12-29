"use client";
import React from "react";
import { useEffect, useState } from "react";
import {
    TrendingUp,
    TrendingDown,
    Minus,
    Pause,
    Play,
} from "lucide-react";

type Product = {
    id: number;
    nameBn: string;
    image: string;
    unit: string;
    today: number;
    change: {
        dir: "up" | "down";
        pct: number;
    };
};

function TickerItem({ item }: { item: Product }) {
    const dir = item.change?.dir;
    const pct = Number(item.change?.pct ?? 0);

    return (
        <span className="flex items-center gap-1.5 text-sm">
            <span aria-hidden="true">{item.image}</span>
            <span className="font-semibold text-(--foreground)">
                {item.nameBn}
            </span>
            <span className="font-bold text-(--primary)">
                {Number(item.today).toLocaleString("bn-BD")} ৳/
                {item.unit}
            </span>
            <span
                className={
                    dir === "up"
                        ? "badge badge-up"
                        : dir === "down"
                            ? "badge badge-down"
                            : "badge badge-flat"
                }
            >
                {dir === "up" ? (
                    <TrendingUp size={13} strokeWidth={3} />
                ) : dir === "down" ? (
                    <TrendingDown size={13} strokeWidth={3} />
                ) : (
                    <Minus size={13} strokeWidth={3} />
                )}
                {pct.toLocaleString("bn-BD")}%
            </span>
        </span>
    );
}

export default function PriceTicker() {
    const [products, setProducts] = useState<Product[]>([]);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch(
                    "https://api.abcz.workers.dev/api/bazardor/products"
                );
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                const data = await response.json();
                setProducts(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        }
        fetchProducts();
    }, []);

    return (
        <div
            className="ticker-shell relative overflow-hidden border-b border-(--border) bg-gradient-to-r from-(--primary-lighter) via-white to-(--accent-light)"
            data-paused={paused ? "true" : "false"}
        >
            <div className="edge-fade overflow-hidden">
                <div className="ticker-track flex min-w-max animate-[ticker_70s_linear_infinite] items-center gap-6 py-2.5 pr-16 hover:[animation-play-state:paused]">
                    {[...products, ...products].map(
                        (item, index) => (
                            <React.Fragment
                                key={`${item.id}-${index}`}
                            >
                                {index > 0 && (
                                    <span
                                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-(--border-strong)"
                                        aria-hidden="true"
                                    />
                                )}
                                <TickerItem item={item} />
                            </React.Fragment>
                        )
                    )}
                </div>
            </div>

            <button
                type="button"
                onClick={() => setPaused((previous) => !previous)}
                aria-pressed={paused}
                aria-label={
                    paused
                        ? "দামের টিকার আবার চালু করুন"
                        : "দামের টিকার থামুন"
                }
                title={paused ? "চালু করুন" : "থামুন"}
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-(--border) bg-white/90 p-1.5 text-(--primary) shadow-sm backdrop-blur transition hover:bg-(--primary-lighter) hover:text-(--primary-dark)"
            >
                {paused ? (
                    <Play size={13} fill="currentColor" />
                ) : (
                    <Pause size={13} fill="currentColor" />
                )}
            </button>
        </div>
    );
}
