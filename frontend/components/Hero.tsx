import Link from "next/link";

type Props = { headline: string; subheadline: string; cta: string; href: string; image?: string };

export default function Hero({ headline, subheadline, cta, href, image }: Props) {
  return (
    <section className="grid items-center gap-8 bg-violet-50 px-6 py-12 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-bold">{headline}</h1>
        <p className="mt-4 text-lg text-slate-600">{subheadline}</p>
        <Link href={href} className="mt-6 inline-block rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white">{cta}</Link>
      </div>
      {image && <img src={image} alt="City skyline" className="w-full rounded-2xl" />}
    </section>
  );
}
