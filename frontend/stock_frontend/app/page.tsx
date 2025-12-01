import React from "react";

export default function Home() {
  return (
    <main style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      fontFamily: "Inter, system-ui, sans-serif",
      gap: 16,
    }}>
      <h1>Stock Frontend (Dummy)</h1>
      <p>This is a placeholder Next.js app for the stock data pipeline project.</p>
      <p>
        Use <code>fetch</code> or <code>axios</code> to call your backend/data module and build visualizations here.
      </p>
    </main>
  );
}
