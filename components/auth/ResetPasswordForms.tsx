"use client";
//import icons
import { Lock, LockKeyhole } from "lucide-react"
import TogglePassword from "../ui/TogglePassword"
import { useState } from "react";
import PasswordRequirements from "../ui/PasswordRequirements";
import SubmitButton from "../ui/SubmitButton";

export default function ResetPasswordForms(){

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
          >
            <div className="flex flex-col gap-1.5 w-full">
              <label htmlFor="new_password"
              className="text-xs font-medium text-(--text-secondary)">
                New password
              </label>
              <div className="relative flex items-center">
                <Lock className="pointer-events-none absolute left-3.5 size-4 text-(--text-secondary)"/>
                <input
                 id="new_password"
                  name="new_password"
                  type={open?"text":"password"}
                  autoComplete="new-password"
                  placeholder="Your new password"
                  onChange={e=>setPasswordText(e.target.value)}
                  className={`w-full pl-10 pr-10 py-2.5 rounded-xl border bg-(--bg-primary) text-sm text-(--text-primary) placeholder:text-(--text-secondary)/50 focus:outline-none transition-colors
                    border-(--border-color) focus:border-(--accent-primary)`}
                />
                <TogglePassword open={open} setOpen={setOpen} />
              </div>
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
                    border-(--border-color) focus:border-(--accent-primary)`}
                />
                <TogglePassword open={openConfirm} setOpen={setOpenConfirm} />
              </div>
            </div>
            <PasswordRequirements passwordText={passwordText}/>
            <SubmitButton text="Change password" loadingText="Changing password ..."/>
          </form>
        </div>
    )
}