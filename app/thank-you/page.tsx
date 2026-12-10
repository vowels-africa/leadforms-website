import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Thank you — leadforms",
  robots: { index: false, follow: false },
};

const MAX_TEXT_LENGTH = 2000;

type ThankYouPageProps = {
  searchParams: Promise<{ text?: string | string[] }>;
};

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const { text } = await searchParams;
  const message = readText(text);
  if (!message) redirect("/");

  return (
    <main className="thank-you">
      <span className="visually-hidden" role="status">
        Form submitted
      </span>
      <div className="thank-you-frame">
        <div className="thank-you-copy">{renderMessage(message)}</div>
      </div>
    </main>
  );
}

function readText(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const text = raw?.replace(/\r\n/g, "\n").trim();
  if (!text) return "";
  return text.slice(0, MAX_TEXT_LENGTH);
}

function renderMessage(text: string) {
  return text.split("\n").map((paragraph, index) => (
    <p key={index}>{paragraph ? renderInline(paragraph) : "\u00a0"}</p>
  ));
}

function renderInline(paragraph: string) {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(paragraph)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(paragraph.slice(lastIndex, match.index));
    }
    nodes.push(<strong key={key}>{match[1]}</strong>);
    key += 1;
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < paragraph.length) {
    nodes.push(paragraph.slice(lastIndex));
  }

  return nodes;
}
