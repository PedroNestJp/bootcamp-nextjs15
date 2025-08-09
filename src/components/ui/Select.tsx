import React from "react";
import styles from "./Select.module.css";

type Option = { label: string; value: string };

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: Option[];
  error?: string;
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ options, error, className, ...props }, ref) => {
    const classes = [
      styles.select,
      error ? styles.selectError : "",
      className ?? "",
    ].join(" ");
    return (
      <div className={styles.wrapper}>
        <select ref={ref} className={classes} {...props}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error ? <span className={styles.errorText}>{error}</span> : null}
      </div>
    );
  }
);
Select.displayName = "Select";
