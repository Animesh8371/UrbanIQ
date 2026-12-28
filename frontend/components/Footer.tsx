import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-4 bg-slate-900 px-6 py-6 text-sm text-slate-300">
      <p>© 2026 UrbanIQ</p>
      <div className="flex gap-4">
        <Link href="/about">About</Link>
        <Link href="/login">Login</Link>
      </div>
      <div className="flex gap-4">
        <a href="#" aria-label="GitHub">GitHub</a>
        <a href="#" aria-label="LinkedIn">LinkedIn</a>
      </div>
    </footer>
  );
}
