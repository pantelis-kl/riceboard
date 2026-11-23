//import icons
import { IconType } from "react-icons";

type ButtonProps = {
  provider: string;
  Icon: IconType;
};

export default function OAuthButton({ provider, Icon }: ButtonProps) {
  return (
    <form className="w-full">
      <button
        type="submit"
        className="flex items-center justify-center gap-2.5 w-full py-2.5 px-4 rounded-xl border border-(--border-color) bg-(--bg-primary) text-sm font-medium text-(--text-primary) hover:bg-(--bg-surface) active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon className="size-4 shrink-0" />
        <span>Continue with {provider}</span>
      </button>
    </form>
  );
}
