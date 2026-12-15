import { createFileRoute } from "@tanstack/react-router";
import { PurchaseConfirmation } from "@/components/landing/PurchaseConfirmation";

export const Route = createFileRoute("/obrigado")({
  staticData: { sitemap: false },
  validateSearch: (search: Record<string, unknown>) => {
    const sessionId = search["session_id"];
    return {
      session_id: typeof sessionId === "string" && sessionId.length > 0 ? sessionId : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Compra confirmada — Tuco Sync" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ObrigadoPage,
});

function ObrigadoPage() {
  const { session_id: sessionId } = Route.useSearch();
  return <PurchaseConfirmation sessionId={sessionId} />;
}
