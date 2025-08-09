"use client";
import React from "react";
import s from "./AnswerPill.module.css";

type Props = {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  rightText?: string;
};

export function AnswerPill({ label, selected, onClick, rightText }: Props) {
  return (
    <button
      className={[s.pill, selected ? s.selected : ""].join(" ")}
      onClick={onClick}
    >
      <span>{label}</span>
      {rightText ? <span className={s.right}>{rightText}</span> : null}
    </button>
  );
}
