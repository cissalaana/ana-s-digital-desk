import { createFileRoute } from "@tanstack/react-router";
import { Desktop } from "@/components/desktop/Desktop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ana Letícia — Digital Desk · Product Designer" },
      {
        name: "description",
        content:
          "Portfolio interativo em formato de desktop digital de Ana Letícia. UX/UI Design, cases detalhados, rascunhos e projetos.",
      },
      {
        property: "og:title",
        content: "Ana Letícia — Digital Desk · Product Designer",
      },
      {
        property: "og:description",
        content:
          "Portfolio interativo em formato de desktop digital de Ana Letícia. UX/UI Design, cases detalhados, rascunhos e projetos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Ana Letícia — Digital Desk · Product Designer",
      },
      {
        name: "twitter:description",
        content:
          "Portfolio interativo em formato de desktop digital de Ana Letícia. UX/UI Design, cases detalhados, rascunhos e projetos.",
      },
    ],
  }),
  component: Desktop,
});
