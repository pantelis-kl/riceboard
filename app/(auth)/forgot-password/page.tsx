"use client";
import { forgotPassword } from "@/actions/auth/actions";
//import components
import Logo from "@/components/ui/Logo";
import SubmitButton from "@/components/ui/SubmitButton";
//import icons
import { AlertCircle, ArrowLeft, Mail } from "lucide-react";
//import link
import Link from "next/link";
import { useActionState } from "react";

export default function ForgotPasswordPage(){

    const [state,formAction]=useActionState(forgotPassword,{errors:{}});

    return (
      <div className="w-full max-w-[500px] flex flex-col gap-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-3">
          <Link
            href="/sign-in"
            className="inline-flex items-center gap-1.5 text-xs text-(--text-secondary) hover:text-(--text-primary) transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to sign in</span>
          </Link>
          <Logo />
        </div>
        <div className="flex flex-col items-center gap-6 w-full">
          <div className="flex flex-col items-center text-center gap-1.5">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-(--text-primary)">
              Forgot password?
            </h1>
            <p className="text-xs sm:text-sm text-(--text-secondary) max-w-[360px]">
              Enter your email and we&apos;ll send you a link to reset your
              password.
            </p>
          </div>
          <form className="flex flex-col gap-4 w-full text-left" noValidate
          action={formAction}
          >
            <div className="flex flex-col gap-1.5 w-full">
            <label
              htmlFor="email"
              className="text-xs font-medium text-(--text-secondary)"
            >
              Email
            </label>
            <div className="relative flex items-center">
              <Mail className="pointer-events-none absolute left-3.5 size-4 text-(--text-secondary)" />
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                 className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-(--bg-primary) text-sm text-(--text-primary) placeholder:text-(--text-secondary)/50 focus:outline-none transition-colors ${
                  state.errors.email
                    ? "border-red-500/60 focus:border-red-500"
                    : "border-(--border-color) focus:border-(--accent-primary)"
                }`}
              />
            </div>
            {state.errors.email && (
              <p
                role="alert"
                className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
              >
                <AlertCircle className="size-3.5 shrink-0" />
                <span>{state.errors.email}</span>
              </p>
            )}
            </div>
            <SubmitButton text="Send reset link" loadingText="Sending link ..."/>
          </form>
        </div>
      </div>
    );
}