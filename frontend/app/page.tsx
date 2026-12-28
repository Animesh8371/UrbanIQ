import Hero from "@/components/Hero";
import Card from "@/components/Card";

const features = [
  ["01 · Issue reporting", "Submit a local issue with its location, a photo, and a short description."],
  ["02 · AI-assisted routing", "Classify incoming reports and route them to the right city department."],
  ["03 · Status tracking", "Follow updates from submission through resolution."],
];

const stats = [
  ["1,248", "Total complaints"],
  ["264", "Open"],
  ["172", "In progress"],
  ["812", "Resolved"],
];

export default function Home() {
  return (
    <>
      <p className="bg-violet-50 px-6 pt-8 text-sm font-semibold tracking-widest text-violet-700">SMART CITY INTELLIGENCE</p>
      <Hero headline="A smarter way to manage city issues" subheadline="An AI-powered platform for reporting local issues and tracking how your city responds." cta="Report an issue →" href="/login" image="/city.svg" />
      <section className="px-6 py-10">
        <h2 className="mb-6 text-2xl font-bold">Platform features</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map(([title, description]) => (
            <Card key={title} title={title} description={description} image="/city.svg" />
          ))}
        </div>
      </section>
      <section className="bg-slate-50 px-6 py-10">
        <h2 className="text-2xl font-bold">Complaint statistics</h2>
        <p className="mb-6 text-slate-600">Sample data · This month</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map(([number, label]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-3xl font-bold text-violet-700">{number}</p>
              <p className="text-slate-600">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}