"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, ChevronRight, CircleHelp, FileText, Layers2, LoaderCircle, Monitor, Save, Smartphone, Sparkles, WandSparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Headphones } from "@/components/headphones";
import type { MarketingPage, PageCopy } from "@/lib/page-store";
import { product } from "@/lib/product";

const suggestions = ["Make it shorter", "Emphasise battery life", "Make it warmer"];

async function requestPage(path: string, body: unknown): Promise<MarketingPage> {
  const response = await fetch(path, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data.page;
}

export function PageEditor({ initialPage }: { initialPage: MarketingPage }) {
  const [saved, setSaved] = useState(initialPage);
  const [draft, setDraft] = useState<PageCopy>({ title: initialPage.title, body: initialPage.body });
  const [instruction, setInstruction] = useState("Make the hero shorter and more memorable.");
  const [pending, setPending] = useState<"save" | "generate" | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const dirty = draft.title !== saved.title || draft.body !== saved.body;

  function acceptSaved(page: MarketingPage) {
    setSaved(page);
    setDraft({ title: page.title, body: page.body });
  }

  async function save() {
    setPending("save"); setMessage(""); setError(false);
    try {
      acceptSaved(await requestPage("/api/page", { page: draft }));
      setMessage("Your changes have been saved.");
    } catch (cause) {
      setError(true); setMessage(cause instanceof Error ? cause.message : "Unable to save changes.");
    } finally { setPending(null); }
  }

  async function generate() {
    setPending("generate"); setMessage(""); setError(false);
    try {
      acceptSaved(await requestPage("/api/generate", { instruction }));
      setMessage("New copy generated and saved. Make it your own.");
    } catch (cause) {
      setError(true); setMessage(cause instanceof Error ? cause.message : "Unable to generate copy.");
    } finally { setPending(null); }
  }

  return (
    <div className="studio">
      <header className="studio-header">
        <Link href="/" className="studio-brand" aria-label="Page studio home"><span className="brand-mark"><Layers2 size={19} /></span>page<span className="brand-light">studio</span><span className="brand-divider" /><span className="workspace-name">Campaign workspace</span></Link>
        <div className="header-actions"><Badge variant="outline" className="demo-badge"><span className="status-dot" />Demo workspace</Badge><a href="https://github.com/mpalazzo02/ai-engineer-interview-starter/blob/codex/interview-starter/BACKLOG.md" target="_blank" rel="noreferrer" className="backlog-link">Feature backlog <ArrowUpRight size={14} /></a><span className="avatar" aria-label="Marketer">M</span></div>
      </header>
      <main className="studio-main">
        <div className="breadcrumbs"><span>Campaigns</span><ChevronRight size={12}/><span>Product launch</span><ChevronRight size={12}/><span className="breadcrumb-current">Aura One</span></div>
        <div className="workspace-heading">
          <div><div className="eyebrow">A LITTLE BRIEF. A BIG FIRST IMPRESSION.</div><h1>Your next great product page.</h1><p>Shape the story. Refine the copy. See it come to life.</p></div>
          <Badge variant="outline" className="draft-badge"><FileText size={12}/> Draft <span className="badge-version">v{saved.version}</span></Badge>
        </div>
        <div className="workspace-grid">
          <aside className="editor-panel" aria-label="Page editor">
            <Card className="product-context">
              <CardHeader className="context-header"><span className="section-kicker">THE CAMPAIGN</span><Badge variant="secondary">Product launch</Badge></CardHeader>
              <CardContent><h2>{product.name}<span> / {product.category}</span></h2><p>{product.objective}</p><div className="product-facts"><span>Approved product facts</span>{product.facts.map((fact) => <div key={fact}><Check size={12}/>{fact}</div>)}</div></CardContent>
            </Card>
            <Card className="copy-card">
              <CardHeader><CardTitle className="section-title"><FileText size={15}/>Page copy</CardTitle><span className={dirty ? "save-state is-dirty" : "save-state"}>{dirty ? "Unsaved changes" : <><Check size={12}/>All changes saved</>}</span></CardHeader>
              <CardContent className="copy-fields">
                <div className="field-heading"><Label htmlFor="headline">Headline</Label><span>{draft.title.length} characters</span></div>
                <Input id="headline" value={draft.title} disabled={!!pending} onChange={(event) => setDraft({ ...draft, title: event.target.value })}/>
                <Label htmlFor="body-copy">Body copy</Label>
                <Textarea id="body-copy" rows={4} value={draft.body} disabled={!!pending} onChange={(event) => setDraft({ ...draft, body: event.target.value })}/>
                <Button variant="outline" className="save-button" disabled={!dirty || !!pending} onClick={save}>{pending === "save" ? <LoaderCircle className="animate-spin"/> : <Save/>}{pending === "save" ? "Saving changes…" : "Save changes"}</Button>
              </CardContent>
            </Card>
            <Card className="ai-card">
              <CardHeader><CardTitle className="section-title"><span className="ai-icon"><Sparkles size={15}/></span>A fresh perspective</CardTitle><Badge variant="secondary" className="ai-badge">AI ASSIST</Badge></CardHeader>
              <CardContent>
                <Label htmlFor="revision">What would you like to change?</Label>
                <Textarea id="revision" rows={3} value={instruction} disabled={!!pending} onChange={(event) => setInstruction(event.target.value)} placeholder="Tell us how to refine the copy…"/>
                <div className="suggestions">{suggestions.map((suggestion) => <Button key={suggestion} variant="outline" size="sm" disabled={!!pending} onClick={() => setInstruction(suggestion)}>{suggestion}<ArrowUpRight size={11}/></Button>)}</div>
                <Button className="generate-button" disabled={!!pending || dirty || !instruction.trim()} onClick={generate}>{pending === "generate" ? <LoaderCircle className="animate-spin"/> : <WandSparkles/>}{pending === "generate" ? "Finding the right words…" : "Generate new copy"}{pending !== "generate" && <ArrowUpRight className="generate-arrow"/>}</Button>
                <p className="generation-note">{dirty ? "Save your edits before generating a revision." : "Generated copy is applied to the saved page."}</p>
              </CardContent>
            </Card>
            <p role="status" aria-live="polite" className={error ? "action-message is-error" : "action-message"}>{message}</p>
          </aside>
          <section className="preview-panel" aria-label="Page preview">
            <div className="preview-toolbar"><div><span className="section-kicker">PAGE PREVIEW</span><span className="preview-caption">{dirty ? "Previewing your unsaved edits" : "Your saved page, brought to life"}</span></div><div className="viewport-switch" aria-label="Preview size"><Button aria-label="Desktop preview" aria-pressed={viewport === "desktop"} variant="ghost" size="icon-sm" onClick={() => setViewport("desktop")}><Monitor size={14}/></Button><Button aria-label="Mobile preview" aria-pressed={viewport === "mobile"} variant="ghost" size="icon-sm" onClick={() => setViewport("mobile")}><Smartphone size={14}/></Button></div></div>
            <div className={`preview-canvas ${viewport === "mobile" ? "mobile-preview" : ""}`}>
              <div className="site-nav"><span className="product-wordmark">aura<span>®</span></span><span className="site-nav-label">Sound, on your terms.</span><span className="site-nav-index">01 / ONE</span></div>
              <div className="product-hero">
                <div className="hero-copy"><span className="product-eyebrow">INTRODUCING AURA ONE</span><h2>{draft.title}</h2><p>{draft.body}</p><span className="product-cta">Meet your headphones<ArrowUpRight size={15}/></span><span className="product-footnote">A little space. A lot of possibility.</span></div>
                <div className="hero-visual"><div className="visual-grid"/><span className="visual-label">DESIGNED FOR YOUR EVERYDAY.</span><Headphones/><div className="visual-footer"><span><i className="finish-swatch"/>CLOUD FINISH</span><span>AURA ONE / 01</span></div></div>
              </div>
              <div className="product-strip"><span>LESS SCROLLING. MORE LISTENING.</span><ArrowDown size={15}/><span>FIND YOUR RHYTHM.</span></div>
              <div className="preview-details"><div><span className="detail-number">01</span><h3>Keep your day playing.</h3><p>Up to 24 hours of battery life.</p></div><div><span className="detail-number">02</span><h3>A little room for you.</h3><p>Wireless, over-ear listening.</p></div></div>
              <footer className="product-footer"><span className="product-wordmark">aura<span>®</span></span><span>YOUR SPACE. YOUR SOUND.</span></footer>
            </div>
            <div className="preview-note"><CircleHelp size={13}/><span>Copy updates as you type. Save to keep your changes.</span></div>
          </section>
        </div>
        <footer className="workspace-footer"><span>PAGE STUDIO / CAMPAIGN WORKSPACE</span><span>Made for the first draft. And the one after that.</span></footer>
      </main>
    </div>
  );
}
