import Hero from "@/components/Hero";
import Card from "@/components/Card";

const features = [
  ["Issue reporting", "Submit a local issue with its location, a photo, and a short description."],
  ["AI-assisted routing", "Classify incoming reports and route them to the right city department."],
  ["Status tracking", "Follow updates from submission through resolution."],
];

export default function Home() {
  return (
    <>
      <Hero headline="A smarter way to manage city issues" subheadline="An AI-powered platform for reporting local issues and tracking how your city responds." cta="Report an issue" href="/login" image="/city.svg" />
      <section className="grid gap-6 px-6 py-10 md:grid-cols-3">
        {features.map(([title, description]) => (
          <Card key={title} title={title} description={description} image="/city.svg" action={{ label: "Learn more", href: "/about" }} />
        ))}
      </section>
    </>
  );
}
