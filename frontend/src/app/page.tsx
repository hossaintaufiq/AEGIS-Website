import type { Metadata } from "next";
import { Landing } from "@/features/marketing/landing";

export const metadata: Metadata = {
  title: { absolute: "AEGIS: Autonomous AI cyber defense. Always accountable." },
};

export default function Home() {
  return <Landing />;
}
