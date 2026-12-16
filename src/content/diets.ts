import { ContentTopic } from "@/types/content"

// Conteúdo placeholder — a ser revisado pelo especialista (SME).
export const dietsIntro =
  "Conheça as principais dietas abordadas pelo AlkaList e escolha a que melhor se adapta ao seu momento."

export const diets: ContentTopic[] = [
  {
    id: "alcalina",
    title: "Dieta Alcalina",
    summary: "Foco em alimentos que ajudam a manter o pH do sangue e do corpo alcalinos. Clique para saber mais.",
    sections: [
      {
        heading: "O que é",
        paragraphs: [
          "A dieta alcalina foca em ingerir alimentos que contribuem para um pH do sangue alcalino, 7 ou mais, priorizando frutas, vegetais e alimentos naturais.",
          "Existem estudos nos Estados Unidos e Europa que mostram melhoras absolutas em vários tipos de doenças, quadros de infecção, e combate a parasitas em geral.",
          "Por ser uma dieta altamente restritiva, é vital o acompanhamento de um profissional de nutrição, médico, ou equivalente, capaz de fazer as análises necessárias e indicar o tratamento adequado, seguido de suplementos e vitaminas que devem ser ingeridas durante o período de tratamento.",
          "Existe também um tratamento específico para certos grupos de doenças graves, criado há alguns anos nos Estados Unidos e Europa, difundido no Brasil pelo Dr. Jimmy Albuquerque, chamado Análise do Sangue Vivo, que faz uso desta dieta no processo de tratamento.",
        ],
      },
      {
        heading: "Proporções recomendadas",
        paragraphs: ["Para uma vida saudável, recomenda-se o consumo balanceado entre alimentos alcalinos e ácidos."],
        bullets: [
          "Cerca de 60% de alimentos alcalinos e 40% alimentos ácidos",
          "Em período de limpeza ou tratamento: deve-se ingerir 80% de alimentos alcalinos e 20% de alimentos ácidos",
        ],
      },
      {
        heading: "O que evitar",
        paragraphs: [
          "A lista de alimentos pode variar de profissional para profissional, mas em geral, retira-se todo alimentos:",
          "Industrializados e processados",
          "Açúcares",
          "Álcool",
          "Farinhas",
          "Carne vermelha",
          "Glúten - frequentemente relacionado a inflamações",
          "Óleos e frituras - Soja, Girassol, Canola",
          "Entre outras coisas. Veja a lista completa clicando em 'Alimentos' no topo da página e selecione 'Limpeza'"
        ],
      },
    ],
  },
  {
    id: "vegana",
    title: "Dieta Vegana",
    summary: "Alimentação sem nenhum ingrediente de origem animal. Clique para ver mais.",
    sections: [
      {
        heading: "O que é",
        paragraphs: [
          "O Veganismo em sí é um estilo de vida que tem como objetivo excluir o uso de qualquer coisa que tenha origem animal, como alimentos, roupas, pelos naturais e assim por diante.",
          "Porém o objetivo aqui, voltado pra dieta, é esclarecer e dar mais informações a respeito da alimentação.",
          "Uma dieta vegana se resume em consumo de alimentos de origem vegetal, como cereais, leguminosas, frutas, vegetais, tubérculos, óleos vegetais, sementes, e oleaginosas, por exemplo.",
          "Diferente do que se pensa, uma dieta vegana pode ser bem equilibrada e fornecer todas as vitaminas, minerais, e aminoácidos necessários para uma boa saúde.",
          "O grande ponto do veganismo consiste em 1) aderir aos alimentos vegetais, aprender a gostar e 2) descobrir ou encontrar os alimentos que mais se adequam ao nosso gosto."
        ],
      },
      {
        heading: "Pontos de atenção",
        paragraphs: ["Assim como na dieta carnívora, no veganismo também é importante cuidar para se manter um nível adequado de vitaminas e minerais, tais como:"],
        bullets: [
          "Vitamina B12",
          "Ferro",
          "Ômega-3",
          "Cálcio",
          "Vitamina D",
          "Estes são os principais, mas a lista é extensa, inclu vitaminas A, E, K2, e outros minerais."
        ],
      },
      {
        heading: "Relação com a dieta alcalina",
        paragraphs: [
          "A dieta vegana tem certa facilidade em se adequar com a dieta Alcalina por não ingerir leite, carne vermelha, porém é preciso ter cuidado com alimentos que são veganos, porém industrializados, tais como",
          "Refrigerantes e Coca Cola",
          "Queijos e cremes veganos industrializados",
          "Açúcares, farinhas e etc",
          "Alcool",
          "Entre outros alimentos, veja a lista no item acima 'Dieta Alcalina'"
        ],
      },
    ],
  },
  {
    id: "cetogenica",
    title: "Dieta Cetogênica",
    summary: "Em resumo, é uam dieta com baixo consumo de carboidratos e alto consumo de gorduras. Clique para expandir.",
    sections: [
      {
        heading: "O que é",
        paragraphs: [
          "A dieta cetogênica, ou dieta keto, é uma dieta com baixo teor de carboidratos e alto teor de gorduras, o que faz com o que corpo use a gordura como principal fonte de energia em vez de açúcar, por meio de um processo chamado cetose.",
          "Para atingir a cetose, o consumo de pão, arroz, macarrão, açúcar e frutas é muito reduzido, e a ingestão de carnes, ovos, queijos e gorduras saudáveis é aumentada.",
          "Porém é preciso ter cuidado, por isso recomenda-se sempre o acompanhamento de um profissional de nutrição ou médico.",
          "Alguns dos alimentos permitidos são carnes, peixes e frutos do mar, vegetais low-carb como espinafre, alface, brócolis, cebola, agrião, pepino, abobrinha, couve-flor, tomate, pimentão, e brotos, frutas low-carb como mirtilo, morango, framboesa, cereja, coco e abacate, embutidos como presunto, linguiça, salame, óleos e gurduras como azeites, óleo de girassol, de uva, de abacate, óleo de coco, manteiga, creme de leite, oleaginosas e castanhas, sementes, laticícios como iogurte, creme de leite, queijo brie, parmesão, feta, cheddar, muçarela e bebidas sem álcool",
        ],
      },
      {
        heading: "Pontos de atenção",
        paragraphs: [
          "Como em qualquer dieta que não estamos habituados, é natural surgir dificuldades e desafios, por isso reforçamos a importância de acompanhamento profissional.",
          "Alguns riscos mais comums são:",
          "Sintomas iniciais como fadiga, dor de cabeça, náuseas e constipação durante a fase de adaptação",
          "Aumento de colesterol LDL em algumas pessoas, o que aumenta o risco de doenças cardiovasculares no longo prazo",
          "Risco de deficiência de vitaminas e minerais, como vitamina C, D, magnésio",
          "Maior risco de pedras nos rins, principalmente em crianças",
          "A dieta cetogênica não deve ser feita por pessoas com insuficiência hepática ou renal, ou problemas cardíacos.",
          "Esteja atente à:"
        ],
        bullets: ["Adaptação inicial", "Ingestão de eletrólitos", "Qualidade das gorduras"],
      },
      {
        heading: "Relação com a dieta alcalina",
        paragraphs: [
          "A dieta cetogênica conflita em sua maioria com a dieta alcalina, de forma que não é possível fazer as duas ao mesmo tempo.",
          "Ambas dietas tem seus protocolos e restrições, por isso é importante fazer a que for mais adequada com suas necessidades e saúde.",
          "Estudos recentes relacionam a dieta cetogênica com melhoras significativas e até cura de certos quadros inflamatórios e doenças, assim como a dieta alcalina."
        ],
      },
    ],
  },
]
