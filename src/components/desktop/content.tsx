import { useState } from "react";

import { ItemGlyph } from "./Glyphs";
import { ProjectCase } from "./ProjectCase";
import { useDesktop } from "./context";
import { CASES } from "@/lib/desktop/cases";
import { ACCENT_VALUES, ITEMS } from "@/lib/desktop/data";
import type { AccentKey } from "@/lib/desktop/types";

/* ---------------------------------- shell --------------------------------- */

function Pane({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`px-6 py-6 sm:px-8 ${className}`}>{children}</div>;
}

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="label-mono pb-2">{children}</p>;
}

function Title({ children }: { children: React.ReactNode }) {
  return <h1 className="font-display text-[30px] leading-tight text-cream">{children}</h1>;
}

function Body({ children }: { children: React.ReactNode }) {
  return <p className="pt-3 text-[14px] leading-[1.75] text-foreground/80">{children}</p>;
}

/* ------------------------------ folder listing ---------------------------- */

function FolderListing({ ids, note }: { ids: string[]; note?: string }) {
  const { openItem } = useDesktop();
  return (
    <div>
      <div className="flex flex-wrap gap-1 p-5">
        {ids.map((id) => {
          const item = ITEMS[id];
          if (!item) return null;
          const color = ACCENT_VALUES[item.accent as AccentKey];
          return (
            <button
              key={id}
              type="button"
              data-cursor="item"
              onClick={(e) => {
                const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
                openItem(id, { x: r.left, y: r.top, w: r.width, h: r.height });
              }}
              className="flex w-[104px] flex-col items-center gap-2 rounded-lg px-2 py-3 transition-colors hover:bg-[oklch(1_0_0_/_0.06)]"
            >
              <span className="h-11 w-12">
                <ItemGlyph item={item} color={color} className="h-full w-full" />
              </span>
              <span className="w-full truncate text-center font-mono text-[10px] text-foreground/80">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
      {note && (
        <p className="hairline-t mx-5 pt-3 pb-5 font-mono text-[10px] leading-relaxed text-muted-foreground">
          {note}
        </p>
      )}
    </div>
  );
}

/* --------------------------------- windows -------------------------------- */

function AboutWindow() {
  const { discover } = useDesktop();
  return (
    <Pane>
      <Kicker>about_me / leia-me.txt</Kicker>
      <Title>Ana Letícia</Title>
      <Body>
        Estudante de Design, foco em UX/UI e Product Design. Passo o dia entre pesquisa, protótipo e
        a decisão pequena que ninguém vai notar — o espaçamento, a palavra do botão, o estado vazio.
      </Body>
      <Body>
        Gosto de projetos em que a interface precisa desaparecer para a pessoa conseguir fazer o que
        vinha fazer. E gosto de projetos em que a interface tem cheiro de alguém — como esta aqui.
      </Body>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {[
          ["trabalho com", "pesquisa, IA de informação, UI, design system, protótipo"],
          ["ferramentas", "Figma, FigJam, Illustrator, Photoshop, Blender, VS Code"],
          ["estudando agora", "acessibilidade, motion e um pouco de código"],
          ["fora da tela", "fotografia com flash, cadernos velhos, playlists longas"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-border bg-[oklch(1_0_0_/_0.03)] p-3">
            <p className="label-mono">{k}</p>
            <p className="pt-1.5 text-[13px] leading-relaxed text-foreground/80">{v}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => discover("about-footnote")}
        className="mt-6 w-full rounded-lg border border-dashed border-border px-3 py-2 text-left font-mono text-[10px] text-muted-foreground transition-colors hover:border-hue-pink/60 hover:text-foreground/80"
      >
        rodapé — clique se você é do tipo que lê rodapé
      </button>
      <p className="pt-2 font-mono text-[10px] leading-relaxed text-muted-foreground italic">
        (eu sou. é por isso que meus arquivos têm nome de versão.)
      </p>
    </Pane>
  );
}

function ExperienceWindow() {
  const rows = [
    ["2025 —", "Design · CITI", "Product design, arquitetura de informação e design system."],
    ["2024 — 2025", "Freelance", "Identidade e interface para projetos pequenos e podcasts."],
    ["2023 —", "Graduação em Design", "Foco em experiências digitais, tipografia e pesquisa."],
    ["antes", "cadernos", "Layouts em papel quadriculado, sem saber que aquilo tinha nome."],
  ];
  return (
    <Pane>
      <Kicker>experience / timeline</Kicker>
      <Title>Onde estive</Title>
      <div className="mt-6 flex flex-col">
        {rows.map(([when, what, desc]) => (
          <div
            key={what}
            className="grid grid-cols-[86px_1fr] gap-4 border-t border-border py-4 first:border-t-0"
          >
            <span className="font-mono text-[10.5px] tracking-wide text-hue-yellow/90">{when}</span>
            <div>
              <p className="text-[14px] text-foreground/90">{what}</p>
              <p className="pt-1 text-[13px] leading-relaxed text-foreground/65">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Pane>
  );
}

function ContactWindow() {
  return (
    <Pane>
      <Kicker>contact / abrir conversa</Kicker>
      <Title>Diga oi</Title>
      <Body>
        Aceito conversa sobre projeto, estágio, colaboração, ou sobre por que você abriu o arquivo
        que pedia para não ser aberto.
      </Body>
      <ul className="mt-6 flex flex-col gap-2">
        {[
          ["e-mail", "ana@exemplo.com", "mailto:ana@exemplo.com"],
          ["linkedin", "/in/analeticia", "https://linkedin.com"],
          ["behance", "/analeticia", "https://behance.net"],
          ["instagram", "@analeticia", "https://instagram.com"],
        ].map(([label, value, href]) => (
          <li key={label}>
            <a
              href={href}
              className="flex items-center justify-between rounded-lg border border-border px-3 py-2.5 transition-colors hover:border-hue-sky/60 hover:bg-[oklch(0.74_0.09_225_/_0.1)]"
            >
              <span className="label-mono">{label}</span>
              <span className="font-mono text-[12px] text-foreground/85">{value}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="pt-5 font-mono text-[10px] text-muted-foreground">
        substitua os links por seus endereços reais em content.tsx
      </p>
    </Pane>
  );
}

function ResumeWindow() {
  return (
    <Pane>
      <Kicker>resume.pdf · 1 página</Kicker>
      <Title>Currículo</Title>
      <div className="mt-5 rounded-xl border border-border bg-[oklch(0.94_0.02_85)] p-6 text-[oklch(0.2_0.014_265)] shadow-widget">
        <p className="font-display text-[26px] leading-none">Ana Letícia</p>
        <p className="pt-1 font-mono text-[10px] tracking-[0.16em] uppercase opacity-70">
          Product Designer · UX/UI
        </p>
        <div className="mt-4 flex flex-col gap-3 text-[12.5px] leading-relaxed">
          <div>
            <p className="font-mono text-[9.5px] tracking-widest uppercase opacity-60">Formação</p>
            <p>Design — graduação em andamento</p>
          </div>
          <div>
            <p className="font-mono text-[9.5px] tracking-widest uppercase opacity-60">Experiência</p>
            <p>CITI — product design e design system</p>
            <p>Freelance — identidade e interface</p>
          </div>
          <div>
            <p className="font-mono text-[9.5px] tracking-widest uppercase opacity-60">Habilidades</p>
            <p>Pesquisa, IA, UI, prototipação, design system, motion básico</p>
          </div>
        </div>
      </div>
      <p className="pt-4 font-mono text-[10px] text-muted-foreground">
        troque este bloco por um &lt;a&gt; para o PDF real em /public
      </p>
    </Pane>
  );
}

/* ----------------------------------- apps --------------------------------- */

function AppChrome({
  toolbar,
  children,
  footer,
}: {
  toolbar: string[];
  children: React.ReactNode;
  footer?: string;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b border-border px-4 py-2">
        {toolbar.map((t) => (
          <span key={t} className="font-mono text-[10px] tracking-wide text-muted-foreground">
            {t}
          </span>
        ))}
      </div>
      <div className="min-h-0 flex-1">{children}</div>
      {footer && (
        <div className="shrink-0 border-t border-border px-4 py-1.5 font-mono text-[9.5px] text-muted-foreground">
          {footer}
        </div>
      )}
    </div>
  );
}

function SwatchCanvas({
  tiles,
  ratio = "aspect-[4/3]",
}: {
  tiles: { label: string; css: string; note?: string }[];
  ratio?: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3">
      {tiles.map((t) => (
        <button
          key={t.label}
          type="button"
          data-cursor="item"
          onClick={() => setActive(active === t.label ? null : t.label)}
          className={`${ratio} grain group relative overflow-hidden rounded-lg border border-border text-left transition-transform hover:-translate-y-0.5`}
        >
          <span className="absolute inset-0" style={{ background: t.css }} />
          <span className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 bg-[oklch(0.12_0.014_265_/_0.72)] px-2 py-1.5">
            <span className="font-mono text-[9.5px] text-foreground/90">{t.label}</span>
            {active === t.label && t.note && (
              <span className="font-mono text-[9px] leading-snug text-muted-foreground">{t.note}</span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}

function FigmaApp() {
  const { openItem } = useDesktop();
  const files = [
    ["Guardiã — app", "guardia", "142 frames"],
    ["CITI — design system", "citi", "88 frames"],
    ["Alimentacast — capas", "alimentacast", "36 frames"],
  ] as const;
  return (
    <AppChrome toolbar={["Recentes", "Rascunhos", "Times"]} footer="autosave: sempre. memória: nem tanto.">
      <div className="flex flex-col p-4">
        {files.map(([name, id, meta]) => (
          <button
            key={id}
            type="button"
            data-cursor="item"
            onClick={(e) => {
              const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
              openItem(id, { x: r.left, y: r.top, w: r.width, h: r.height });
            }}
            className="flex items-center gap-4 rounded-lg border border-transparent px-3 py-3 text-left transition-colors hover:border-border hover:bg-[oklch(1_0_0_/_0.04)]"
          >
            <span
              className="h-10 w-14 shrink-0 rounded-md border border-border"
              style={{
                background:
                  "linear-gradient(120deg, oklch(0.3 0.05 250), oklch(0.26 0.04 40) 70%, oklch(0.2 0.014 265))",
              }}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] text-foreground/90">{name}</span>
              <span className="block font-mono text-[9.5px] text-muted-foreground">{meta}</span>
            </span>
            <span className="font-mono text-[9.5px] text-muted-foreground">abrir case →</span>
          </button>
        ))}
      </div>
    </AppChrome>
  );
}

function PhotoshopApp() {
  return (
    <AppChrome toolbar={["Estudos", "Cor", "Grão"]} footer="camadas: 41 · nomes de camada: 'copy 3'">
      <SwatchCanvas
        tiles={[
          { label: "flash_01.jpg", css: "linear-gradient(150deg, oklch(0.4 0.03 250), oklch(0.2 0.014 265))", note: "estudo de flash direto e sombra dura" },
          { label: "grao_papel.png", css: "linear-gradient(20deg, oklch(0.34 0.02 85), oklch(0.18 0.014 265))", note: "textura escaneada de papel" },
          { label: "azul_meia_noite", css: "linear-gradient(200deg, oklch(0.32 0.07 250), oklch(0.14 0.02 265))" },
          { label: "terracota_teste", css: "linear-gradient(160deg, oklch(0.44 0.1 40), oklch(0.2 0.02 30))", note: "paleta que voltou em 3 projetos" },
          { label: "contraste_v2", css: "linear-gradient(90deg, oklch(0.85 0.02 85), oklch(0.2 0.014 265))" },
          { label: "sem_titulo", css: "linear-gradient(300deg, oklch(0.36 0.06 155), oklch(0.16 0.014 265))", note: "não sei o que era, mas guardei" },
        ]}
      />
    </AppChrome>
  );
}

function IllustratorApp() {
  return (
    <AppChrome toolbar={["Vetores", "Tipografia", "Marcas"]} footer="pontos de ancoragem: mais do que o necessário">
      <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3">
        {["Alimentacast", "Guardiã", "CITI", "estudo_01", "monograma_AL", "grade_editorial"].map(
          (label, i) => (
            <div
              key={label}
              className="grain relative aspect-square overflow-hidden rounded-lg border border-border bg-[oklch(0.2_0.014_265)]"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
                {i % 3 === 0 && (
                  <g stroke="var(--hue-yellow)" strokeWidth="1.2" fill="none">
                    <circle cx="50" cy="50" r="28" />
                    <path d="M22 50h56M50 22v56" />
                  </g>
                )}
                {i % 3 === 1 && (
                  <g stroke="var(--hue-terracotta)" strokeWidth="1.2" fill="none">
                    <path d="M20 78 50 22l30 56Z" />
                    <path d="M34 60h32" />
                  </g>
                )}
                {i % 3 === 2 && (
                  <g stroke="var(--hue-sky)" strokeWidth="1.2" fill="none">
                    <rect x="24" y="24" width="52" height="52" />
                    <path d="M24 50h52" />
                  </g>
                )}
              </svg>
              <span className="absolute bottom-1.5 left-2 font-mono text-[9px] text-foreground/70">
                {label}.ai
              </span>
            </div>
          ),
        )}
      </div>
    </AppChrome>
  );
}

function CanvaApp() {
  return (
    <AppChrome toolbar={["Rápido", "Social", "Slides"]} footer="usado quando o prazo era ontem">
      <Pane className="py-5">
        <Body>
          Canva entra quando a entrega é para agora: carrossel de aula, slide de apresentação, aviso
          de evento. Não é onde eu desenho sistema — é onde eu resolvo o dia.
        </Body>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["carrossel_aula", "slide_defesa", "aviso_evento"].map((n) => (
            <div
              key={n}
              className="grain aspect-[4/5] rounded-md border border-border"
              style={{ background: "linear-gradient(160deg, oklch(0.3 0.04 225), oklch(0.19 0.014 265))" }}
            >
              <span className="mt-auto block px-2 pt-[70%] font-mono text-[8.5px] text-foreground/70">
                {n}
              </span>
            </div>
          ))}
        </div>
      </Pane>
    </AppChrome>
  );
}

function FigJamApp() {
  const notes = [
    ["e se a pessoa não quiser ler nada?", "pink"],
    ["3 toques é muito?", "yellow"],
    ["ninguém clica em 'saiba mais'", "sky"],
    ["cortar metade do onboarding", "green"],
    ["escrever antes de desenhar", "terracotta"],
  ] as const;
  return (
    <AppChrome toolbar={["Board", "Post-its", "Votos"]} footer="board bagunçado é board honesto">
      <div className="relative h-full min-h-[280px] p-4">
        {notes.map(([text, hue], i) => (
          <div
            key={text}
            className="absolute w-[130px] rounded-sm p-2.5 font-mono text-[10px] leading-snug shadow-widget"
            style={{
              background: `color-mix(in oklab, var(--hue-${hue}) 70%, oklch(0.2 0.014 265))`,
              color: "oklch(0.16 0.014 265)",
              left: `${8 + i * 16}%`,
              top: `${12 + (i % 3) * 26}%`,
              transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (2 + i)}deg)`,
            }}
          >
            {text}
          </div>
        ))}
      </div>
    </AppChrome>
  );
}

function BlenderApp() {
  return (
    <AppChrome toolbar={["Cena", "Render", "Materiais"]} footer="render em 12%. sempre em 12%.">
      <SwatchCanvas
        ratio="aspect-square"
        tiles={[
          { label: "objeto_01.blend", css: "radial-gradient(70% 70% at 40% 30%, oklch(0.45 0.04 250), oklch(0.15 0.014 265))", note: "estudo de luz suave" },
          { label: "vidro_teste", css: "radial-gradient(60% 60% at 60% 40%, oklch(0.5 0.05 225), oklch(0.16 0.014 265))" },
          { label: "sala_pequena", css: "radial-gradient(80% 60% at 50% 80%, oklch(0.42 0.07 40), oklch(0.15 0.02 30))", note: "primeiro render que não deu errado" },
          { label: "tipo_3d", css: "radial-gradient(60% 60% at 30% 60%, oklch(0.5 0.03 85), oklch(0.16 0.014 265))" },
        ]}
      />
    </AppChrome>
  );
}

function VSCodeApp() {
  const lines = [
    ["const", " ana = {"],
    ["", "  role: 'product designer',"],
    ["", "  focus: ['ux', 'ui', 'sistemas'],"],
    ["", "  sleep: false,"],
    ["", "  desktop: 'este aqui',"],
    ["", "};"],
    ["", ""],
    ["function", " Portfolio() {"],
    ["", "  // se você está lendo isto, oi"],
    ["", "  return <Desktop owner={ana} />;"],
    ["", "}"],
  ];
  return (
    <AppChrome toolbar={["portfolio.tsx", "styles.css", "TODO.md"]} footer="problemas: 0 · TODO: 14">
      <div className="flex h-full font-mono text-[12px] leading-[1.9]">
        <div className="shrink-0 border-r border-border px-3 py-4 text-right text-muted-foreground/60">
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="min-w-0 flex-1 overflow-x-auto px-4 py-4 text-foreground/85">
          {lines.map(([kw, rest], i) => (
            <div key={i}>
              <span className="text-hue-pink">{kw}</span>
              <span className={rest?.trim().startsWith("//") ? "text-muted-foreground italic" : ""}>
                {rest}
              </span>
            </div>
          ))}
        </pre>
      </div>
    </AppChrome>
  );
}

function GitHubApp() {
  const repos = [
    ["ana-desktop", "TypeScript", "este portfólio, versionado com carinho"],
    ["design-tokens-citi", "CSS", "tokens de cor e tipografia do sistema"],
    ["experimentos-ui", "TypeScript", "componentes que nasceram de curiosidade"],
  ];
  return (
    <AppChrome toolbar={["Repositories", "Stars", "Commits"]} footer="commits com mensagem 'ajustes' — desculpa">
      <div className="flex flex-col gap-2 p-4">
        {repos.map(([name, lang, desc]) => (
          <div key={name} className="rounded-lg border border-border p-3">
            <p className="font-mono text-[12.5px] text-hue-sky">{name}</p>
            <p className="pt-1 text-[12.5px] leading-relaxed text-foreground/70">{desc}</p>
            <p className="pt-2 font-mono text-[9.5px] text-muted-foreground">{lang}</p>
          </div>
        ))}
      </div>
    </AppChrome>
  );
}

function LovableApp() {
  return (
    <AppChrome toolbar={["Experimentos", "Prompts", "Notas"]} footer="tecnologia como material de design">
      <Pane className="py-5">
        <Kicker>process / experimentação</Kicker>
        <Title>Design com IA no meio</Title>
        <Body>
          Uso IA como ferramenta de prototipação: transformar ideia em coisa clicável no mesmo dia,
          testar com gente real, e só depois decidir se vale desenhar direito. Este desktop começou
          assim — uma frase, um protótipo feio, muitas correções.
        </Body>
        <div className="mt-4 flex flex-col gap-2">
          {[
            "prompt como briefing: se não consigo escrever, não entendi o problema",
            "protótipo funcional > mockup bonito na fase de descoberta",
            "IA acelera a parte chata; a decisão de design continua minha",
          ].map((t) => (
            <p
              key={t}
              className="rounded-lg border border-border bg-[oklch(0.72_0.11_350_/_0.07)] px-3 py-2 text-[13px] leading-relaxed text-foreground/80"
            >
              {t}
            </p>
          ))}
        </div>
      </Pane>
    </AppChrome>
  );
}

/* --------------------------- files & easter eggs -------------------------- */

function TextFile({ lines, title }: { title: string; lines: string[] }) {
  return (
    <div className="p-5 font-mono text-[12px] leading-[1.9] text-foreground/85">
      <p className="label-mono pb-3">{title}</p>
      {lines.map((l, i) => (
        <p key={i} className={l.startsWith("#") ? "pt-3 text-cream" : ""}>
          {l}
        </p>
      ))}
    </div>
  );
}

function NaoAbraFile() {
  const { discover } = useDesktop();
  const [stage, setStage] = useState(0);
  discover("nao-abra");
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="font-display text-[26px] text-cream">
        {stage === 0 && "eu pedi para não abrir."}
        {stage === 1 && "ok. você é curiosa. anotado."}
        {stage === 2 && "não tem nada aqui. era só um teste de caráter."}
        {stage >= 3 && "tá, tem uma coisa: eu renomeio arquivos por medo de perdê-los."}
      </p>
      <button
        type="button"
        onClick={() => setStage((s) => s + 1)}
        className="rounded-md border border-border px-3 py-1.5 font-mono text-[10.5px] text-muted-foreground transition-colors hover:bg-[oklch(1_0_0_/_0.07)]"
      >
        {stage >= 3 ? "fechar e fingir que não viu" : "continuar mesmo assim"}
      </button>
    </div>
  );
}

function SecretFolder() {
  const { discover } = useDesktop();
  discover("secret");
  return (
    <Pane>
      <Kicker>???</Kicker>
      <Title>pasta sem nome</Title>
      <Body>
        Toda pessoa que trabalha com design tem uma pasta assim: arquivos sem contexto, referências
        que fazem sentido só para ela, um print de conversa de 2019.
      </Body>
      <div className="mt-5 flex flex-col gap-2 font-mono text-[11.5px] text-foreground/75">
        {[
          "print_conversa_2019.png",
          "ideia_que_nao_deu_certo.fig",
          "musica_para_ouvir_editando.txt",
          "coisa_que_eu_ainda_vou_fazer.md",
        ].map((f) => (
          <p key={f} className="rounded-md border border-dashed border-border px-3 py-2">
            {f}
          </p>
        ))}
      </div>
      <p className="pt-5 font-mono text-[10px] text-muted-foreground italic">
        você encontrou isto sozinha. considere isso um pequeno acordo entre nós.
      </p>
    </Pane>
  );
}

function TrashWindow() {
  const { discover } = useDesktop();
  discover("trash");
  return (
    <Pane>
      <Kicker>lixeira · 5 itens</Kicker>
      <Title>Coisas que não sobreviveram</Title>
      <div className="mt-4 flex flex-col gap-2 font-mono text-[11.5px] text-foreground/75">
        {[
          ["hero_section.fig", "não combinava com nada disto aqui"],
          ["paleta_roxa_gradiente.png", "todo mundo já usou"],
          ["texto_sobre_mim_v1.txt", "'designer apaixonada por inovação' — deletado com razão"],
          ["navbar.fig", "não precisava existir"],
          ["template_saas.fig", "sem comentários"],
        ].map(([f, why]) => (
          <div key={f} className="rounded-md border border-border px-3 py-2">
            <p className="text-foreground/85 line-through decoration-muted-foreground/60">{f}</p>
            <p className="pt-1 text-[10px] text-muted-foreground italic">{why}</p>
          </div>
        ))}
      </div>
      <p className="pt-5 font-mono text-[10px] text-muted-foreground">
        a lixeira não esvazia. é um arquivo histórico.
      </p>
    </Pane>
  );
}

function ImageFile({ title, note }: { title: string; note: string }) {
  return (
    <div className="p-5">
      <Kicker>{title}</Kicker>
      <div className="grid grid-cols-3 gap-2">
        {[
          "linear-gradient(140deg, oklch(0.42 0.06 250), oklch(0.18 0.014 265))",
          "linear-gradient(20deg, oklch(0.4 0.08 40), oklch(0.18 0.02 30))",
          "linear-gradient(200deg, oklch(0.38 0.03 85), oklch(0.16 0.014 265))",
          "linear-gradient(90deg, oklch(0.34 0.05 155), oklch(0.16 0.014 265))",
          "linear-gradient(310deg, oklch(0.44 0.07 350), oklch(0.18 0.02 350))",
          "linear-gradient(60deg, oklch(0.36 0.04 225), oklch(0.15 0.014 265))",
        ].map((bg, i) => (
          <div
            key={i}
            className="grain aspect-square rounded-md border border-border"
            style={{ background: bg, transform: `rotate(${i % 2 ? 0.8 : -0.8}deg)` }}
          />
        ))}
      </div>
      <p className="pt-4 font-mono text-[10.5px] leading-relaxed text-muted-foreground">{note}</p>
    </div>
  );
}

function FigFile({ title, lines }: { title: string; lines: string[] }) {
  return (
    <Pane>
      <Kicker>{title}</Kicker>
      <div className="flex flex-col gap-2 pt-1 font-mono text-[11.5px] text-foreground/80">
        {lines.map((l) => (
          <p key={l} className="rounded-md border border-border px-3 py-2">
            {l}
          </p>
        ))}
      </div>
    </Pane>
  );
}

/* -------------------------------- registry -------------------------------- */

export function getWindowContent(id: string): React.ReactNode {
  if (CASES[id]) return <ProjectCase data={CASES[id]} />;

  switch (id) {
    case "projects":
      return (
        <FolderListing
          ids={["guardia", "citi", "alimentacast", "other-projects"]}
          note="duplo clique em qualquer projeto abre o case completo."
        />
      );
    case "archive":
      return (
        <FolderListing
          ids={["moodboard", "sketches", "final-final", "estudos-tipo"]}
          note="arquivo pessoal: coisas guardadas sem plano de uso."
        />
      );
    case "other-projects":
      return (
        <Pane>
          <Kicker>outros projetos</Kicker>
          <Title>Coisas menores</Title>
          <div className="mt-4 flex flex-col gap-3">
            {[
              ["Sistema de cartazes", "Estudo de grade e tipografia para eventos de faculdade."],
              ["App de leitura", "Exercício pessoal de UI focado em estados vazios."],
              ["Rebrand imaginário", "Redesenho de uma marca que eu gosto, sem cliente e sem prazo."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-lg border border-border p-3">
                <p className="text-[13.5px] text-foreground/90">{t}</p>
                <p className="pt-1 text-[12.5px] leading-relaxed text-foreground/65">{d}</p>
              </div>
            ))}
          </div>
        </Pane>
      );
    case "about":
      return <AboutWindow />;
    case "experience":
      return <ExperienceWindow />;
    case "contact":
      return <ContactWindow />;
    case "resume":
      return <ResumeWindow />;

    case "figma":
      return <FigmaApp />;
    case "photoshop":
      return <PhotoshopApp />;
    case "illustrator":
      return <IllustratorApp />;
    case "canva":
      return <CanvaApp />;
    case "figjam":
      return <FigJamApp />;
    case "blender":
      return <BlenderApp />;
    case "vscode":
      return <VSCodeApp />;
    case "github":
      return <GitHubApp />;
    case "lovable":
      return <LovableApp />;

    case "ideas":
      return (
        <TextFile
          title="ideas.txt — modificado às 03:41"
          lines={[
            "# coisas para fazer um dia",
            "- um site que pareça um lugar, não uma página",
            "- tipografia grande sem gritar",
            "- interface que envelhece bem",
            "# coisas para parar de fazer",
            "- abrir 40 abas de referência",
            "- chamar de 'final' a versão 3",
          ]}
        />
      );
    case "favorites":
      return (
        <TextFile
          title="favorites.txt"
          lines={[
            "# cores",
            "azul meia-noite, terracota, off-white",
            "# fontes",
            "serif com serifa afiada + mono pequena",
            "# detalhes",
            "grão, sombra longa, borda de 1px",
            "# hábitos",
            "trabalhar com a luz baixa",
          ]}
        />
      );
    case "moodboard":
      return (
        <ImageFile
          title="moodboard.png"
          note="recortes de fotografia com flash, papel escaneado e interfaces antigas. serve como temperatura, não como referência literal."
        />
      );
    case "estudos-tipo":
      return (
        <ImageFile
          title="estudos_tipografia.png"
          note="testes de escala em miniatura de 56px — se não funciona pequeno, não funciona."
        />
      );
    case "sketches":
      return (
        <FigFile
          title="sketches.fig — 132 frames"
          lines={[
            "frame 1 — desenho de 40 segundos",
            "frame 12 — a mesma coisa, mais limpa",
            "frame 48 — ideia descartada (guardada)",
            "frame 132 — o que virou projeto",
          ]}
        />
      );
    case "final-final":
      return (
        <FigFile
          title="final_final_agoraVai.fig"
          lines={[
            "final.fig",
            "final_v2.fig",
            "final_ok.fig",
            "final_final.fig",
            "final_final_agoraVai.fig  ← você está aqui",
            "final_final_agoraVai_ajuste.fig (existe, mas fingimos que não)",
          ]}
        />
      );
    case "nao-abra":
      return <NaoAbraFile />;
    case "secret":
      return <SecretFolder />;
    case "trash":
      return <TrashWindow />;
    default:
      return (
        <Pane>
          <Title>Arquivo vazio</Title>
          <Body>Nada por aqui — ainda.</Body>
        </Pane>
      );
  }
}

export const SECRET_KEYS = ["nao-abra", "secret", "trash", "about-footnote", "wallpaper-dot"];
