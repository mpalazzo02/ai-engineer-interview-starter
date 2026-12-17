export type PageCopy = { title: string; body: string };
export type MarketingPage = PageCopy & { id: string; version: number };

export class PageStore {
  private page: MarketingPage = {
    id: "aura-one",
    version: 1,
    title: "Make room for better sound.",
    body: "A little space to find your rhythm. Meet Aura One: wireless headphones with up to 24 hours of battery life, made for wherever the day takes you.",
  };

  get(): MarketingPage {
    return { ...this.page };
  }

  save(content: unknown): MarketingPage {
    if (!content || typeof content !== "object") throw new Error("Page copy is required.");
    const { title, body } = content as Partial<PageCopy>;
    if (typeof title !== "string" || !title.trim()) throw new Error("Add a headline before saving.");
    if (typeof body !== "string" || !body.trim()) throw new Error("Add body copy before saving.");
    this.page = { ...this.page, title, body, version: this.page.version + 1 };
    return this.get();
  }
}

// Keep a single demo page across API requests and development hot reloads.
const appGlobal = globalThis as typeof globalThis & { auraPageStore?: PageStore };
export const pageStore = (appGlobal.auraPageStore ??= new PageStore());
