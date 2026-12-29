"use client";

import React, { useState } from "react";
import Link from "next/link";
import { signUp, authClient } from "@/app/lib/auth-client";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    CheckCircle2,
    UserPlus,
    AlertCircle,
} from "lucide-react";

export default function SignUpPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [socialLoading, setSocialLoading] = useState("");

    const onSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        const formData = new FormData(e.currentTarget);

        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const password = String(formData.get("password") ?? "");
        const confirmPassword = String(
            formData.get("confirmPassword") ?? ""
        );

        if (password !== confirmPassword) {
            setError("পাসওয়ার্ড দুটি মিলছে না!");
            return;
        }

        if (password.length < 8) {
            setError(
                "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।"
            );
            return;
        }

        setLoading(true);

        try {
            const { data, error } = await signUp.email({
                name,
                email,
                password,
                callbackURL: "/",
            });

            if (error) {
                setError(
                    error.message ||
                        "অ্যাকাউন্ট তৈরি করা যায়নি।"
                );
                return;
            }

            setSuccess(
                "সাইন-আপ সফল হয়েছে! প্রয়োজনে আপনার ইমেইল যাচাই করুন।"
            );

            console.log("Sign-up successful:", data);
        } catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : "একটি সমস্যা হয়েছে। আবার চেষ্টা করুন।"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setError("");
        setSuccess("");
        setSocialLoading("google");

        await authClient.signIn.social({
            provider: "google",
            callbackURL: "/",
        });
    };

    const handleGithubSignIn = async () => {
        setError("");
        setSuccess("");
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
                className="pointer-events-none absolute -right-28 top-6 h-80 w-80 rounded-full bg-(--primary-lighter) blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-(--accent-light) blur-3xl"
            />

            <div className="relative flex min-h-[75vh] flex-col items-center justify-center px-4 py-14">
                <div className="fade-up mb-6 max-w-md text-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-(--accent-light) px-4 py-2 text-sm font-semibold text-(--accent-dark) ring-1 ring-(--accent)/30">
                        <UserPlus size={15} />
                        সম্পূর্ণ ফ্রি
                    </span>
                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                        অ্যাকাউন্ট তৈরি করুন
                    </h1>
                    <p className="mt-2 text-(--muted)">
                        বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
                    </p>
                </div>

                <form
                    onSubmit={onSubmit}
                    className="fade-up-delay w-full max-w-md space-y-4 rounded-3xl border border-(--border) bg-white p-6 shadow-[var(--shadow-lg)] sm:p-8"
                >
                    <div>
                        <label htmlFor="name" className="field-label">
                            আপনার নাম
                        </label>
                        <div className="relative">
                            <User
                                size={17}
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--muted)"
                            />
                            <input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder="যেমন: রহিম উদ্দিন"
                                required
                                maxLength={100}
                                className="field pl-11"
                            />
                        </div>
                    </div>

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
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                required
                                className="field pl-11"
                            />
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="field-label"
                        >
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
                                type={
                                    showPassword ? "text" : "password"
                                }
                                autoComplete="new-password"
                                placeholder="কমপক্ষে ৮ অক্ষর"
                                minLength={8}
                                required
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

                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="field-label"
                        >
                            পাসওয়ার্ড নিশ্চিত করুন
                        </label>

                        <div className="relative">
                            <Lock
                                size={17}
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--muted)"
                            />
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={
                                    showConfirmPassword
                                        ? "text"
                                        : "password"
                                }
                                autoComplete="new-password"
                                placeholder="আবার লিখুন"
                                minLength={8}
                                required
                                className="field pl-11 pr-12"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        !showConfirmPassword
                                    )
                                }
                                aria-label={
                                    showConfirmPassword
                                        ? "পাসওয়ার্ড লুকান"
                                        : "পাসওয়ার্ড দেখান"
                                }
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-(--muted) transition hover:text-(--primary-light)"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="flex items-start gap-2 rounded-xl bg-(--price-hike-light) px-4 py-3 text-sm font-medium text-(--price-hike)"
                        >
                            <AlertCircle
                                size={17}
                                className="mt-0.5 shrink-0"
                            />
                            {error}
                        </div>
                    )}

                    {success && (
                        <div
                            role="status"
                            className="flex items-start gap-2 rounded-xl bg-(--primary-lighter) px-4 py-3 text-sm font-medium text-(--primary)"
                        >
                            <CheckCircle2
                                size={17}
                                className="mt-0.5 shrink-0"
                            />
                            <span>{success}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full py-3.5"
                    >
                        {loading ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                অ্যাকাউন্ট তৈরি হচ্ছে...
                            </>
                        ) : (
                            "অ্যাকাউন্ট তৈরি করুন"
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
                        অ্যাকাউন্ট আছে?{" "}
                        <Link
                            href="/sign-in"
                            className="font-bold text-(--primary-light) underline-offset-4 hover:underline"
                        >
                            সাইন ইন করুন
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
