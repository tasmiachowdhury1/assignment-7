"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, UserRound, ChevronDown } from "lucide-react";
import { authClient, useSession } from "@/app/lib/auth-client";

export default function AuthMenu() {
    const router = useRouter();
    const { data: session, isPending } = useSession();
    const [open, setOpen] = useState(false);
    const [signingOut, setSigningOut] = useState(false);

    async function handleSignOut() {
        setSigningOut(true);
        try {
            const { error } = await authClient.signOut();
            if (error) {
                alert(error.message || "সাইন আউট করা যায়নি।");
                return;
            }
            setOpen(false);
            router.replace("/");
            router.refresh();
        } catch (error) {
            console.error("Sign out error:", error);
            alert("সাইন আউট করা যায়নি। আবার চেষ্টা করুন।");
        } finally {
            setSigningOut(false);
        }
    }

    if (isPending) {
        return (
            <div
                className="flex items-center gap-3"
                aria-label="অ্যাকাউন্ট লোড হচ্ছে"
                aria-busy="true"
            >
                <div className="skel h-9 w-9 rounded-full" />
                <div className="skel hidden h-4 w-16 sm:block" />
            </div>
        );
    }

    if (!session) {
        return (
            <div className="flex items-center gap-2">
                <Link
                    href="/sign-in"
                    className="btn btn-ghost px-4 py-2.5 text-sm"
                >
                    সাইন ইন
                </Link>
                <Link
                    href="/sign-up"
                    className="btn btn-primary px-4 py-2.5 text-sm"
                >
                    সাইন আপ
                </Link>
            </div>
        );
    }

    const user = session.user;
    const initial = (
        user.name || user.email || "U"
    ).charAt(0).toUpperCase();

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen((previous) => !previous)}
                aria-expanded={open}
                aria-label="অ্যাকাউন্ট মেনু"
                className="flex items-center gap-2 rounded-full border border-(--border) bg-white py-1.5 pl-1.5 pr-3 transition hover:border-(--border-strong) hover:bg-(--surface-2)"
            >
                {user.image ? (
                    <img
                        src={user.image}
                        alt=""
                        className="h-8 w-8 rounded-full object-cover"
                    />
                ) : (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-(--primary-light) to-(--primary) text-sm font-bold text-white">
                        {initial}
                    </span>
                )}

                <span className="hidden max-w-28 truncate text-sm font-semibold sm:block">
                    {user.name || "ব্যবহারকারী"}
                </span>
                <ChevronDown
                    size={15}
                    className={`text-(--muted) transition-transform ${open ? "rotate-180" : ""}`}
                />
            </button>

            {open && (
                <>
                    <button
                        type="button"
                        aria-label="মেনু বন্ধ করুন"
                        className="fixed inset-0 z-40 cursor-default"
                        onClick={() => setOpen(false)}
                    />

                    <div className="fade-up absolute right-0 z-50 mt-3 w-64 origin-top-right overflow-hidden rounded-2xl border border-(--border) bg-white p-2 shadow-[var(--shadow-lg)]">
                        <div className="flex items-center gap-3 px-2 py-3">
                            {user.image ? (
                                <img
                                    src={user.image}
                                    alt=""
                                    className="h-10 w-10 rounded-full object-cover"
                                />
                            ) : (
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-(--primary-light) to-(--primary) font-bold text-white">
                                    {initial}
                                </span>
                            )}
                            <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-(--foreground)">
                                    {user.name || "ব্যবহারকারী"}
                                </p>
                                <p className="truncate text-xs text-(--muted)">
                                    {user.email}
                                </p>
                            </div>
                        </div>

                        <div className="border-t border-(--border)" />

                        <Link
                            href="/profile"
                            onClick={() => setOpen(false)}
                            className="mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-(--foreground) transition hover:bg-(--primary-lighter) hover:text-(--primary-dark)"
                        >
                            <UserRound size={16} />
                            আমার প্রোফাইল
                        </Link>

                        <button
                            type="button"
                            onClick={handleSignOut}
                            disabled={signingOut}
                            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-(--price-hike) transition hover:bg-(--price-hike-light) disabled:opacity-60"
                        >
                            <LogOut size={16} />
                            {signingOut
                                ? "অপেক্ষা করুন..."
                                : "সাইন আউট"}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
