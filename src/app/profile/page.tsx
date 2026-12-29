"use client";
import React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    LogOut,
    Save,
    UserRound,
    Mail,
    ShieldCheck,
    UserRoundPlus,
} from "lucide-react";
import { authClient, useSession } from "@/app/lib/auth-client";

function Skeleton() {
    return (
        <main className="container-x py-12">
            <div className="mx-auto max-w-2xl space-y-6">
                <div className="space-y-3">
                    <div className="skel h-8 w-48" />
                    <div className="skel h-4 w-64 max-w-full" />
                </div>

                <div className="card flex items-center gap-4 p-5">
                    <div className="skel h-16 w-16 rounded-2xl" />
                    <div className="flex-1 space-y-2">
                        <div className="skel h-5 w-36" />
                        <div className="skel h-4 w-48 max-w-full" />
                    </div>
                    <div className="skel h-10 w-24 rounded-xl" />
                </div>

                <div className="card space-y-5 p-6">
                    <div className="skel h-6 w-20" />
                    <div className="skel h-12 w-full rounded-xl" />
                    <div className="skel h-12 w-full rounded-xl" />
                </div>
            </div>
        </main>
    );
}

export default function ProfilePage() {
    const router = useRouter();
    const { data: session, isPending, error } = useSession();
    const [nameDraft, setNameDraft] = useState<string | null>(null);
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);
    const [signingOut, setSigningOut] = useState(false);

    // fall back to the session name until the user edits the field
    const name = nameDraft ?? session?.user?.name ?? "";

    async function updateProfile(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!name.trim()) {
            setMessage("নাম লিখুন।");
            return;
        }
        setSaving(true);
        setMessage("");
        try {
            const { error } = await authClient.updateUser({
                name: name.trim(),
            });
            if (error) {
                setMessage(
                    error.message || "প্রোফাইল আপডেট করা যায়নি।"
                );
            } else {
                setMessage("প্রোফাইল আপডেট হয়েছে!");
            }
        } catch (err) {
            console.error("Profile update error:", err);
            setMessage("সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        } finally {
            setSaving(false);
        }
    }

    async function handleSignOut() {
        setSigningOut(true);

        try {
            const { error } = await authClient.signOut();

            if (error) {
                setMessage(
                    error.message || "সাইন আউট করা যায়নি।"
                );
                return;
            }

            router.replace("/");
            router.refresh();
        } catch (err) {
            console.error("Sign out error:", err);
            setMessage("সাইন আউট করতে সমস্যা হয়েছে।");
        } finally {
            setSigningOut(false);
        }
    }

    if (isPending) {
        return <Skeleton />;
    }

    if (error) {
        return (
            <main className="container-x py-16 text-center">
                <p className="text-(--muted)">
                    সেশন লোড করা যায়নি। আবার চেষ্টা করুন।
                </p>
            </main>
        );
    }

    if (!session) {
        return (
            <main className="container-x flex min-h-[55vh] flex-col items-center justify-center gap-5 py-16 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-(--primary-lighter) text-(--primary-light)">
                    <UserRoundPlus size={30} />
                </span>
                <h1 className="text-2xl font-extrabold">
                    প্রথমে সাইন ইন করুন
                </h1>
                <p className="max-w-sm text-sm text-(--muted)">
                    প্রোফাইল দেখতে ও নাম আপডেট করতে অ্যাকাউন্টে
                    সাইন ইন করুন।
                </p>
                <button
                    onClick={() => router.push("/sign-in")}
                    className="btn btn-primary"
                >
                    সাইন ইন
                </button>
            </main>
        );
    }

    const user = session.user;
    const initial = (
        user.name || user.email || "U"
    ).charAt(0).toUpperCase();

    return (
        <main className="container-x py-12">
            <div className="mx-auto max-w-2xl">
                <header className="mb-6">
                    <span className="inline-flex items-center gap-2 rounded-full bg-(--primary-lighter) px-4 py-2 text-sm font-semibold text-(--primary)">
                        <UserRound size={15} />
                        অ্যাকাউন্ট
                    </span>
                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight">
                        আমার প্রোফাইল
                    </h1>
                    <p className="mt-1 text-sm text-(--muted)">
                        আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন ও
                        আপডেট করুন।
                    </p>
                </header>

                <section className="card-soft flex flex-wrap items-center gap-4 p-5 sm:p-6">
                    {user.image ? (
                        <img
                            src={user.image}
                            alt="প্রোফাইল"
                            className="h-16 w-16 rounded-2xl object-cover ring-2 ring-(--border)"
                        />
                    ) : (
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-(--primary-light) to-(--primary) text-2xl font-extrabold text-white">
                            {initial}
                        </span>
                    )}

                    <div className="min-w-0 flex-1">
                        <h2 className="truncate text-lg font-bold">
                            {user.name || "ব্যবহারকারী"}
                        </h2>
                        <p className="flex items-center gap-1.5 break-all text-sm text-(--muted)">
                            <Mail size={14} className="shrink-0" />
                            {user.email}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleSignOut}
                        disabled={signingOut}
                        className="btn btn-danger-soft px-4 py-2.5 text-sm"
                    >
                        <LogOut size={16} />
                        {signingOut ? "অপেক্ষা করুন..." : "সাইন আউট"}
                    </button>
                </section>

                <section className="card mt-5 p-5 sm:p-6">
                    <h2 className="flex items-center gap-2 text-lg font-bold">
                        <ShieldCheck
                            size={18}
                            className="text-(--primary-light)"
                        />
                        তথ্য
                    </h2>

                    <form
                        onSubmit={updateProfile}
                        className="mt-5 space-y-4"
                    >
                        <div>
                            <label
                                htmlFor="profile-name"
                                className="field-label"
                            >
                                নাম
                            </label>
                            <input
                                id="profile-name"
                                value={name}
                                onChange={(e) =>
                                    setNameDraft(e.target.value)
                                }
                                required
                                className="field"
                                placeholder="আপনার নাম"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={saving || !name.trim()}
                            className="btn btn-primary w-full"
                        >
                            <Save size={17} />
                            {saving
                                ? "আপডেট হচ্ছে..."
                                : "আপডেট করুন"}
                        </button>
                    </form>

                    {message && (
                        <p
                            role="status"
                            className="mt-4 rounded-xl bg-(--surface-2) px-4 py-3 text-center text-sm font-medium text-(--primary-dark)"
                        >
                            {message}
                        </p>
                    )}
                </section>
            </div>
        </main>
    );
}
