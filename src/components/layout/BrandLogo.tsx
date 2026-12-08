import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { brandConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  dark?: boolean;
  className?: string;
}

export function BrandLogo({
  href = "/",
  dark = false,
  className,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#14213D] text-white shadow-xs ring-1 ring-white/15 transition-transform group-hover:scale-[1.03]">
        <GraduationCap className="h-5 w-5 text-[#FFB703]" />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-base sm:text-lg font-bold tracking-tight",
            dark ? "text-white" : "text-[#14213D]"
          )}
        >
          {brandConfig.name}
        </span>
        <span
          className={cn(
            "text-[10px] font-medium tracking-wide uppercase",
            dark ? "text-slate-300" : "text-slate-500"
          )}
        >
          Online Learning Platform
        </span>
      </div>
    </Link>
  );
}
