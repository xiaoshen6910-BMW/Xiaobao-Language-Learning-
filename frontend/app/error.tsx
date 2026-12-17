"use client";

import { useEffect } from "react";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("MINGLE 90 runtime error:", error);
  }, [error]);

  const errorName = error?.name || "Error";
  const errorMessage = (error?.message || "未知初始化错误").slice(0, 280);
  const errorDigest = error?.digest;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "var(--app-bg, #f5f0e7)",
        color: "var(--fg, #182532)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "24px",
          borderRadius: "20px",
          border: "1px solid rgba(var(--fg-rgb, 24, 37, 50), 0.12)",
          background: "rgba(var(--surface-rgb, 255, 252, 246), 0.94)",
          textAlign: "center",
        }}
      >
        <p style={{ margin: 0, fontSize: "12px", letterSpacing: "0.14em", opacity: 0.55 }}>
          MINGLE 90
        </p>
        <h1 style={{ margin: "10px 0 8px", fontSize: "20px" }}>界面初始化遇到问题</h1>
        <p style={{ margin: "0 0 14px", fontSize: "13px", lineHeight: 1.7, opacity: 0.7 }}>
          请先点击重试；如果仍然出现，请完全退出并重新打开应用。
        </p>
        <div
          role="alert"
          style={{
            margin: "0 0 18px",
            padding: "10px 12px",
            borderRadius: "12px",
            border: "1px solid rgba(var(--fg-rgb, 24, 37, 50), 0.1)",
            background: "rgba(var(--fg-rgb, 24, 37, 50), 0.04)",
            textAlign: "left",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            fontSize: "11px",
            lineHeight: 1.6,
            wordBreak: "break-word",
          }}
        >
          <div style={{ fontWeight: 700 }}>{errorName}</div>
          <div style={{ marginTop: "4px", opacity: 0.8 }}>{errorMessage}</div>
          {errorDigest && (
            <div style={{ marginTop: "4px", opacity: 0.5 }}>digest: {errorDigest}</div>
          )}
        </div>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              minHeight: "40px",
              padding: "0 18px",
              borderRadius: "999px",
              border: "1px solid rgba(var(--fg-rgb, 24, 37, 50), 0.16)",
              background: "transparent",
              color: "inherit",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            重试
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              minHeight: "40px",
              padding: "0 18px",
              borderRadius: "999px",
              border: "none",
              background: "var(--accent, #b8402f)",
              color: "var(--on-accent, #ffffff)",
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            重新加载
          </button>
        </div>
      </div>
    </div>
  );
}
