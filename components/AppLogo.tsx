import Image from "next/image";

import { cn } from "@/lib/utils";

type AppLogoProps = {
  className?: string;
  /** `lg` matches patient flows (~40px mark); `sm` matches the admin header. */
  size?: "lg" | "sm";
};

export function AppLogo({ className, size = "lg" }: Readonly<AppLogoProps>) {
  const iconPx = size === "lg" ? 40 : 32;

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <Image
        src="/assets/icons/logo-icon.svg"
        alt=""
        width={iconPx}
        height={iconPx}
        className={cn("shrink-0 object-contain", size === "lg" ? "size-10" : "size-8")}
      />
      <span
        className={cn(
          "font-bold tracking-tight text-white",
          size === "lg" ? "text-24-bold" : "text-[18px] font-bold leading-tight"
        )}
      >
        CareSync
      </span>
    </span>
  );
}
