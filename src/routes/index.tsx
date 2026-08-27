import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Contact } from "@/components/site/Contact";
import {
  Architecture,
  Growth,
  Hero,
  History,
  Security,
  Stack,
  Stats,
  Technology,
} from "@/components/site/Sections";

const title = "MediClinic | Saúde e tecnologia em Campinas — SP";
const description =
  "Rede de clínicas médicas fundada em 2018 em Campinas. Conheça a história da MediClinic e a infraestrutura tecnológica segura e escalável que sustenta 5 unidades.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Stats />
        <History />
        <Technology />
        <Architecture />
        <Stack />
        <Security />
        <Growth />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
