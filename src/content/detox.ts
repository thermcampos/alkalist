import { ContentTopic } from "@/types/content"

// Conteúdo placeholder — a ser revisado pelo especialista (SME).
export const detoxIntro =
  "Entenda o que é a desintoxicação, quais elementos ajudam na limpeza do organismo e o que evitar durante o período."

export const detoxTopics: ContentTopic[] = [
  {
    id: "o-que-e",
    title: "O que é desintoxicação",
    summary: "Remoção de metais pesados e toxinas acumuladas ao longo do tempo.",
    sections: [
      {
        heading: "Visão geral",
        paragraphs: [
          "A remoção de metais pesados como alumínio, mercúrio, chumbo e outros é essencial para a saúde. Estes elementos podem se acumular no organismo ao longo do tempo, causando diversos problemas.",
          "A desintoxicação natural ajuda a eliminar estas toxinas e restaurar o equilíbrio corporal.",
        ],
      },
      {
        heading: "Período de limpeza",
        paragraphs: ["Durante a limpeza, recomenda-se em torno de 80% de alimentos alcalinos e 20% de ácidos."],
      },
    ],
  },
  {
    id: "agentes",
    title: "Agentes naturais de desintoxicação",
    summary: "Elementos que auxiliam o organismo a se limpar.",
    sections: [
      {
        heading: "Lista de agentes",
        paragraphs: [
          "Estes complementos naturais trabalham em sinergia para purificar o organismo, fortalecer o sistema imunológico e promover o equilíbrio alcalino do corpo.",
          "Confira a seção de Lista de Compras para saber mais sobre cada um."
        ],
        bullets: [
          "Zeólita: rocha vulcânica que absorve metais pesados e toxinas através da sua estrutura microporosa.",
          "Magnésio: mineral essencial que auxilia em mais de 300 reações bioquímicas no organismo.",
          "Prata Coloidal: suporte natural para o sistema imunológico com propriedades antibacterianas.",
          "Carvão Ativado: adsorvente natural que elimina toxinas e impurezas do trato digestivo.",
          "Chlorella: alga verde rica em clorofila que se liga a metais pesados e facilita sua eliminação.",
          "Spirulina: superalimento rico em nutrientes que auxilia na desintoxicação e fortalece a imunidade.",
          "Sementes de Chia: ricas em ômega-3 e fibras, auxiliam na limpeza intestinal e absorção de toxinas.",
        ],
      },
    ],
  },
]
