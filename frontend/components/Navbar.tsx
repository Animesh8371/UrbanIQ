import Link from "next/link";

const links = [
  ["Home", "/"],
  ["Dashboard", "/dashboard"],
  ["About", "/about"],
];

export default function Navbar() {
  return (
    <header className="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">
      <Link href="/" className="text-xl font-bold">UrbanIQ</Link>
      <nav className="hidden gap-6 sm:flex">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="hover:text-violet-300">{label}</Link>
        ))}
      </nav>
      <Link href="/login" aria-label="Profile" className="hidden rounded-full bg-violet-600 px-3 py-1 sm:block">👤</Link>
      <details className="relative sm:hidden">
        <summary className="cursor-pointer list-none text-2xl" aria-label="Menu">☰</summary>
        <nav className="absolute right-0 z-10 mt-2 flex w-40 flex-col gap-3 rounded-lg bg-slate-800 p-4">
          {[...links, ["Login", "/login"]].map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
      </details>
    </header>
  );
}
