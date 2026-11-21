import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MailCheck } from "lucide-react";
import Logo from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Confirm your email | Riceboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ConfirmEmailPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-(--bg-primary) px-4 py-12">
      <div className="w-full max-w-[500px] flex flex-col gap-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-3">
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-1.5 text-xs text-(--text-secondary) hover:text-(--text-primary) transition-colors w-fit"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to sign up</span>
          </Link>
          <Logo />
        </div>
        <div className="flex flex-col items-center text-center gap-4 pt-2">
          <div className="flex size-14 items-center justify-center rounded-2xl border border-(--accent-primary)/25 bg-(--accent-primary)/10 text-(--accent-primary)">
            <MailCheck className="size-7" />
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-(--text-primary)">
              Check your inbox
            </h1>
            <p className="text-sm leading-relaxed text-(--text-secondary)">
              We&apos;ve sent a confirmation link to your email address. Click the link inside to activate your workspace.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2.5 rounded-xl border border-(--accent-primary)/20 bg-(--accent-primary)/5 p-4 text-xs text-(--text-secondary)">
          <div className="flex items-center gap-1.5 font-medium text-(--text-primary)">
            <span>Didn&apos;t receive the email?</span>
          </div>
          <ul className="list-disc pl-4 space-y-1">
            <li>Check your Spam, Junk, or Promotions folder.</li>
            <li>Make sure you entered your email address correctly.</li>
            <li>
              Already have an account? Try{" "}
              <Link
                href="/sign-in"
                className="font-semibold text-(--accent-primary) hover:underline"
              >
                signing in
              </Link>{" "}
              instead.
            </li>
          </ul>
        </div>
          <p className="text-center text-xs text-(--text-secondary)">
            Wrong email address?{"  "}
            <Link
              href="/sign-up"
              className="font-bold text-(--accent-primary) hover:underline"
            >
              Try signing up again
            </Link>
          </p>
      </div>
    </main>
  );
}