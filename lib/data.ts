import type { AisleCategory, ScaledIngredient, UnitKind } from "./shopping";

export const EXT = "jpg";
export const img = (n: string) => `/img/${n}.${EXT}`;

const imgOf: Record<string, string> = {
  "peru-assado-manteiga-de-ervas": "peru",
  "salpicao-tradicional-crocante": "salpicao",
  "rabanada-de-brioche-com-especiarias": "rabanada",
  "tender-glaceado-molho-de-laranja": "tender",
  "farofa-natalina-castanhas-bacon": "farofa",
  "arroz-a-grega-de-festa": "arroz",
  "bacalhau-cremoso-de-forno": "bacalhau",
  "pave-de-chocolate-meio-amargo": "pave",
  "pudim-de-leite-condensado-sem-furinhos": "pudim",
};
export const recipeImg = (slug: string) => img(imgOf[slug]);

export type Step = { t: string; use: number[]; min?: number };
export type Recipe = {
  slug: string;
  title: string;
  cat: string;
  role: "main" | "sides" | "salads" | "desserts" | "drinks";
  desc: string;
  free: boolean;
  active: number;
  total: number;
  diff: "Fácil" | "Média" | "Avançada";
  baseServings: number;
  ahead: boolean;
  why: string;
  ings: ScaledIngredient[];
  steps: Step[];
};

const ing = (
  id: string,
  name: string,
  quantity: number,
  unit: UnitKind,
  aisle: AisleCategory,
  scalingMode: "linear" | "damped" | "fixed" = "linear"
): ScaledIngredient => ({
  id,
  name,
  quantity,
  unit,
  aisle,
  dampedScaling: scalingMode === "damped",
  scalingMode,
});

export const TOTAL_CATALOG_COUNT = 42;
export const FREE_RECIPES_COUNT = 9;
export const EXCLUSIVE_RECIPES_COUNT = TOTAL_CATALOG_COUNT - FREE_RECIPES_COUNT;

export const recipes: Recipe[] = [
  {
    slug: "peru-assado-manteiga-de-ervas",
    title: "Peru assado com manteiga de ervas",
    cat: "A ceia perfeita",
    role: "main",
    desc: "Pele dourada e crocante, carne suculenta até o osso. Uma manteiga de alecrim, tomilho e alho sob a pele faz o trabalho de temperar por dentro.",
    free: true,
    active: 40,
    total: 270,
    diff: "Média",
    baseServings: 8,
    ahead: false,
    why: "Salgar o peru na véspera (salmoura seca) retém a umidade e seca a pele. Sem peru fresco, use o congelado totalmente descongelado na geladeira por 48h.",
    ings: [
      ing("peru", "Peru inteiro", 4, "kg", "Açougue", "damped"),
      ing("manteiga", "Manteiga sem sal em pomada", 200, "g", "Laticínios & Ovos"),
      ing("sal", "Sal grosso", 40, "g", "Mercearia", "damped"),
      ing("alecrim", "Alecrim fresco", 20, "g", "Hortifrúti"),
      ing("tomilho", "Tomilho fresco", 15, "g", "Hortifrúti"),
      ing("alho", "Dentes de alho", 6, "un", "Hortifrúti"),
      ing("laranja", "Laranja", 2, "un", "Hortifrúti"),
      ing("vinho", "Vinho branco seco", 250, "ml", "Mercearia", "damped"),
    ],
    steps: [
      { t: "Na véspera, seque bem o peru e esfregue o sal por dentro e por fora. Deixe descoberto na geladeira.", use: [0, 2] },
      { t: "Misture a manteiga com ervas picadas e alho amassado. Solte a pele do peito e espalhe metade da manteiga por baixo.", use: [1, 3, 4, 5] },
      { t: "Recheie a cavidade com laranja em gomos e passe o restante da manteiga por fora. Regue com o vinho.", use: [6, 1, 7] },
      { t: "Asse coberto com papel alumínio a 180 °C.", use: [], min: 150 },
      { t: "Retire o alumínio, aumente para 220 °C e doure a pele.", use: [], min: 30 },
      { t: "Descanse coberto antes de trinchar. Esse tempo redistribui os sucos.", use: [], min: 30 },
    ],
  },
  {
    slug: "salpicao-tradicional-crocante",
    title: "Salpicão tradicional crocante",
    cat: "Entradas & antepastos",
    role: "salads",
    desc: "Frango desfiado, cenoura, maçã e batata palha na hora de servir: o clássico que nunca fica molhado.",
    free: true,
    active: 30,
    total: 50,
    diff: "Fácil",
    baseServings: 8,
    ahead: true,
    why: "Escorra a cenoura e a maçã em papel toalha e junte a batata palha só no último minuto para manter a crocância.",
    ings: [
      ing("frango", "Peito de frango", 600, "g", "Açougue"),
      ing("cenoura", "Cenoura ralada", 2, "un", "Hortifrúti"),
      ing("maca", "Maçã verde", 2, "un", "Hortifrúti"),
      ing("passas", "Uvas-passas", 80, "g", "Mercearia"),
      ing("maionese", "Maionese", 250, "g", "Mercearia"),
      ing("creme", "Creme de leite", 200, "g", "Laticínios & Ovos"),
      ing("batata-palha", "Batata palha", 150, "g", "Mercearia"),
    ],
    steps: [
      { t: "Cozinhe o frango em água temperada até ficar macio. Desfie em fios finos.", use: [0], min: 25 },
      { t: "Rale a cenoura, corte a maçã em cubinhos e escorra em papel toalha.", use: [1, 2] },
      { t: "Misture maionese e creme de leite. Junte frango, cenoura, maçã e passas.", use: [4, 5, 3] },
      { t: "Gele por pelo menos 1 hora e finalize com a batata palha na hora de servir.", use: [6], min: 60 },
    ],
  },
  {
    slug: "rabanada-de-brioche-com-especiarias",
    title: "Rabanada de brioche com especiarias",
    cat: "Sobremesas inesquecíveis",
    role: "desserts",
    desc: "Brioche amanhecido embebido em leite com baunilha, frito até caramelizar e passado em açúcar com canela e cravo.",
    free: true,
    active: 35,
    total: 60,
    diff: "Fácil",
    baseServings: 8,
    ahead: true,
    why: "Pão de um dia absorve o leite sem desmanchar. Fritar em fogo médio garante o interior cremoso.",
    ings: [
      ing("brioche", "Brioche fatiado", 500, "g", "Mercearia"),
      ing("leite", "Leite integral", 400, "ml", "Laticínios & Ovos"),
      ing("leite-cond", "Leite condensado", 200, "g", "Laticínios & Ovos"),
      ing("ovos", "Ovos", 3, "un", "Laticínios & Ovos"),
      ing("acucar", "Açúcar", 100, "g", "Mercearia"),
      ing("canela", "Canela em pó", 8, "g", "Mercearia"),
      ing("oleo", "Óleo para fritar", 500, "ml", "Mercearia", "fixed"),
    ],
    steps: [
      { t: "Aqueça o leite com o leite condensado até dissolver. Esfrie.", use: [1, 2] },
      { t: "Mergulhe cada fatia rapidamente no leite e depois nos ovos batidos.", use: [0, 3] },
      { t: "Frite em óleo médio até dourar dos dois lados.", use: [6], min: 3 },
      { t: "Passe no açúcar com canela ainda quente e sirva.", use: [4, 5] },
    ],
  },
  {
    slug: "tender-glaceado-molho-de-laranja",
    title: "Tender glaceado ao molho de laranja",
    cat: "A ceia perfeita",
    role: "main",
    desc: "Tender laqueado com mel e laranja, brilhante e aromatizado com cravo.",
    free: true,
    active: 25,
    total: 120,
    diff: "Fácil",
    baseServings: 8,
    ahead: true,
    why: "O glacê entra apenas nos últimos 30 minutos para não queimar o açúcar.",
    ings: [
      ing("tender", "Tender", 2, "kg", "Açougue", "damped"),
      ing("suco-laranja", "Suco de laranja", 400, "ml", "Hortifrúti"),
      ing("mel", "Mel", 120, "g", "Mercearia"),
      ing("mostarda", "Mostarda Dijon", 40, "g", "Mercearia"),
      ing("cravo", "Cravo", 12, "un", "Mercearia", "fixed"),
    ],
    steps: [
      { t: "Faça cortes superficiais em losangos na pele do tender e espete os cravos nas interseções.", use: [0, 4] },
      { t: "Regue com metade do suco de laranja, cubra com papel alumínio e leve ao forno a 180 °C.", use: [1], min: 60 },
      { t: "Enquanto assa, reduza o restante do suco com o mel e a mostarda em fogo baixo até formar uma calda brilhante.", use: [1, 2, 3], min: 15 },
      { t: "Retire o alumínio, pincele o glacê sobre o tender e volte ao forno a 200 °C para caramelizar.", use: [], min: 25 },
    ],
  },
  {
    slug: "farofa-natalina-castanhas-bacon",
    title: "Farofa natalina de castanhas e bacon",
    cat: "Acompanhamentos clássicos",
    role: "sides",
    desc: "Farofa amanteigada com bacon crocante, castanhas e frutas secas.",
    free: true,
    active: 20,
    total: 30,
    diff: "Fácil",
    baseServings: 8,
    ahead: true,
    why: "Tostar a farinha na manteiga antes de misturar o resto dá o sabor de torrado.",
    ings: [
      ing("farinha", "Farinha de mandioca", 300, "g", "Mercearia"),
      ing("bacon", "Bacon em cubos", 200, "g", "Açougue"),
      ing("castanhas", "Castanhas-do-pará", 100, "g", "Mercearia"),
      ing("manteiga", "Manteiga", 80, "g", "Laticínios & Ovos"),
      ing("cebola", "Cebola", 1, "un", "Hortifrúti"),
    ],
    steps: [
      { t: "Doure o bacon em frigideira larga sem óleo até soltar a gordura e ficar crocante. Reserve.", use: [1], min: 8 },
      { t: "Na mesma panela, derreta a manteiga e refogue a cebola fatiada fina até murchar e dourar.", use: [3, 4], min: 6 },
      { t: "Junte as castanhas picadas grosseiramente e a farinha de mandioca, mexendo em fogo baixo até tostar.", use: [2, 0], min: 8 },
      { t: "Desligue o fogo, incorpore o bacon reservado e ajuste o sal antes de servir.", use: [1] },
    ],
  },
  {
    slug: "arroz-a-grega-de-festa",
    title: "Arroz à grega de festa",
    cat: "Acompanhamentos clássicos",
    role: "sides",
    desc: "Arroz soltinho com cenoura, ervilha, uvas-passas e pimentão.",
    free: true,
    active: 20,
    total: 40,
    diff: "Fácil",
    baseServings: 8,
    ahead: false,
    why: "Refogar o grão seco no alho evita que empape.",
    ings: [
      ing("arroz", "Arroz agulhinha", 400, "g", "Mercearia"),
      ing("cenoura", "Cenoura", 2, "un", "Hortifrúti"),
      ing("ervilha", "Ervilha fresca", 150, "g", "Hortifrúti"),
      ing("passas", "Uvas-passas", 60, "g", "Mercearia"),
      ing("pimentao", "Pimentão vermelho", 1, "un", "Hortifrúti"),
    ],
    steps: [
      { t: "Pique a cenoura e o pimentão em cubinhos uniformes. Hidrate as uvas-passas em água morna.", use: [1, 4, 3] },
      { t: "Refogue o arroz seco rapidamente com um fio de óleo e sal até os grãos ficarem translúcidos.", use: [0], min: 4 },
      { t: "Cubra com água fervente (o dobro do volume de arroz), abaixe o fogo e cozinhe tampado até secar.", use: [], min: 15 },
      { t: "Solte os grãos com um garfo e misture a cenoura, a ervilha, o pimentão e as passas escorridas.", use: [1, 2, 4, 3] },
    ],
  },
  {
    slug: "bacalhau-cremoso-de-forno",
    title: "Bacalhau cremoso de forno",
    cat: "A ceia perfeita",
    role: "main",
    desc: "Lascas de bacalhau, batata e natas gratinadas.",
    free: true,
    active: 40,
    total: 90,
    diff: "Média",
    baseServings: 8,
    ahead: true,
    why: "Dessalgar em três trocas de água por 36h dá ponto perfeito.",
    ings: [
      ing("bacalhau", "Bacalhau dessalgado", 1, "kg", "Açougue", "damped"),
      ing("batata", "Batata", 800, "g", "Hortifrúti"),
      ing("creme-fresco", "Creme de leite fresco", 400, "ml", "Laticínios & Ovos"),
      ing("parmesao", "Queijo parmesão", 100, "g", "Laticínios & Ovos"),
      ing("azeite", "Azeite", 120, "ml", "Mercearia"),
    ],
    steps: [
      { t: "Aqueça o azeite e poche o bacalhau em fogo bem baixo por 8 minutos. Retire e desfaça em lascas.", use: [0, 4], min: 8 },
      { t: "Fatie as batatas em rodelas finas e cozinhe em água com sal até ficarem macias, sem desmanchar.", use: [1], min: 12 },
      { t: "Em um refratário, intercale camadas de batata e bacalhau, regando com o creme de leite fresco e o azeite.", use: [0, 1, 2, 4] },
      { t: "Polvilhe o parmesão ralado e leve ao forno a 200 °C até borbulhar e gratinar.", use: [3], min: 30 },
    ],
  },
  {
    slug: "pave-de-chocolate-meio-amargo",
    title: "Pavê de chocolate meio amargo",
    cat: "Sobremesas inesquecíveis",
    role: "desserts",
    desc: "Camadas de creme de chocolate 55% e biscoito champanhe.",
    free: true,
    active: 30,
    total: 300,
    diff: "Fácil",
    baseServings: 10,
    ahead: true,
    why: "Descansar 4 horas na geladeira firma as camadas.",
    ings: [
      ing("chocolate", "Chocolate meio amargo", 300, "g", "Mercearia"),
      ing("creme-leite", "Creme de leite", 400, "g", "Laticínios & Ovos"),
      ing("biscoito", "Biscoito champanhe", 400, "g", "Mercearia"),
      ing("leite", "Leite", 300, "ml", "Laticínios & Ovos"),
    ],
    steps: [
      { t: "Pique o chocolate meio amargo e derreta em banho-maria. Misture o creme de leite até obter uma ganache lisa.", use: [0, 1], min: 8 },
      { t: "Umedeça rapidamente os biscoitos champanhe no leite frio, sem encharcar.", use: [2, 3] },
      { t: "Em uma travessa, alterne camadas de biscoito e creme de chocolate, finalizando com o creme.", use: [] },
      { t: "Cubra com filme plástico e leve à geladeira por pelo menos 4 horas antes de servir.", use: [], min: 240 },
    ],
  },
  {
    slug: "pudim-de-leite-condensado-sem-furinhos",
    title: "Pudim de leite condensado sem furinhos",
    cat: "Sobremesas inesquecíveis",
    role: "desserts",
    desc: "Textura de seda, calda translúcida e nenhum furinho.",
    free: true,
    active: 20,
    total: 360,
    diff: "Média",
    baseServings: 10,
    ahead: true,
    why: "Bater devagar e coar a mistura elimina bolhas de ar.",
    ings: [
      ing("leite-cond", "Leite condensado", 400, "g", "Laticínios & Ovos"),
      ing("leite", "Leite", 400, "ml", "Laticínios & Ovos"),
      ing("ovos", "Ovos", 3, "un", "Laticínios & Ovos"),
      ing("acucar", "Açúcar", 150, "g", "Mercearia"),
    ],
    steps: [
      { t: "Derreta o açúcar na forma de furo central até formar caramelo âmbar, girando para cobrir as laterais.", use: [3], min: 8 },
      { t: "Misture o leite condensado, o leite e os ovos com um batedor manual sem incorporar ar. Passe pela peneira.", use: [0, 1, 2] },
      { t: "Despeje na forma caramelizada, cubra com papel alumínio e asse em banho-maria a 160 °C.", use: [], min: 70 },
      { t: "Esfrie completamente e leve à geladeira por no mínimo 4 horas antes de desenformar.", use: [], min: 240 },
    ],
  },
];

export const categories = [
  { name: "A ceia perfeita", img: "peru", count: 8, span: "md:col-span-7 md:row-span-2", h: "min-h-[420px] md:min-h-[640px]" },
  { name: "Entradas & antepastos", img: "entradas", count: 6, span: "md:col-span-5", h: "min-h-[300px]" },
  { name: "Acompanhamentos clássicos", img: "farofa", count: 9, span: "md:col-span-5", h: "min-h-[300px]" },
  { name: "Sobremesas inesquecíveis", img: "pave", count: 10, span: "md:col-span-5", h: "min-h-[340px]" },
  { name: "Bebidas & drinques festivos", img: "bebidas", count: 5, span: "md:col-span-4", h: "min-h-[340px]" },
  { name: "Ceia econômica inteligente", img: "arroz", count: 4, span: "md:col-span-3", h: "min-h-[340px]" },
];

export const fmtT = (m: number) =>
  m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}` : `${m} min`;
