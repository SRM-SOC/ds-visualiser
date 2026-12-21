import Link from "next/link";

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <Link href="/" className="underline">Back to projects</Link>
      <h1 className="my-6 text-4xl font-bold">Linked Lists</h1>
      <p>This module is open for development during SRM Summer of Code.</p>
      <a className="mt-6 inline-block underline" href="https://github.com/SRM-SOC/ds-visualiser/issues">Browse project issues</a>
    </main>
  );
}
