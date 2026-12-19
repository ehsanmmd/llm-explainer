import type { Metadata } from "next";
import { FeedbackPageShell } from "@/components/FeedbackPageShell";

export const metadata: Metadata = {
  title: "بازخورد بخش ها | توکن چیه؟",
  robots: { index: false, follow: false },
};

export default function FeedbackPage() {
  return <FeedbackPageShell lang="fa" />;
}
