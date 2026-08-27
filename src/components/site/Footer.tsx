import { HeartPulse } from "lucide-react";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#historia", label: "Nossa História" },
  { href: "#tecnologia", label: "Tecnologia" },
  { href: "#estrutura", label: "Estrutura" },
  { href: "#contato", label: "Contato" },
];

export function Footer() {
  return (
    <footer className="bg-gradient-navy text-navy-foreground">
      <div className="section-shell grid gap-10 py-16 md:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-foreground/12 backdrop-blur">
              <HeartPulse className="size-5" />
            </span>
            <span className="font-display text-lg font-semibold">MediClinic</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-navy-foreground/70">
            Saúde, tecnologia e inovação para cuidar melhor.
          </p>
          <p className="mt-6 text-sm text-navy-foreground/60">
            Campinas — SP, Brasil
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-foreground/50">
            Navegação
          </h3>
          <ul className="mt-4 space-y-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-navy-foreground/75 transition-colors hover:text-navy-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-navy-foreground/12">
        <div className="section-shell py-6 text-xs text-navy-foreground/55">
          © 2026 MediClinic. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
