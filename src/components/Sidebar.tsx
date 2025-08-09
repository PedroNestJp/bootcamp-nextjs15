"use client";
import React from "react";
import s from "./Sidebar.module.css";

export type SidebarItem = {
  id: string;
  label: string;
  desc?: string;
  status?: "active" | "done" | "idle";
  icon?: React.ReactNode;
};

type Props = {
  items: SidebarItem[];
  current: string;
  onSelect: (id: string) => void;
  logoSrc?: string; // opcional. ex: "/logo-gobeesiness.svg"
};

export function Sidebar({ items, current, onSelect, logoSrc }: Props) {
  return (
    <aside className={s.aside}>
      <div className={s.header}>
        <div className={s.brand}>
          {logoSrc ? (
            <img src={logoSrc} alt="GO BEESINESS" className={s.logoImg} />
          ) : (
            <div className={s.logoMonogram}>
              <span>BB</span>
            </div>
          )}
          <div className={s.brandText}>
            <span className={s.brandTop}>GO</span>
            <span className={s.brandBottom}>BEESINESS</span>
          </div>
        </div>

        <button className={s.addBtn} aria-label="Adicionar">
          +
        </button>
      </div>

      <hr className={s.rule} />

      <nav className={s.menu}>
        {items.map((it, idx) => {
          const active = it.status === "active";
          const done = it.status === "done";
          const idle = it.status === "idle" || !it.status;

          return (
            <div key={it.id}>
              <button
                className={[
                  s.item,
                  active ? s.itemActive : "",
                  done ? s.itemDone : "",
                  idle ? s.itemIdle : "",
                ].join(" ")}
                onClick={() => onSelect(it.id)}
              >
                <span
                  className={[
                    s.iconBadge,
                    active ? s.iconActive : "",
                    done ? s.iconDone : "",
                    idle ? s.iconIdle : "",
                  ].join(" ")}
                >
                  {/* se vier um ícone, usa. senão, um ponto visual */}
                  {it.icon ?? <span className={s.dot} />}
                </span>

                <span className={s.itemText}>
                  <span className={s.itemLabel}>{it.label}</span>
                  {active && it.desc ? (
                    <span className={s.itemDesc}>{it.desc}</span>
                  ) : null}
                </span>

                {done ? (
                  <span className={s.doneMark} aria-hidden>
                    ●
                  </span>
                ) : (
                  <span className={s.spacer} />
                )}
              </button>

              {/* divisória antes de Resultado, como no Figma */}
              {idx === items.findIndex((x) => x.id === "resultado") - 1 ? (
                <hr className={s.ruleSoft} />
              ) : null}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
