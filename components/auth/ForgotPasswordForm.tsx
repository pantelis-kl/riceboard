"use client";
//import icons
import { MailCheck, Mail, AlertCircle } from "lucide-react";
//import components
import SubmitButton from "../ui/SubmitButton";
//import hooks
import { useActionState } from "react";
//import server actions
import { forgotPassword } from "@/actions/auth/actions";

export default function ForgotPasswordForm({
  urlError,
}: {
  urlError?: string;
}) {
  const [state, formAction] = useActionState(forgotPassword, { errors: {} });
  const activeError =
    state.errors.form ??
    (urlError === "expired" && !state.success
      ? "Your password reset link has expired or is invalid. Please request a new one."
      : undefined);

  return state.success ? (
    <div className="flex flex-col gap-5 w-full">
      <div className="flex flex-col items-center text-center gap-4 pt-2">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-(--accent-primary)/25 bg-(--accent-primary)/10 text-(--accent-primary)">
          <MailCheck className="size-7" />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-(--text-primary)">
            Check your inbox
          </h1>
          <p className="text-sm leading-relaxed text-(--text-secondary)">
            If an account exists for{" "}
            {state.values?.email ? (
              <span className="font-medium text-(--text-primary)">
                {state.values.email}
              </span>
            ) : (
              "that email"
            )}
            , we&apos;ve sent instructions to reset your password.
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 rounded-xl border border-(--accent-primary)/20 bg-(--accent-primary)/5 p-4 text-xs text-(--text-secondary)">
        <div className="font-medium text-(--text-primary)">
          Didn&apos;t receive the email?
        </div>
        <ul className="list-disc pl-4 space-y-1">
          <li>Check your Spam, Junk, or Promotions folder.</li>
          <li>The reset link expires in 1 hour for security.</li>
          <li>Make sure you entered the right email address.</li>
        </ul>
      </div>
    </div>
  ) : (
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
      <form
        className="flex flex-col gap-4 w-full text-left"
        noValidate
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
              defaultValue={state.values?.email}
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
        {activeError && (
          <div
            role="alert"
            className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-400"
          >
            <AlertCircle className="size-4 shrink-0" />
            <span>{activeError}</span>
          </div>
        )}
        <SubmitButton text="Send reset link" loadingText="Sending link ..." />
      </form>
    </div>
  );
}
