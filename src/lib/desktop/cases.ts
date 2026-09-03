import type { CaseData } from "@/components/desktop/ProjectCase";

/**
 * Conteúdo dos cases — escrito para ser editado por Ana.
 * Estrutura fixa: contexto → problema → objetivo → pesquisa → processo →
 * ideação → wireframes → prototipação → solução → resultado → aprendizados.
 */
export const CASES: Record<string, CaseData> = {
  guardia: {
    title: "Guardiã",
    subtitle:
      "Um aplicativo de rede de apoio e segurança pessoal, pensado para o momento em que ninguém tem paciência para ler uma interface.",
    role: "UX/UI Design, pesquisa, protótipo",
    year: "2025",
    tools: ["Figma", "FigJam", "Illustrator"],
    accent: "var(--hue-terracotta)",
    sections: [
      {
        label: "Contexto",
        body: "Guardiã nasceu de conversas sobre o trajeto de volta para casa: o grupo de mensagens improvisado, a localização compartilhada às pressas, o print do carro do motorista. Um comportamento coletivo que já existia e não tinha ferramenta própria.",
      },
      {
        label: "Problema",
        body: "As soluções disponíveis pedem atenção demais em um momento de atenção mínima. Cadastro longo, permissões confusas, botões escondidos em menus. Em situação de risco, a interface competia com a pessoa.",
      },
      {
        label: "Objetivo",
        body: "Reduzir a distância entre a intenção e a ação: acionar a rede de apoio em menos de três toques, sem depender de leitura.",
        bullets: [
          "acionamento em até 3 toques",
          "funcionar com uma mão e a tela quase apagada",
          "linguagem que não assusta quem instala por prevenção",
        ],
      },
      {
        label: "Pesquisa",
        body: "12 entrevistas curtas com mulheres entre 18 e 34 anos, análise de 4 aplicativos concorrentes e leitura de relatos públicos. O achado principal: quase todas já tinham um ritual próprio de segurança — o produto precisava formalizar o ritual, não substituí-lo.",
      },
      {
        label: "Processo",
        body: "Mapeei jornadas em dois estados emocionais distintos — 'planejando o trajeto' e 'algo está errado' — porque o mesmo aplicativo precisava servir dois modos de leitura completamente diferentes.",
      },
      {
        label: "Ideação",
        body: "Sessões de crazy 8s em FigJam geraram três direções: assistente conversacional, botão físico e mapa de confiança. A direção escolhida combinou botão persistente com mapa secundário.",
      },
      {
        label: "Wireframes",
        body: "Wireframes de baixa fidelidade em escala de cinza, testados impressos e no celular. Nesta etapa cortei metade das telas: onboarding de 6 passos virou 2.",
      },
      {
        label: "Prototipação",
        body: "Protótipo navegável no Figma com estados de erro, sem sinal e bateria baixa. Testei com 6 pessoas, cronometrando o tempo até o acionamento.",
      },
      {
        label: "Solução",
        body: "Um botão de acionamento fixo, uma rede de confiança com nomes e fotos reais, e mensagens automáticas pré-escritas que a pessoa revisa uma única vez, quando está calma.",
      },
      {
        label: "Resultado",
        body: "Tempo médio até o acionamento caiu de 11s para 4s no teste com protótipo. Todos os participantes conseguiram completar o fluxo sem instrução.",
      },
      {
        label: "Aprendizados",
        body: "Aprendi que design de segurança é, em grande parte, design de escrita. As decisões mais importantes do projeto foram sobre palavras, não sobre telas.",
      },
    ],
  },

  citi: {
    title: "CITI",
    subtitle:
      "Reorganização da experiência digital de um centro de tecnologia — de um site institucional para um produto que as pessoas realmente usam.",
    role: "Product Design, design system",
    year: "2025",
    tools: ["Figma", "VS Code", "Lovable"],
    accent: "var(--hue-blue)",
    sections: [
      {
        label: "Contexto",
        body: "O CITI tinha muitas páginas e pouca hierarquia: informação institucional, processos internos e conteúdo para estudantes disputavam o mesmo espaço.",
      },
      {
        label: "Problema",
        body: "Ninguém encontrava nada em menos de dois cliques errados. A navegação refletia o organograma, não as tarefas.",
      },
      {
        label: "Objetivo",
        body: "Reestruturar a arquitetura de informação em torno de intenções e criar um sistema visual que outras pessoas pudessem manter sem mim.",
      },
      {
        label: "Pesquisa",
        body: "Card sorting com 15 participantes, análise de fluxo de páginas e entrevistas com quem publicava conteúdo — porque o gargalo real estava na publicação.",
      },
      {
        label: "Processo",
        body: "Auditoria de 60+ páginas, agrupamento por tarefa, definição de 4 seções principais e de um inventário de componentes.",
      },
      {
        label: "Ideação",
        body: "Testei duas direções: portal denso com muita entrada de conteúdo, e uma home enxuta com busca protagonista. A segunda ganhou nos testes de tarefa.",
      },
      {
        label: "Wireframes",
        body: "Grade de 12 colunas, três templates que cobrem 90% dos casos e regras explícitas de quando não criar uma página nova.",
      },
      {
        label: "Prototipação",
        body: "Design system com tokens de cor, tipografia e espaçamento, documentado no Figma e implementado em componentes reais.",
      },
      {
        label: "Solução",
        body: "Uma base navegável e sustentável: menos páginas, componentes previsíveis e um guia de publicação de uma folha.",
      },
      {
        label: "Resultado",
        body: "Tarefas de busca de informação concluídas por 13 de 15 participantes sem ajuda; tempo de publicação de conteúdo reduzido para metade.",
      },
      {
        label: "Aprendizados",
        body: "Design system não é biblioteca de componentes, é acordo entre pessoas. A parte difícil foi negociar, não desenhar.",
      },
    ],
  },

  alimentacast: {
    title: "Alimentacast",
    subtitle:
      "Identidade e plataforma para um podcast sobre alimentação — som virando objeto visual.",
    role: "Design visual, UI, identidade",
    year: "2024",
    tools: ["Illustrator", "Photoshop", "Figma"],
    accent: "var(--hue-yellow)",
    sections: [
      {
        label: "Contexto",
        body: "Um podcast com episódios ótimos e nenhuma presença visual consistente: cada capa vinha de um lugar diferente.",
      },
      {
        label: "Problema",
        body: "Sem sistema, cada episódio parecia de outro projeto. Isso enfraquecia o reconhecimento nas plataformas de áudio.",
      },
      {
        label: "Objetivo",
        body: "Criar um sistema de capas reproduzível por qualquer pessoa da equipe em menos de 15 minutos por episódio.",
      },
      {
        label: "Pesquisa",
        body: "Levantamento de 30 capas de podcasts de alimentação: quase todas usavam foto de comida saturada. Escolhi o caminho oposto — tipografia e textura.",
      },
      {
        label: "Processo",
        body: "Moodboard editorial, estudos de tipografia condensada e testes de legibilidade nos tamanhos reais de miniatura (56px).",
      },
      {
        label: "Ideação",
        body: "Três sistemas: numeração gigante, colagem analógica e recorte fotográfico. O escolhido mistura numeração e textura de papel.",
      },
      {
        label: "Wireframes",
        body: "Página do episódio com player, transcrição e notas — nessa ordem, porque a transcrição era o conteúdo mais buscado.",
      },
      {
        label: "Prototipação",
        body: "Template de capa com variáveis no Figma e um protótipo da página de episódio com estados de reprodução.",
      },
      {
        label: "Solução",
        body: "Um sistema visual com paleta reduzida, grão de impressão e numeração como elemento principal.",
      },
      {
        label: "Resultado",
        body: "Tempo de produção de capa caiu para cerca de 10 minutos e a linha visual passou a ser reconhecível na grade de aplicativos.",
      },
      {
        label: "Aprendizados",
        body: "Restringir a paleta foi o que deu personalidade. O sistema ficou mais forte quando tirei coisas dele.",
      },
    ],
  },
};
