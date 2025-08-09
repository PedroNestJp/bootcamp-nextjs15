import React from "react";
import s from "./SectionHeader.module.css";

type Props = {
  heading: string;
  subtitle?: string;
  stepText?: string;
  rightChip?: React.ReactNode;
};

export function SectionHeader({
  heading,
  subtitle,
  stepText,
  rightChip,
}: Props) {
  return (
    <header className={s.header}>
      <div className={s.top}>
        <span className={s.kicker}>Diagnóstico Micro e Pequenas Empresas</span>
        <span className={s.step}>{stepText}</span>
      </div>
      <div className={s.rule} />
      <div className={s.main}>
        <h1 className={s.h1}>{heading}</h1>
        {subtitle ? <p className={s.sub}>{subtitle}</p> : null}
        {rightChip ? <div className={s.right}>{rightChip}</div> : null}
      </div>
    </header>
  );
}
