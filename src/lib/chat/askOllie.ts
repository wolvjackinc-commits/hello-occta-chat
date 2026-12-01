/**
 * Opens Ollie's chat with a question already asked, from anywhere on the site
 * (the homepage hero uses it). The chat panel loads lazily, so the question
 * waits here until the panel mounts or hears ASK_OLLIE_EVENT, then is sent once.
 */
export const ASK_OLLIE_EVENT = "ollie-ask";

const MAX_LENGTH = 500;
let waiting: string | null = null;

export function askOllie(question: string): boolean {
  const q = question.replace(/\s+/g, " ").trim().slice(0, MAX_LENGTH);
  if (!q || typeof window === "undefined") return false;
  waiting = q;
  window.dispatchEvent(new CustomEvent("open-ai-chat"));
  window.dispatchEvent(new CustomEvent(ASK_OLLIE_EVENT));
  return true;
}

/** Hands the waiting question to the chat exactly once. */
export function takeOllieQuestion(): string | null {
  const q = waiting;
  waiting = null;
  return q;
}
