"use client";

//import link
import Link from "next/link";
//import icons
import { AlertTriangle, ArrowLeft } from "lucide-react";
//import image
import Image from "next/image";
import errorImage from "@/public/error-image.svg"

export default function Error({
  reset,
}: {
  reset: () => void;
}) {

  return (
    <main className="min-h-dvh flex items-center justify-center px-4 py-12 bg-(--bg-primary)">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">
         <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-4">
          <div className="flex flex-row items-center gap-2">
            <div className="flex size-12 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400">
            <AlertTriangle className="size-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-(--text-primary)">
            Something went wrong
          </h1>
          </div>
          <p className="text-lg text-(--text-secondary) max-w-sm leading-relaxed">
            An unexpected error occurred while loading this page.
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 lg:py-4 rounded-xl bg-(--accent-primary) text-white text-sm lg:text-lg font-medium hover:bg-(--accent-primary)/80 transition-all shadow-sm active:scale-[0.98]"
          >
            <ArrowLeft className="size-4" />
            Back to home
          </Link>
        </div>
        <div className="flex items-center justify-center w-full">
          <Image
            src={errorImage}
            alt="Page not found illustration"
            priority
            className="w-full max-w-md sm:max-w-xl lg:max-w-none h-auto select-none"
          />
        </div>
      </div>
    </main>
  );
}