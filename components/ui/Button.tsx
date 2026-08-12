import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: "primary" | "secondary" | "dark";
  children: ReactNode;
};

const variantClasses = {
  primary: "bg-[#183c34] text-[#f5f0e8] hover:bg-[#122d29]",
  secondary:
    "border border-[#d9d3c7] bg-transparent text-[#1a2a27] hover:bg-[#f2efe9]",
  dark: "bg-[#0d1110] text-[#f5f0e8] hover:bg-[#181d1c]",
} as const;

export function Button({ href, variant = "primary", children, className = "", ...props }: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium tracking-[0.08em] uppercase transition-all duration-300 ease-out ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
