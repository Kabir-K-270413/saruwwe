import { FaqAccordion } from "@/components/faq/faq-accordion";
import { getFaqs } from "@/data/faq";

export const metadata = {
  title: "FAQ — Saruwwe",
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Frequently Asked Questions</h1>
      <p className="mt-2 text-muted-foreground">Everything you might want to know before you visit.</p>
      <div className="mt-8">
        <FaqAccordion faqs={faqs} />
      </div>
    </div>
  );
}
