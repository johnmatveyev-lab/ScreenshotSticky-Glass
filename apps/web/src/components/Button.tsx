"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variants: Record<Variant, string> = {
  primary:
    "bg-[#0F0F0F] text-white border border-[#0F0F0F] shadow-[0_8px_24px_rgba(15,15,15,0.22)] hover:shadow-[0_10px_28px_rgba(15,15,15,0.28)]",
  secondary:
    "glass text-ink border border-black/15 hover:bg-white/55 hover:shadow-[0_12px_32px_rgba(40,50,90,0.14)]",
  ghost:
    "bg-transparent text-ink border border-black/15 hover:bg-white/35",
};

function classes(variant: Variant, className?: string) {
  return [
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/40 focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className ?? "",
  ]
    .join(" ")
    .trim();
}

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    className,
    iconLeft,
    iconRight,
  } = props;

  const content = (
    <>
      {iconLeft}
      <span>{children}</span>
      {iconRight}
    </>
  );

  if ("href" in props && props.href) {
    const { href, external } = props;
    if (external || href.startsWith("http")) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes(variant, className)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <motion.div
        className="inline-flex"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
      >
        <Link href={href} className={classes(variant, className)}>
          {content}
        </Link>
      </motion.div>
    );
  }

  const buttonProps = props as ButtonAsButton;

  return (
    <motion.button
      type={buttonProps.type ?? "button"}
      disabled={buttonProps.disabled}
      onClick={buttonProps.onClick}
      className={classes(variant, className)}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      {content}
    </motion.button>
  );
}
