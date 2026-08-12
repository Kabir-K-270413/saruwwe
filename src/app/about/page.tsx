import { ContactForm } from "@/components/about/contact-form";
import { getCafeInfo } from "@/data/cafe-info";

export const metadata = {
  title: "About — Saruwwe",
};

export default async function AboutPage() {
  const cafe = await getCafeInfo();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">About Saruwwe</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">{cafe.description}</p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold">Visit us</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="w-20 shrink-0 text-muted-foreground">Address</dt>
              <dd>{cafe.address}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-20 shrink-0 text-muted-foreground">Phone</dt>
              <dd>{cafe.phone}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-20 shrink-0 text-muted-foreground">Email</dt>
              <dd>{cafe.email}</dd>
            </div>
          </dl>

          <h2 className="mt-8 text-lg font-semibold">Hours</h2>
          <dl className="mt-4 space-y-1 text-sm">
            {cafe.hours.map((entry) => (
              <div key={entry.day} className="flex justify-between border-b border-border/60 py-1.5">
                <dt className="text-muted-foreground">{entry.day}</dt>
                <dd>{entry.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="text-lg font-semibold">Get in touch</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Questions, feedback or catering requests — send us a note.
          </p>
          <div className="mt-4">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
