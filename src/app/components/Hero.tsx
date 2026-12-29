"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
    CalendarDays,
    ArrowRight,
    Sparkles,
    BadgeCheck,
    LineChart,
} from "lucide-react";

const highlights = [
    {
        icon: BadgeCheck,
        label: "বাজারভিত্তিক সঠিক দাম",
    },
    {
        icon: LineChart,
        label: "গতকালের তুলনা",
    },
    {
        icon: Sparkles,
        label: "প্রতিদিন হালনাগাদ",
    },
];

const Hero = () => {
    const [todaysDate, setTodaysDate] = useState("");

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

    return (
        <section className="container-x mt-8">
            <div className="card relative overflow-hidden">
                {/* decorative glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-(--primary-lighter) blur-3xl opacity-70"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-(--accent-light) blur-3xl opacity-80"
                />

                <div className="relative grid grid-cols-1 items-center gap-10 px-6 py-10 sm:px-8 md:grid-cols-2 md:py-14">
                    <div className="fade-up">
                        <span className="inline-flex min-h-9 items-center gap-2 rounded-full bg-(--primary-lighter) px-4 py-2 text-sm font-semibold text-(--primary) ring-1 ring-(--primary-light)/20">
                            <CalendarDays size={15} />
                            {todaysDate || (
                                <span
                                    className="skel inline-block h-4 w-32 rounded-full"
                                    aria-hidden="true"
                                />
                            )}
                        </span>

                        <h1 className="mt-5 text-3xl font-extrabold leading-[1.2] tracking-tight text-(--foreground) sm:text-5xl">
                            আজকের বাজারের দাম
                            <span className="block text-(--primary-light)">
                                এক নজরে
                            </span>
                        </h1>

                        <p className="mt-5 max-w-lg text-base leading-7 text-(--muted) sm:text-lg">
                            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম —
                            বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক
                            এবং দামের পরিবর্তন এক জায়গায়।
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link href="#products" className="btn btn-primary">
                                সব পণ্য দেখুন
                                <ArrowRight size={18} />
                            </Link>
                            <Link href="/sign-up" className="btn btn-soft">
                                ফ্রি অ্যাকাউন্ট খুলুন
                            </Link>
                        </div>

                        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                            {highlights.map(({ icon: Icon, label }) => (
                                <li
                                    key={label}
                                    className="flex items-center gap-1.5 text-sm font-medium text-(--muted)"
                                >
                                    <Icon
                                        size={16}
                                        className="text-(--primary-light)"
                                    />
                                    {label}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="fade-up-delay relative">
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-8 bottom-2 top-10 rounded-[2.5rem] bg-gradient-to-br from-(--primary-lighter) to-(--accent-light) opacity-70"
                        />
                        <div className="relative mx-auto h-64 w-full max-w-md sm:h-96">
                            <Image
                                src="/bazar-hero.png"
                                alt="বাজারের তাজা পণ্য"
                                fill
                                priority
                                sizes="(max-width: 768px) 90vw, 500px"
                                className="object-contain drop-shadow-xl [animation:floatY_6s_ease-in-out_infinite]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
