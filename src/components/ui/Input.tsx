import React from "react";
import styles from "./Input.module.css";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ error, className, ...props }, ref) => {
    const classes = [
      styles.input,
      error ? styles.inputError : "",
      className ?? "",
    ].join(" ");
    return (
      <div className={styles.wrapper}>
        <input ref={ref} className={classes} {...props} />
        {error ? <span className={styles.errorText}>{error}</span> : null}
      </div>
    );
  }
);
Input.displayName = "Input";
