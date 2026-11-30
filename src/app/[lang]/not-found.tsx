"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { getDictionary, hasLocale, localePath } from "../../i18n";

export default function NotFound() {
  const router = useRouter();
  const langParam = useParams<{ lang?: string }>()?.lang;
  const lang = langParam && hasLocale(langParam) ? langParam : "en";
  const dict = getDictionary(lang).notFound;
  const home = localePath(lang, "/");

  useEffect(() => {
    // Redirect to home page after 3 seconds
    const timer = setTimeout(() => {
      router.push(home);
    }, 3000);

    return () => clearTimeout(timer);
  }, [router, home]);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial, sans-serif",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "3rem", color: "#333" }}>404</h1>
      <h2 style={{ fontSize: "1.5rem", color: "#666", marginBottom: "20px" }}>
        {dict.title}
      </h2>
      <p style={{ fontSize: "1rem", color: "#888", marginBottom: "30px" }}>
        {dict.text}
      </p>
      <p style={{ fontSize: "0.9rem", color: "#999" }}>{dict.redirecting}</p>
      <button
        style={{
          marginTop: "30px",
          padding: "10px 20px",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "1rem",
        }}
        onClick={() => router.push(home)}
      >
        {dict.goHome}
      </button>
    </div>
  );
}
