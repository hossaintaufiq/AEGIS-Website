import type { Metadata } from "next";
import { Landing } from "@/features/marketing/landing";

export const metadata: Metadata = {
  title: { absolute: "AEGIS: Autonomous AI Cyber Defense. Always Accountable." },
  description: "AEGIS investigates attacks with a team of AI agents, cites real events for every claim and waits for your approval before anything changes.",
};

export default function Home() {
  return <Landing />;
}
