import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Info, Heart } from "lucide-react";

const links = [
    { href: "/", label: "হোম" },
    { href: "/#products", label: "সব পণ্য" },
    { href: "/sign-in", label: "সাইন ইন" },
    { href: "/sign-up", label: "সাইন আপ" },
    { href: "/profile", label: "প্রোফাইল" },
];

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-(--border) bg-white">
            <div className="container-x py-12">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1.2fr]">
                    <div>
                        <Link href="/" className="flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-(--primary-lighter) p-2 ring-1 ring-(--border)">
                                <Image
                                    src="/logo-icon.png"
                                    alt=""
                                    width={24}
                                    height={24}
                                />
                            </span>
                            <span className="text-lg font-extrabold text-(--primary)">
                                বাজার দর
                            </span>
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-6 text-(--muted)">
                            প্রয়োজনীয় পণ্যের দাম এক নজরে — চাল থেকে মাছ,
                            প্রতিদিনের তাজা বাজারদর।
                        </p>
                    </div>

                    <nav aria-label="ফুটার লিংক">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-(--foreground)">
                            দ্রুত লিংক
                        </h2>
                        <ul className="mt-4 space-y-2.5">
                            {links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-(--muted) transition hover:text-(--primary-light)"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-(--foreground)">
                            <Info size={15} className="text-(--accent-dark)" />
                            জানার মতো
                        </h2>
                        <p className="mt-4 text-sm leading-6 text-(--muted)">
                            সকল দাম সম্ভাব্য; বাজার অবস্থার ওপর নির্ভর করে
                            পরিবর্তিত হয়। কেনা-বেচার আগে স্থানীয় বাজারে
                            দাম নিশ্চিত করে নিন।
                        </p>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-(--border) pt-6 text-center text-xs text-(--muted) sm:flex-row sm:text-left">
                    <p>
                        © {new Date().getFullYear()} বাজার দর — সর্বস্বত্ব
                        সংরক্ষিত
                    </p>
                    <p className="flex items-center gap-1">
                        বাংলাদেশের বাজার প্রেমে তৈরি
                        <Heart
                            size={13}
                            className="text-(--price-hike)"
                            fill="currentColor"
                        />
                    </p>
                </div>
            </div>
        </footer>
    );
}
