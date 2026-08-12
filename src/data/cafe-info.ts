import type { CafeInfo } from "@/types";
import { cafeInfo } from "@/data/mock/cafe-info";

export async function getCafeInfo(): Promise<CafeInfo> {
  return cafeInfo;
}
