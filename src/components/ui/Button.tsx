import React from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "cta";
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  fullWidth?: boolean;
};

export function Button({
  variant = "primary",
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  const cls = [
    styles.base,
    variant === "primary" && styles.primary,
    variant === "secondary" && styles.secondary,
    variant === "cta" && styles.cta,
    fullWidth && styles.fullWidth,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <button className={cls} {...props}>
      {children}
      {variant !== "secondary" ? (
        <span className={styles.arrow} aria-hidden>
          ▸
        </span>
      ) : null}
    </button>
  );
}
