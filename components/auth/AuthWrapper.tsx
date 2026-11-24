
"use client";

import { usePathname } from "next/navigation";

export default function AuthWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="w-full flex justify-center">
      {children}
    </div>
  );
}