"use client";
//import icons
import { AlertCircle, Lock, LockKeyhole } from "lucide-react";
//import components
import TogglePassword from "../ui/TogglePassword";
import PasswordRequirements from "../ui/PasswordRequirements";
import SubmitButton from "../ui/SubmitButton";
//import hooks
import { useActionState, useState } from "react";
//import server actions
import { resetPassword } from "@/actions/auth/actions";

export default function ResetPasswordForms(){
  
  const [state,formAction]=useActionState(resetPassword,{errors:{}});
  const [open,setOpen]=useState(false);
  const [openConfirm,setOpenConfirm]=useState(false);
  const [passwordText,setPasswordText]=useState("");

    return(
        <div className="flex flex-col items-center gap-6 w-full">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-(--text-primary)">
              Reset your password
            </h1>
            <form
            className="flex flex-col gap-4 w-full text-left"
            noValidate
            action={formAction}
            onReset={()=>setPasswordText("")}
          >
            <div className="flex flex-col gap-1.5 w-full">
              <label htmlFor="password"
              className="text-xs font-medium text-(--text-secondary)">
                New password
              </label>
              <div className="relative flex items-center">
                <Lock className="pointer-events-none absolute left-3.5 size-4 text-(--text-secondary)"/>
                <input
                 id="password"
                  name="password"
                  type={open?"text":"password"}
                  autoComplete="new-password"
                  placeholder="Your new password"
                  onChange={e=>setPasswordText(e.target.value)}
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-(--bg-primary) text-sm text-(--text-primary) placeholder:text-(--text-secondary)/50 focus:outline-none transition-colors
                    ${state.errors.password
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
                className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-(--bg-primary) text-sm text-(--text-primary) placeholder:text-(--text-secondary)/50 focus:outline-none transition-colors
                    ${state.errors.confirm_password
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
            {state.errors.form && (
          <div
            role="alert"
            className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-400"
          >
            <AlertCircle className="size-4 shrink-0" />
            <span>{state.errors.form}</span>
          </div>
        )}
            <PasswordRequirements passwordText={passwordText}/>
            <SubmitButton text="Change password" loadingText="Changing password ..."/>
          </form>
        </div>
    )
}