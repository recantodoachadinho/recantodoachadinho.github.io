// Usado pelo index.html e pelos destaques (destaques/modelo.html).
const sem = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const slug = s => sem(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Categorias do site, nesta ordem. Os apelidos são nomes antigos do envio.py e dos vídeos que caem nela.
const CATS = [["Natal", "🎄"], ["Eletrônicos", "🎧", "Eletrônicos e informática"], ["Celular", "📱"], ["Informática", "💻"],
  ["Casa", "🏠", "Casa e cozinha", "Casa e limpeza"], ["Cozinha", "🍳"], ["Ferramentas", "🔧"], ["Beleza", "💄", "Cosméticos", "Beleza e saúde"],
  ["Moda praia", "🏖️"], ["Roupas femininas", "👗"], ["Roupas masculinas", "👕"], ["Moda e calçados", "👟"], ["Acessórios de moda", "👜"],
  ["Fitness", "💪"], ["Kids", "🧸"], ["Petshop", "🐾"], ["Mercado", "🛒"]];
const nomeDe = {}, emoji = {};
CATS.forEach(([n, e, ...ap]) => { emoji[n] = e; [n, ...ap].forEach(a => nomeDe[slug(a)] = n); });
const catDe = c => nomeDe[slug(c || "")] || c || "Outros";
