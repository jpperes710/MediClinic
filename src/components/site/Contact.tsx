import { useState } from "react";
import { CalendarCheck, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/site/Reveal";

type Fields = "nome" | "email" | "telefone" | "assunto" | "mensagem";
type Errors = Partial<Record<Fields, string>>;

const initial = { nome: "", email: "", telefone: "", assunto: "", mensagem: "" };

function validate(values: typeof initial): Errors {
  const errors: Errors = {};
  if (values.nome.trim().length < 2) errors.nome = "Informe seu nome completo.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Informe um e-mail válido.";
  const digits = values.telefone.replace(/\D/g, "");
  if (digits.length < 10) errors.telefone = "Informe um telefone com DDD.";
  if (values.assunto.trim().length < 3) errors.assunto = "Informe o assunto.";
  if (values.mensagem.trim().length < 10) errors.mensagem = "Escreva ao menos 10 caracteres.";
  return errors;
}

export function Contact() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});

  const set = (field: Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      toast.error("Revise os campos destacados para continuar.");
      return;
    }
    toast.success("Mensagem registrada", {
      description: "Em breve a equipe da MediClinic entrará em contato.",
    });
    setValues(initial);
  };

  const fieldClass = (field: Fields) =>
    errors[field] ? "border-destructive focus-visible:ring-destructive" : "";

  return (
    <section id="contato" className="scroll-mt-24 bg-gradient-soft py-20 lg:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[1fr_1.15fr]">
        <Reveal className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            <Mail className="size-3.5" />
            Contato
          </span>
          <h2 className="mt-6 text-3xl font-semibold text-primary sm:text-4xl">
            Fale com a MediClinic
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Envie uma mensagem para nossa equipe ou solicite o agendamento de uma consulta em uma de
            nossas unidades.
          </p>

          <div className="card-soft mt-8 space-y-4 p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <MapPin className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-primary">MediClinic</p>
                <p className="text-sm text-muted-foreground">Campinas — SP</p>
                <p className="text-sm text-muted-foreground">Brasil</p>
              </div>
            </div>
            <Button asChild variant="navy" size="lg" className="w-full">
              <a href="#contato">
                <CalendarCheck />
                Agendar consulta
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <form onSubmit={onSubmit} noValidate className="card-soft grid gap-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="nome">Nome</Label>
                <Input
                  id="nome"
                  value={values.nome}
                  onChange={set("nome")}
                  autoComplete="name"
                  aria-invalid={!!errors.nome}
                  className={fieldClass("nome")}
                />
                {errors.nome && <p className="text-xs text-destructive">{errors.nome}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={set("email")}
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  className={fieldClass("email")}
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="telefone">Telefone</Label>
                <Input
                  id="telefone"
                  type="tel"
                  value={values.telefone}
                  onChange={set("telefone")}
                  autoComplete="tel"
                  aria-invalid={!!errors.telefone}
                  className={fieldClass("telefone")}
                />
                {errors.telefone && <p className="text-xs text-destructive">{errors.telefone}</p>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="assunto">Assunto</Label>
                <Input
                  id="assunto"
                  value={values.assunto}
                  onChange={set("assunto")}
                  aria-invalid={!!errors.assunto}
                  className={fieldClass("assunto")}
                />
                {errors.assunto && <p className="text-xs text-destructive">{errors.assunto}</p>}
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="mensagem">Mensagem</Label>
              <Textarea
                id="mensagem"
                rows={5}
                value={values.mensagem}
                onChange={set("mensagem")}
                aria-invalid={!!errors.mensagem}
                className={fieldClass("mensagem")}
              />
              {errors.mensagem && <p className="text-xs text-destructive">{errors.mensagem}</p>}
            </div>
            <Button type="submit" variant="hero" size="xl" className="w-full sm:w-auto">
              <Send />
              Enviar mensagem
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
