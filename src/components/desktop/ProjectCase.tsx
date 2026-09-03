export interface CaseSection {
  label: string;
  body: string;
  bullets?: string[];
}

export interface CaseData {
  title: string;
  subtitle: string;
  role: string;
  year: string;
  tools: string[];
  accent: string;
  sections: CaseSection[];
}

export function ProjectCase({ data }: { data: CaseData }) {
  return (
    <article className="mx-auto max-w-[62ch] px-6 py-8 sm:px-10">
      <p className="label-mono">case study · {data.year}</p>
      <h1 className="pt-2 font-display text-[38px] leading-[1.05] text-cream">{data.title}</h1>
      <p className="pt-2 text-[14.5px] leading-relaxed text-foreground/75">{data.subtitle}</p>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-border py-4 sm:grid-cols-3">
        <Meta label="Papel" value={data.role} />
        <Meta label="Período" value={data.year} />
        <Meta label="Ferramentas" value={data.tools.join(", ")} />
      </dl>

      <div className="mt-8 flex flex-col gap-8">
        {data.sections.map((s, i) => (
          <section key={s.label}>
            <div className="flex items-baseline gap-3">
              <span
                className="font-mono text-[10px] tracking-widest"
                style={{ color: data.accent }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-foreground/85">
                {s.label}
              </h2>
            </div>
            <p className="pt-2.5 text-[14.5px] leading-[1.75] text-foreground/80">{s.body}</p>
            {s.bullets && (
              <ul className="mt-3 flex flex-col gap-1.5 pl-4">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="relative text-[13.5px] leading-relaxed text-foreground/70 before:absolute before:-left-4 before:text-muted-foreground before:content-['—']"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <p className="mt-10 border-t border-border pt-4 font-mono text-[10px] tracking-wide text-muted-foreground">
        arquivo aberto de ~/projects — conteúdo em revisão contínua
      </p>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="label-mono">{label}</dt>
      <dd className="pt-1 text-[13px] text-foreground/85">{value}</dd>
    </div>
  );
}
