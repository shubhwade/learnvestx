import type { Metadata } from "next";
import { DocsView } from "./docs-view";

export const metadata: Metadata = {
  title: "Docs — How to use LearnVestX",
  description:
    "A simple, step-by-step guide to LearnVestX: getting started, trading with virtual money, SIPs, lessons, quizzes, challenges and a plain-English finance glossary.",
};

export default function DocsPage() {
  return <DocsView />;
}
