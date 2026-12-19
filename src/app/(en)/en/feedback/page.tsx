import type { Metadata } from "next";
import { FeedbackPageShell } from "@/components/FeedbackPageShell";

export const metadata: Metadata = {
  title: "Section feedback | What’s a Token?",
  robots: { index: false, follow: false },
};

export default function FeedbackPage() {
  return <FeedbackPageShell lang="en" />;
}
