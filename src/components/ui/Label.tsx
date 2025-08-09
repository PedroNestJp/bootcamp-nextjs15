import React from "react";
import styles from "./Label.module.css";

type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement> & {
  requiredMark?: boolean;
};

export function Label({
  children,
  requiredMark,
  className,
  ...props
}: LabelProps) {
  return (
    <label className={[styles.label, className ?? ""].join(" ")} {...props}>
      {children}
      {requiredMark ? <span className={styles.required}>*</span> : null}
    </label>
  );
}
