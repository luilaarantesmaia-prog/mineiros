// Menu data. Bilingual names + descriptions, CAD prices (placeholder pricing until client confirms).
const IMG = {
  feijoada: "https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/gflydokf_Tratamento%20Profissional%20da%20Foto%20%287%29.jpg",
  picanha: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
  stroganoff: "https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/v2km38c5_Tratamento%20Profissional%20da%20Foto%20%286%29.jpg",
  bifeCavalo: "https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/mei9qwsv_Tratamento%20Profissional%20da%20Foto%20%288%29.jpg",
  rabo: "https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/r9rzi4h4_Tratamento%20Profissional%20da%20Foto%20%282%29.jpg",
  nhoque: "https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/3yj47pqe_Tratamento%20Profissional%20da%20Foto%20%284%29.jpg",
  coxinha: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
  paodequeijo: "https://images.unsplash.com/photo-1559141680-d0bd7bc5af84?auto=format&fit=crop&w=900&q=80",
  risoles: "https://images.unsplash.com/photo-1601001815853-3835274403b3?auto=format&fit=crop&w=900&q=80",
  kibe: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=900&q=80",
  queijoCoalho: "https://images.unsplash.com/photo-1625944022543-23ec5e1f1f4f?auto=format&fit=crop&w=900&q=80",
  linguica: "https://images.unsplash.com/photo-1601001815894-f4c0b9d3a6a8?auto=format&fit=crop&w=900&q=80",
  pudim: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  brigadeiro: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=900&q=80",
  mousse: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
  boloCenoura: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=900&q=80",
  guarana: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=900&q=80",
  sucoLaranja: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=80",
  cafe: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=900&q=80",
  sucoCaju: "https://images.unsplash.com/photo-1546170758-d4d6260c0fc0?auto=format&fit=crop&w=900&q=80",
  miniChurros: "https://customer-assets.emergentagent.com/job_briefing-web-tool/artifacts/gm1yizgw_Tratamento%20Profissional%20da%20Foto%20%283%29.jpg",
};

export const MENU = {
  mains: [
    { id: "feijoada", img: IMG.feijoada, price: 18.9, popular: true,
      name: { pt: "Feijoada Completa", en: "Feijoada (Black Bean Stew)" },
      desc: {
        pt: "Feijão preto cozido lentamente com costelinha, paio e linguiça defumada. Servida com arroz branco soltinho, couve refogada no alho, farofa crocante e gomos de laranja para refrescar o paladar. Sabor profundo, defumado e reconfortante — o prato-símbolo do Brasil.",
        en: "Black beans slow-cooked with pork ribs, paio and smoked sausage. Served with fluffy white rice, garlic-sautéed collard greens, crunchy farofa and orange wedges to brighten the palate. Deep, smoky and comforting — Brazil's iconic dish."
      } },
    { id: "stroganoff", img: IMG.stroganoff, price: 16.9, popular: true,
      name: { pt: "Strogonoff de Carne", en: "Beef Stroganoff" },
      desc: {
        pt: "Tirinhas de filé mignon refogadas com cebola, ketchup, mostarda Dijon e creme de leite fresco. Servido com arroz branco e batata palha crocante. Cremoso, levemente adocicado e com notas suaves de páprica — a versão brasileira que conquistou o mundo.",
        en: "Tender filet mignon strips sautéed with onion, ketchup, Dijon mustard and fresh cream. Served with white rice and crispy shoestring potatoes. Creamy, slightly sweet with subtle paprika notes — the Brazilian twist on a global classic."
      } },
    { id: "stroganoff-frango", img: IMG.nhoque, price: 15.9,
      name: { pt: "Strogonoff de Frango", en: "Chicken Stroganoff" },
      desc: {
        pt: "Peito de frango em iscas douradas no molho cremoso de cogumelos frescos, cebola, tomate e um toque de conhaque. Acompanha arroz branco e batata palha. Mais leve que o de carne, porém igualmente cremoso, perfumado e cheio de sabor.",
        en: "Golden chicken strips in a creamy sauce of fresh mushrooms, onion, tomato and a splash of cognac. Served with white rice and crispy shoestring potatoes. Lighter than the beef version, yet just as creamy, fragrant and full of flavor."
      } },
    { id: "rabo-boi", img: IMG.rabo, price: 19.9, popular: true,
      name: { pt: "Rabada", en: "Rabada (Oxtail Stew)" },
      desc: {
        pt: "Rabo bovino cozido por horas até ficar macio que desfia no garfo, em molho rico de tomate, alho e ervas frescas. Servida sobre angu cremoso de milho com agrião fresquinho por cima. Sabor intenso, encorpado e marcante — almoço de domingo de mineiro.",
        en: "Oxtail slow-cooked for hours until fork-tender, in a rich sauce of tomato, garlic and fresh herbs. Served over creamy cornmeal polenta with fresh watercress on top. Deep, hearty and unforgettable — the Mineiro Sunday lunch."
      } },
    { id: "bife-cavalo", img: IMG.bifeCavalo, price: 17.5,
      name: { pt: "Bife à Cavalo", en: "Bife à Cavalo (Steak with Egg)" },
      desc: {
        pt: "Contrafilé suculento grelhado na chapa, finalizado com ovo frito de gema mole por cima — daí o nome 'a cavalo'. Acompanha arroz branco, feijão carioca caldoso, batata frita crocante e vinagrete fresco. Generoso, suculento e o queridinho do almoço brasileiro.",
        en: "Juicy sirloin steak grilled on the flat-top, crowned with a runny-yolk fried egg — hence 'on horseback'. Served with white rice, brothy pinto beans, crispy fries and fresh tomato vinaigrette. Generous, juicy and the everyday Brazilian favorite."
      } },
  ],
  snacks: [
    { id: "pao-queijo", img: IMG.paodequeijo, price: 3.5, popular: true,
      name: { pt: "Pão de Queijo (3un)", en: "Cheese Bread (3pcs)" },
      desc: { pt: "Receita mineira tradicional, quentinho e crocante.", en: "Traditional Mineiro recipe, warm and crispy." } },
    { id: "coxinha", img: IMG.coxinha, price: 4.5, popular: true,
      name: { pt: "Coxinha de Frango", en: "Chicken Coxinha" },
      desc: { pt: "Massa crocante recheada com frango cremoso e catupiry.", en: "Crispy dough filled with creamy chicken and catupiry." } },
    { id: "risoles", img: IMG.risoles, price: 4.0,
      name: { pt: "Risoles de Carne", en: "Beef Risoles" },
      desc: { pt: "Massa fina e empanada, recheio de carne temperada.", en: "Thin breaded dough with seasoned beef filling." } },
    { id: "kibe", img: IMG.kibe, price: 4.0,
      name: { pt: "Kibe Frito", en: "Fried Kibe" },
      desc: { pt: "Trigo, carne moída e temperos — clássico brasileiro.", en: "Wheat, ground beef and spices — Brazilian classic." } },
    { id: "queijo-coalho", img: IMG.queijoCoalho, price: 6.0,
      name: { pt: "Queijo Coalho na Brasa", en: "Grilled Coalho Cheese" },
      desc: { pt: "Espetinho de queijo coalho com mel.", en: "Coalho cheese skewer with honey." } },
    { id: "linguica", img: IMG.linguica, price: 7.5,
      name: { pt: "Linguiça Toscana", en: "Toscana Sausage" },
      desc: { pt: "Linguiça artesanal grelhada com vinagrete.", en: "Artisanal grilled sausage with vinaigrette." } },
  ],
  desserts: [
    { id: "pudim", img: IMG.pudim, price: 6.5, popular: true,
      name: { pt: "Pudim de Leite", en: "Brazilian Flan" },
      desc: { pt: "Pudim cremoso com calda de caramelo.", en: "Creamy flan with caramel sauce." } },
    { id: "brigadeiro", img: IMG.brigadeiro, price: 2.5,
      name: { pt: "Brigadeiro Gourmet", en: "Gourmet Brigadeiro" },
      desc: { pt: "Doce de chocolate artesanal, feito na hora.", en: "Handmade chocolate truffle, fresh daily." } },
    { id: "mousse-maracuja", img: IMG.mousse, price: 5.5,
      name: { pt: "Mousse de Maracujá", en: "Passion Fruit Mousse" },
      desc: { pt: "Cremosa e azedinha, com calda fresca de maracujá.", en: "Creamy and tangy, topped with fresh passion fruit syrup." } },
    { id: "bolo-cenoura", img: IMG.boloCenoura, price: 4.5,
      name: { pt: "Bolo de Cenoura com Chocolate", en: "Carrot Cake w/ Chocolate" },
      desc: { pt: "Fatia generosa do bolo brasileiro favorito.", en: "Generous slice of the Brazilian favorite." } },
    { id: "mini-churros", img: IMG.miniChurros, price: 7.5, popular: true,
      name: { pt: "Mini Churros (6 un)", en: "Mini Churros (6 pcs)" },
      desc: {
        pt: "Seis mini churros fritos na hora, polvilhados com açúcar e canela. Crocantes por fora, macios por dentro — a sobremesa perfeita pra fechar a refeição.",
        en: "Six mini churros fried to order, dusted with cinnamon sugar. Crispy on the outside, soft on the inside — the perfect way to close the meal."
      } },
  ],
  drinks: [
    { id: "guarana", img: IMG.guarana, price: 3.5, popular: true,
      name: { pt: "Guaraná Antarctica", en: "Guaraná Antarctica" },
      desc: { pt: "O refrigerante brasileiro original, 330ml.", en: "The original Brazilian soda, 330ml." } },
    { id: "suco-laranja", img: IMG.sucoLaranja, price: 4.5,
      name: { pt: "Suco de Laranja", en: "Orange Juice" },
      desc: { pt: "Espremido na hora.", en: "Freshly squeezed." } },
    { id: "suco-caju", img: IMG.sucoCaju, price: 4.5,
      name: { pt: "Suco de Caju", en: "Cashew Fruit Juice" },
      desc: { pt: "Sabor tropical típico do Brasil.", en: "Typical tropical Brazilian flavor." } },
    { id: "cafe", img: IMG.cafe, price: 2.5,
      name: { pt: "Café Mogiana", en: "Mogiana Coffee" },
      desc: { pt: "Café especial brasileiro, cremoso e encorpado.", en: "Specialty Brazilian coffee, creamy and bold." } },
  ],
};

export const ALL_CATEGORIES = [
  { key: "mains", color: "#2D6A4F" },
  { key: "snacks", color: "#F4A261" },
  { key: "desserts", color: "#6B3A2A" },
  { key: "drinks", color: "#2D6A4F" },
];

export const CLOVER_URL = "#"; // placeholder until client provides

export const DELIVERY_LINKS = {
  ubereats: "https://www.ubereats.com/",
  skipthedishes: "https://www.skipthedishes.com/",
  doordash: "https://www.doordash.com/",
};
