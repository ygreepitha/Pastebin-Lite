import Link from "next/link";

async function getPaste(id: string) {
  const res = await fetch(`http://localhost:3000/api/paste?id=${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function PastePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await getPaste(id);

  if (!data) {
    return <h1>Paste not found</h1>;
  }

  return (
    <main className="container">
      <h1>Paste ID: {id}</h1>

      <pre className="textarea">{data.content}</pre>

      <Link href="/">
        <button className="button" style={{ marginTop: 20 }}>
          ? Back to Home
        </button>
      </Link>
    </main>
  );
}
