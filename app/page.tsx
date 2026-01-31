"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [text, setText] = useState("");
  const router = useRouter();

  async function createPaste() {
    const res = await fetch("/api/paste", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: text }),
    });

    const data = await res.json();
    router.push(`/paste/${data.id}`);
  }

  return (
    <main className="container">
      <h1>Create Paste</h1>

      <textarea
        className="textarea"
        placeholder="Paste your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="button" onClick={createPaste}>
        Create Paste
      </button>
    </main>
  );
}
