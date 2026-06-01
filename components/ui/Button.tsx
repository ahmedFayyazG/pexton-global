"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "dark";
};

export default function Button({
  className,
  variant = "primary",
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-3 h-12 rounded-lg px-6 text-sm font-semibold " +
    "transition duration-200 ease-out hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#1E88E5]/40 " +
    "disabled:opacity-50 disabled:pointer-events-none";

  const styles = {
    primary: "bg-[#FFC928] text-[#0B3D25] shadow-[0_12px_26px_rgba(255,201,40,0.28)] hover:bg-[#F5B820]",
    secondary: "bg-[#0F5B35] text-white shadow-[0_12px_26px_rgba(15,91,53,0.2)] hover:bg-[#145C38]",
    outline: "border border-[#0F5B35] bg-transparent text-[#0F5B35] hover:bg-[#0F5B35] hover:text-white",
    dark: "bg-[#0B3D25] text-white hover:bg-[#145C38]",
  }[variant];

  return <button className={cn(base, styles, className)} {...props} />;
}
