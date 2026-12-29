import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type ProductCardData = {
    id: string | number;
    nameBn: string;
    image: string;
    unit: string;
    today: number;
    change?: {
        dir: string;
        pct: number;
    } | null;
};

export function ProductCardSkeleton() {
    return (
        <div
            className="card p-4 sm:p-5"
            aria-hidden="true"
        >
            <div className="flex items-start gap-3">
                <div className="skel h-13 w-13 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1 space-y-2 pt-1">
                    <div className="skel h-4 w-3/4" />
                    <div className="skel h-3 w-1/2" />
                </div>
                <div className="skel h-7 w-7 rounded-full" />
            </div>

            <div className="mt-4 flex items-end justify-between gap-2 border-t border-dashed border-(--border) pt-3">
                <div className="space-y-2">
                    <div className="skel h-3 w-16" />
                    <div className="skel h-5 w-24" />
                </div>
                <div className="skel h-7 w-16 rounded-full" />
            </div>
        </div>
    );
}

function ChangeBadge({ change }: { change?: ProductCardData["change"] }) {
    const dir = change?.dir;
    const pct = Number(change?.pct ?? 0);

    if (dir === "up") {
        return (
            <span className="badge badge-up">
                ▲ {pct.toLocaleString("bn-BD")}%
            </span>
        );
    }

    if (dir === "down") {
        return (
            <span className="badge badge-down">
                ▼ {pct.toLocaleString("bn-BD")}%
            </span>
        );
    }

    return <span className="badge badge-flat">— ০.০%</span>;
}

export default function ProductCard({
    product,
}: {
    product: ProductCardData;
}) {
    return (
        <Link
            href={`/products/${product.id}`}
            className="card card-interactive group block p-4 sm:p-5"
        >
            <div className="flex items-start gap-3">
                <span className="emoji-tile" aria-hidden="true">
                    {product.image}
                </span>

                <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[15px] font-bold leading-snug text-(--foreground)">
                        {product.nameBn}
                    </h3>
                    <p className="mt-1 text-xs text-(--muted)">
                        প্রতি {product.unit}
                    </p>
                </div>

                <span
                    className="rounded-full bg-(--surface-2) p-1.5 text-(--muted) ring-1 ring-(--border) transition group-hover:bg-(--primary-lighter) group-hover:text-(--primary-light) group-hover:ring-transparent"
                    aria-hidden="true"
                >
                    <ArrowUpRight size={15} strokeWidth={2.5} />
                </span>
            </div>

            <div className="mt-4 flex items-end justify-between gap-2 border-t border-dashed border-(--border) pt-3">
                <div>
                    <p className="text-[11px] font-semibold tracking-wide text-(--muted)">
                        আজকের দাম
                    </p>
                    <p className="mt-1 text-lg font-extrabold leading-none text-(--foreground)">
                        ৳{Number(product.today).toLocaleString("bn-BD")}{" "}
                        <span className="text-xs font-medium text-(--muted)">
                            টাকা
                        </span>
                    </p>
                </div>

                <ChangeBadge change={product.change} />
            </div>
        </Link>
    );
}
