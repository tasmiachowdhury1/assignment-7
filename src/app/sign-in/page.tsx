"use client";
import React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, authClient } from "@/app/lib/auth-client";
import { Eye, EyeOff, Mail, Lock, LogIn } from "lucide-react";

export default function SignInPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [socialLoading, setSocialLoading] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setErrorMessage("");
        try {
            const { error } = await signIn.email({
                email,
                password,
                callbackURL: "/",
            });

            if (error) {
                setErrorMessage(error.message || "Sign in failed.");
                return;
            }

            router.push("/");
            router.refresh();
        } catch (error) {
            console.error("Sign in error:", error);
            setErrorMessage("Could not sign in. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    const handleGoogleSignIn = async () => {
        setErrorMessage("");
        setSocialLoading("google");
        await authClient.signIn.social({
            provider: "google",
            callbackURL: "/",
        });
    };

    const handleGithubSignIn = async () => {
        setErrorMessage("");
        setSocialLoading("github");
        await authClient.signIn.social({
            provider: "github",
            callbackURL: "/",
        });
    };

    return (
        <main className="relative overflow-hidden">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-(--primary-lighter) blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-(--accent-light) blur-3xl"
            />

            <div className="relative flex min-h-[75vh] flex-col items-center justify-center px-4 py-14">
                <div className="fade-up mb-6 max-w-md text-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-(--primary-lighter) px-4 py-2 text-sm font-semibold text-(--primary)">
                        <LogIn size={15} />
                        আবার স্বাগতম
                    </span>
                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                        সাইন ইন
                    </h1>
                    <p className="mt-2 text-(--muted)">
                        বিস্তারিত দাম, বাজার তুলনা ও প্রোফাইল দেখতে
                        অ্যাকাউন্টে ঢুকুন।
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="fade-up-delay w-full max-w-md space-y-4 rounded-3xl border border-(--border) bg-white p-6 shadow-[var(--shadow-lg)] sm:p-8"
                >
                    {errorMessage && (
                        <p
                            role="alert"
                            className="rounded-xl bg-(--price-hike-light) px-4 py-3 text-sm font-medium text-(--price-hike)"
                        >
                            {errorMessage}
                        </p>
                    )}

                    <div>
                        <label htmlFor="email" className="field-label">
                            ইমেইল
                        </label>
                        <div className="relative">
                            <Mail
                                size={17}
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--muted)"
                            />
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="field pl-11"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="password" className="field-label">
                            পাসওয়ার্ড
                        </label>
                        <div className="relative">
                            <Lock
                                size={17}
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--muted)"
                            />
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="কমপক্ষে ৮ অক্ষর"
                                minLength={8}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="field pl-11 pr-12"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "পাসওয়ার্ড লুকান"
                                        : "পাসওয়ার্ড দেখান"
                                }
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-(--muted) transition hover:text-(--primary-light)"
                            >
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full py-3.5"
                    >
                        {loading ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                সাইন ইন হচ্ছে...
                            </>
                        ) : (
                            "সাইন ইন"
                        )}
                    </button>

                    <div className="flex items-center gap-3 text-xs font-semibold text-(--muted)">
                        <span className="h-px flex-1 bg-(--border)" />
                        অথবা
                        <span className="h-px flex-1 bg-(--border)" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={handleGoogleSignIn}
                            disabled={loading || !!socialLoading}
                            className="btn btn-outline px-3 py-3 text-sm"
                        >
                            {socialLoading === "google"
                                ? "খুলছে..."
                                : "Google"}
                        </button>
                        <button
                            type="button"
                            onClick={handleGithubSignIn}
                            disabled={loading || !!socialLoading}
                            className="btn btn-outline px-3 py-3 text-sm"
                        >
                            {socialLoading === "github"
                                ? "খুলছে..."
                                : "GitHub"}
                        </button>
                    </div>

                    <p className="text-center text-sm text-(--muted)">
                        অ্যাকাউন্ট নেই?{" "}
                        <Link
                            href="/sign-up"
                            className="font-bold text-(--primary-light) underline-offset-4 hover:underline"
                        >
                            সাইন আপ করুন
                        </Link>
                    </p>
                </form>

                <p className="mt-6 text-sm text-(--muted)">
                    <Link
                        href="/"
                        className="transition hover:text-(--primary-light)"
                    >
                        ← হোম পেজে ফিরে যান
                    </Link>
                </p>
            </div>
        </main>
    );
}
