import React from "react";
import Link from "next/link";
import { Compass, Home, SearchX } from "lucide-react";

const NotFound = () => {
    return (
        <main className="container-x flex min-h-[70vh] items-center justify-center py-16">
            <div className="fade-up relative w-full max-w-lg overflow-hidden rounded-3xl border border-(--border) bg-white p-8 text-center shadow-[var(--shadow-lg)] sm:p-10">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-(--primary-lighter) blur-2xl"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -left-14 h-44 w-44 rounded-full bg-(--accent-light) blur-2xl"
                />

                <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full bg-(--price-hike-light) px-4 py-2 text-sm font-bold text-(--price-hike)">
                        <SearchX size={15} />
                        404 Error
                    </span>

                    <div className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-(--primary-lighter) text-(--primary-light)">
                        <Compass size={38} strokeWidth={2} />
                    </div>

                    <h1 className="mt-5 text-3xl font-extrabold tracking-tight">
                        পেজটি পাওয়া যায়নি
                    </h1>
                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-(--muted)">
                        আপনি যে পেজটি খুঁজছেন তা সরিয়ে ফেলা
                        হয়েছে, নাম পরিবর্তন করা হয়েছে অথবা
                        সাময়িকভাবে অনুপলব্ধ।
                    </p>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                        <Link href="/" className="btn btn-primary">
                            <Home size={17} />
                            হোম পেজে যান
                        </Link>
                        <Link href="/#products" className="btn btn-outline">
                            সব পণ্য দেখুন
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default NotFound;
