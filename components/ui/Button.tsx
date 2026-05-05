"use client";

import { motion } from "framer-motion";
import { buttonHover, buttonTap } from "@/lib/animations";

type ButtonVariant = "primary" | "secondary" | "white";
type ButtonSize = "base" | "lg";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  full?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-marrom-chocolate text-white border border-marrom-chocolate hover:bg-marrom-chocolate-dark hover:border-marrom-chocolate-dark",
  secondary:
    "bg-transparent text-marrom-chocolate border border-marrom-chocolate hover:bg-marrom-chocolate hover:text-white",
  white:
    "bg-white text-marrom-chocolate border border-white hover:bg-bege-claro hover:border-bege-claro",
};

const sizeClasses: Record<ButtonSize, string> = {
  base: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  variant = "primary",
  size = "base",
  full = false,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <motion.a
      whileHover={buttonHover}
      whileTap={buttonTap}
      className={[
        "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors duration-300 cursor-pointer no-underline",
        variantClasses[variant],
        sizeClasses[size],
        full ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...(props as React.ComponentProps<typeof motion.a>)}
    >
      {children}
    </motion.a>
  );
}
