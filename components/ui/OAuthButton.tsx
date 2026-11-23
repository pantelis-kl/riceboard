"use client";
//import server actions
import { signInWithOauth } from "@/actions/auth/actions";
//import hooks
import { useFormStatus } from "react-dom";
//import icons
import { IconType } from "react-icons";
import { Loader2 } from "lucide-react";

type ButtonProps = {
  provider: "google" | "github";
  Icon: IconType;
  label: string;
};

export default function OAuthButton({ provider, Icon, label }: ButtonProps) {
  return (
    <form className="w-full" action={() => signInWithOauth(provider)}>
      <SubmitButton Icon={Icon} label={label} />
    </form>
  );
}

const SubmitButton = ({ Icon, label }: { Icon: IconType; label: string }) => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center justify-center gap-2.5 w-full py-2.5 px-4 rounded-xl border border-(--border-color) bg-(--bg-primary) text-sm font-medium text-(--text-primary) hover:bg-(--bg-surface) active:scale-[0.99] transition-all cursor-pointer"
    >
      {pending ? (
        <Loader2 className="size-4 shrink-0 animate-spin text-(--text-secondary)" />
      ) : (
        <Icon className="size-4 shrink-0" />
      )}
      <span>
        {pending ? `Connecting to ${label}...` : `Continue with ${label}`}
      </span>
    </button>
  );
};
