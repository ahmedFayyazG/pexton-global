"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "dark";
};

export default function Button({
  className,
  variant = "primary",
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center gap-3 h-11 px-5 text-sm font-medium " +
    "transition duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-black/30 " +
    "disabled:opacity-50 disabled:pointer-events-none";

  const styles =
    variant === "primary"
      ? "bg-mg-blue text-white hover:brightness-95"
      : "bg-mg-deep text-white hover:brightness-110";

  return <button className={cn(base, styles, className)} {...props} />;
}
