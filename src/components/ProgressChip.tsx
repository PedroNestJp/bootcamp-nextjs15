import React from "react";
import s from "./ProgressChip.module.css";

export function ProgressChip({ percent }: { percent: number }) {
  return <span className={s.chip}>{percent}% Concluído</span>;
}
