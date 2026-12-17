import { PageEditor } from "@/components/page-editor";
import { pageStore } from "@/lib/page-store";

export const dynamic = "force-dynamic";

export default function Home() {
  return <PageEditor initialPage={pageStore.get()} />;
}
