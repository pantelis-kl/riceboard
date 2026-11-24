"use client";
//import link
import Link from "next/link";
//import components
import SubmitButton from "../ui/SubmitButton";
import PasswordRequirements from "../ui/PasswordRequirements";
import TogglePassword from "../ui/TogglePassword";
//import hooks
import { useActionState, useState } from "react";
//import server actions
import { signUp } from "@/actions/auth/actions";
//import icons
import { User, AlertCircle, Mail, LockKeyhole, Lock } from "lucide-react";

export default function SignUpForms({
  confirmError,
}: {
  confirmError?: string;
}) {
  const [state, formAction] = useActionState(signUp, { errors: {} });
  const [open, setOpen] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [passwordText, setPasswordText] = useState<string>("");
  const activeError =
    state.errors.form ??
    (confirmError === "confirm" && !state.success
      ? "Your confirmation link has expired or is invalid. Sign up again to get a new one."
      : undefined);


  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-center text-(--text-primary)">
        Sign Up
      </h1>
      <form
        className="flex flex-col gap-4 w-full text-left"
        noValidate
        action={formAction}
        onReset={() => setPasswordText("")}
      >
        <div className="flex flex-col gap-1.5 w-full">
          <label
            htmlFor="full_name"
            className="text-xs font-medium text-(--text-secondary)"
          >
            Full Name
          </label>
          <div className="relative flex items-center">
            <User className="pointer-events-none absolute left-3.5 size-4 text-(--text-secondary)" />
            <input
              id="full_name"
              name="full_name"
              defaultValue={state.values?.full_name}
              type="text"
              autoComplete="name"
              placeholder="John Doe"
              className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border bg-(--bg-primary) text-sm text-(--text-primary) placeholder:text-(--text-secondary)/50 focus:outline-none transition-colors ${
                state.errors.full_name
                  ? "border-red-500/60 focus:border-red-500"
                  : "border-(--border-color) focus:border-(--accent-primary)"
              }`}
            />
          </div>
          {state.errors.full_name && (
            <p
              role="alert"
              className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
            >
              <AlertCircle className="size-3.5 shrink-0" />
              <span>{state.errors.full_name}</span>
            </p>
          )}
        </div>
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
              defaultValue={state.values?.email}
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
        <div className="flex flex-col gap-1.5 w-full">
          <label
            htmlFor="password"
            className="text-xs font-medium text-(--text-secondary)"
          >
            Password
          </label>
          <div className="relative flex items-center">
            <Lock className="pointer-events-none absolute left-3.5 size-4 text-(--text-secondary)" />
            <input
              id="password"
              name="password"
              type={open ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Your password"
              onChange={(e) => setPasswordText(e.target.value)}
              className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-(--bg-primary) text-sm text-(--text-primary) placeholder:text-(--text-secondary)/50 focus:outline-none transition-colors ${
                state.errors.password
                  ? "border-red-500/60 focus:border-red-500"
                  : "border-(--border-color) focus:border-(--accent-primary)"
              }`}
            />
            <TogglePassword open={open} setOpen={setOpen} />
          </div>
          {state.errors.password && (
            <p
              role="alert"
              className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
            >
              <AlertCircle className="size-3.5 shrink-0" />
              <span>{state.errors.password}</span>
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1.5 w-full">
          <label
            htmlFor="confirm_password"
            className="text-xs font-medium text-(--text-secondary)"
          >
            Confirm Password
          </label>
          <div className="relative flex items-center">
            <LockKeyhole className="pointer-events-none absolute left-3.5 size-4 text-(--text-secondary)" />
            <input
              id="confirm_password"
              name="confirm_password"
              type={openConfirm ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Confirm your password"
              className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-(--bg-primary) text-sm text-(--text-primary) placeholder:text-(--text-secondary)/50 focus:outline-none transition-colors ${
                state.errors.confirm_password
                  ? "border-red-500/60 focus:border-red-500"
                  : "border-(--border-color) focus:border-(--accent-primary)"
              }`}
            />
            <TogglePassword open={openConfirm} setOpen={setOpenConfirm} />
          </div>
          {state.errors.confirm_password && (
            <p
              role="alert"
              className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
            >
              <AlertCircle className="size-3.5 shrink-0" />
              <span>{state.errors.confirm_password}</span>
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
        <PasswordRequirements passwordText={passwordText} />
        <SubmitButton text="Sign Up" loadingText="Creating account ..." />
      </form>
      <p className="text-center text-xs text-(--text-secondary)">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-bold text-(--accent-primary) hover:underline focus-visible:outline-none focus-visible:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
