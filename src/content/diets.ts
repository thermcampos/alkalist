import { ContentTopic } from "@/types/content"

// Conteúdo placeholder — a ser revisado pelo especialista (SME).
export const dietsIntro =
  "Conheça as principais dietas abordadas pelo AlkaList e escolha a que melhor se adapta ao seu momento."

export const diets: ContentTopic[] = [
  {
    id: "alcalina",
    title: "Dieta Alcalina",
    summary: "Foco em alimentos que ajudam a manter o pH do corpo equilibrado.",
    sections: [
      {
        heading: "O que é",
        paragraphs: [
          "A dieta alcalina foca em ingerir alimentos que ajudam a manter o pH do sangue equilibrado, priorizando frutas, vegetais e alimentos naturais.",
          "Texto placeholder: descrição detalhada a ser escrita pelo especialista.",
        ],
      },
      {
        heading: "Proporções recomendadas",
        paragraphs: ["Para uma vida saudável, recomenda-se o consumo balanceado entre alimentos alcalinos e ácidos."],
        bullets: [
          "Rotina balanceada: em torno de 60% alcalinos e 40% ácidos",
          "Período de limpeza: em torno de 80% alcalinos e 20% ácidos",
        ],
      },
      {
        heading: "O que evitar",
        paragraphs: ["Texto placeholder: processados, industrializados e alimentos ácidos devem ser limitados."],
      },
    ],
  },
  {
    id: "vegana",
    title: "Dieta Vegana",
    summary: "Alimentação sem nenhum ingrediente de origem animal.",
    sections: [
      {
        heading: "O que é",
        paragraphs: [
          "Texto placeholder: a dieta vegana exclui carnes, laticínios, ovos, mel e demais derivados de origem animal.",
        ],
      },
      {
        heading: "Pontos de atenção",
        paragraphs: ["Texto placeholder: nutrientes que merecem atenção e acompanhamento."],
        bullets: ["Vitamina B12", "Ferro", "Ômega-3", "Cálcio"],
      },
      {
        heading: "Relação com a dieta alcalina",
        paragraphs: ["Texto placeholder: pontos em comum e diferenças entre as duas dietas."],
      },
    ],
  },
  {
    id: "cetogenica",
    title: "Dieta Cetogênica",
    summary: "Baixo consumo de carboidratos e alto consumo de gorduras.",
    sections: [
      {
        heading: "O que é",
        paragraphs: [
          "Texto placeholder: a dieta cetogênica reduz drasticamente os carboidratos para levar o corpo a usar gordura como principal fonte de energia (cetose).",
        ],
      },
      {
        heading: "Pontos de atenção",
        paragraphs: ["Texto placeholder: acompanhamento profissional é recomendado."],
        bullets: ["Adaptação inicial", "Ingestão de eletrólitos", "Qualidade das gorduras"],
      },
      {
        heading: "Relação com a dieta alcalina",
        paragraphs: ["Texto placeholder: pontos em comum e diferenças entre as duas dietas."],
      },
    ],
  },
]
