import React from "react";

type LayoutProps = {
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
};

export function Layout({ sidebar, children, title, subtitle }: LayoutProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: sidebar ? "260px 1fr" : "1fr",
        minHeight: "100vh",
      }}
    >
      {sidebar}
      <main style={{ padding: "24px", maxWidth: 1200, width: "100%" }}>
        {title ? <h1 style={{ marginBottom: 8 }}>{title}</h1> : null}
        {subtitle ? (
          <p style={{ marginBottom: 24, color: "var(--color-secondary)" }}>
            {subtitle}
          </p>
        ) : null}
        {children}
      </main>
    </div>
  );
}
