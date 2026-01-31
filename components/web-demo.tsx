"use dom";

import { useState } from "react";

interface Props {
  initialCount?: number;
  onCountChange?: (count: number) => Promise<void>;
  dom?: import("expo/dom").DOMProps;
}

export default function WebDemo({ initialCount = 0, onCountChange }: Props) {
  const [count, setCount] = useState(initialCount);

  const handleIncrement = async () => {
    const newCount = count + 1;
    setCount(newCount);
    await onCountChange?.(newCount);
  };

  const handleDecrement = async () => {
    const newCount = count - 1;
    setCount(newCount);
    await onCountChange?.(newCount);
  };

  return (
    <div style={styles.container}>
      <div style={styles.updateBanner}>🚀 UPDATE v2 WORKED!</div>
      <h2 style={styles.title}>DOM Component</h2>
      <p style={styles.subtitle}>This runs in a WebView on native, regular DOM on web</p>

      <div style={styles.counterContainer}>
        <button style={styles.button} onClick={handleDecrement}>
          -
        </button>
        <span style={styles.count}>{count}</span>
        <button style={styles.button} onClick={handleIncrement}>
          +
        </button>
      </div>

      <div style={styles.features}>
        <h3 style={styles.featuresTitle}>Web-only features available:</h3>
        <ul style={styles.list}>
          <li>Full CSS support (flexbox, grid, animations)</li>
          <li>Any npm web library (charts, editors, etc.)</li>
          <li>Canvas, WebGL, SVG</li>
          <li>Web APIs (localStorage, fetch, etc.)</li>
        </ul>
      </div>

      <p style={styles.footer}>
        Window size: {typeof window !== "undefined" ? `${window.innerWidth}x${window.innerHeight}` : "N/A"}
      </p>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  updateBanner: {
    backgroundColor: "#22c55e",
    color: "#fff",
    padding: "12px 16px",
    borderRadius: 8,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center" as const,
    marginBottom: 12,
  },
  container: {
    padding: 20,
    fontFamily: "system-ui, -apple-system, sans-serif",
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    margin: 16,
  },
  title: {
    margin: 0,
    fontSize: 24,
    color: "#1a1a2e",
  },
  subtitle: {
    margin: "4px 0 16px",
    fontSize: 14,
    color: "#666",
  },
  counterContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 8,
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  button: {
    width: 44,
    height: 44,
    fontSize: 24,
    border: "none",
    borderRadius: 8,
    backgroundColor: "#4f46e5",
    color: "#fff",
    cursor: "pointer",
  },
  count: {
    fontSize: 32,
    fontWeight: "bold",
    minWidth: 60,
    textAlign: "center" as const,
  },
  features: {
    marginTop: 20,
    padding: 16,
    backgroundColor: "#e8f4f8",
    borderRadius: 8,
  },
  featuresTitle: {
    margin: "0 0 8px",
    fontSize: 16,
    color: "#1a1a2e",
  },
  list: {
    margin: 0,
    paddingLeft: 20,
    fontSize: 14,
    lineHeight: 1.6,
    color: "#444",
  },
  footer: {
    marginTop: 16,
    fontSize: 12,
    color: "#888",
    textAlign: "center" as const,
  },
};
