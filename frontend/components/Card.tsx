import Link from "next/link";

type Props = { title: string; description: string; image: string; action?: { label: string; href: string } };

export default function Card({ title, description, image, action }: Props) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <img src={image} alt="" className="h-36 w-full object-cover" />
      <div className="p-5">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-slate-600">{description}</p>
        {action && <Link href={action.href} className="mt-3 inline-block font-medium text-violet-700">{action.label} →</Link>}
      </div>
    </article>
  );
}
