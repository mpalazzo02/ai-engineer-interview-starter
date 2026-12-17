import type { PageCopy } from "./page-store";

// Replace or extend this deterministic provider for the chosen feature.
// It does not call an external model or require credentials.
export async function generateCopy(page: PageCopy, instruction: unknown): Promise<PageCopy> {
  if (typeof instruction !== "string" || !instruction.trim()) {
    throw new Error("Describe the change you would like to make.");
  }
  await new Promise((resolve) => setTimeout(resolve, 1100));
  const request = instruction.toLowerCase();
  if (request.includes("battery")) {
    return { title: "Your day. On repeat.", body: "From the first track to the last train. Enjoy wireless listening with up to 24 hours of battery life." };
  }
  if (request.includes("short")) {
    return { title: "Your space. Your sound.", body: "Wireless listening. Up to 24 hours of battery life. Find your rhythm with Aura One." };
  }
  if (request.includes("warm") || request.includes("friend")) {
    return { title: "A little more you time.", body: "Your favourite playlist. A moment to yourself. Meet Aura One, your everyday companion for wireless listening." };
  }
  return { title: "Find your everyday rhythm.", body: `Meet Aura One. ${page.body}` };
}
