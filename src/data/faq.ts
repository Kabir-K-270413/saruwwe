import type { FaqItem } from "@/types";
import { faqs } from "@/data/mock/faqs";

export async function getFaqs(): Promise<FaqItem[]> {
  return faqs;
}
