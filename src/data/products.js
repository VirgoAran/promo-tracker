// Catálogo completo de produtos organizados por categoria
export const categories = [
  { id: 'all', name: 'Todos', icon: '🛒', color: '#6366f1' },
  { id: 'carnes', name: 'Carnes', icon: '🥩', color: '#ef4444' },
  { id: 'graos', name: 'Grãos e Massas', icon: '🍚', color: '#f59e0b' },
  { id: 'ovos_laticinios', name: 'Ovos e Laticínios', icon: '🥚', color: '#fbbf24' },
  { id: 'oleos', name: 'Óleos e Azeites', icon: '🫒', color: '#84cc16' },
  { id: 'farinhas', name: 'Farinhas', icon: '🌾', color: '#d97706' },
  { id: 'verduras', name: 'Verduras', icon: '🥬', color: '#22c55e' },
  { id: 'legumes', name: 'Legumes', icon: '🥔', color: '#a3e635' },
  { id: 'limpeza', name: 'Higiene e Limpeza', icon: '🧹', color: '#06b6d4' },
  { id: 'mercearia', name: 'Mercearia', icon: '☕', color: '#8b5cf6' },
];

export const products = [
  // === CARNES ===
  { id: 1, name: 'Alcatra Bovina', category: 'carnes', unit: 'kg', basePrice: 44.90, icon: '🥩' },
  { id: 2, name: 'Picanha Bovina', category: 'carnes', unit: 'kg', basePrice: 59.90, icon: '🥩' },
  { id: 3, name: 'Patinho Bovino', category: 'carnes', unit: 'kg', basePrice: 34.90, icon: '🥩' },
  { id: 4, name: 'Acém Bovino', category: 'carnes', unit: 'kg', basePrice: 29.90, icon: '🥩' },
  { id: 5, name: 'Costela Bovina', category: 'carnes', unit: 'kg', basePrice: 32.90, icon: '🥩' },
  { id: 6, name: 'Lombo Suíno', category: 'carnes', unit: 'kg', basePrice: 24.90, icon: '🥓' },
  { id: 7, name: 'Costela Suína', category: 'carnes', unit: 'kg', basePrice: 19.90, icon: '🥓' },
  { id: 8, name: 'Pernil Suíno', category: 'carnes', unit: 'kg', basePrice: 16.90, icon: '🥓' },
  { id: 9, name: 'Bisteca Suína', category: 'carnes', unit: 'kg', basePrice: 22.90, icon: '🥓' },
  { id: 10, name: 'Tilápia', category: 'carnes', unit: 'kg', basePrice: 29.90, icon: '🐟' },
  { id: 11, name: 'Salmão', category: 'carnes', unit: 'kg', basePrice: 69.90, icon: '🐟' },
  { id: 12, name: 'Merluza', category: 'carnes', unit: 'kg', basePrice: 24.90, icon: '🐟' },
  { id: 13, name: 'Sardinha', category: 'carnes', unit: 'kg', basePrice: 14.90, icon: '🐟' },
  { id: 14, name: 'Frango Inteiro', category: 'carnes', unit: 'kg', basePrice: 9.90, icon: '🍗' },
  { id: 15, name: 'Peito de Frango', category: 'carnes', unit: 'kg', basePrice: 16.90, icon: '🍗' },
  { id: 16, name: 'Coxa/Sobrecoxa', category: 'carnes', unit: 'kg', basePrice: 12.90, icon: '🍗' },
  { id: 17, name: 'Filé de Frango', category: 'carnes', unit: 'kg', basePrice: 19.90, icon: '🍗' },

  // === GRÃOS E MASSAS ===
  { id: 18, name: 'Arroz 5kg', category: 'graos', unit: 'pct', basePrice: 27.90, icon: '🍚' },
  { id: 19, name: 'Arroz 1kg', category: 'graos', unit: 'pct', basePrice: 6.90, icon: '🍚' },
  { id: 20, name: 'Feijão Carioca 1kg', category: 'graos', unit: 'pct', basePrice: 8.90, icon: '🫘' },
  { id: 21, name: 'Feijão Preto 1kg', category: 'graos', unit: 'pct', basePrice: 7.90, icon: '🫘' },
  { id: 22, name: 'Macarrão Espaguete', category: 'graos', unit: 'pct', basePrice: 4.90, icon: '🍝' },
  { id: 23, name: 'Macarrão Parafuso', category: 'graos', unit: 'pct', basePrice: 5.20, icon: '🍝' },
  { id: 24, name: 'Macarrão Penne', category: 'graos', unit: 'pct', basePrice: 5.40, icon: '🍝' },

  // === OVOS E LATICÍNIOS ===
  { id: 61, name: 'Leite Integral 1L', category: 'ovos_laticinios', unit: 'un', basePrice: 4.90, icon: '🥛' },
  { id: 25, name: 'Ovos Dúzia', category: 'ovos_laticinios', unit: 'dz', basePrice: 12.90, icon: '🥚' },
  { id: 26, name: 'Ovos Bandeja 30', category: 'ovos_laticinios', unit: 'bd', basePrice: 22.90, icon: '🥚' },
  { id: 27, name: 'Manteiga 200g', category: 'ovos_laticinios', unit: 'un', basePrice: 12.90, icon: '🧈' },
  { id: 28, name: 'Manteiga 500g', category: 'ovos_laticinios', unit: 'un', basePrice: 28.90, icon: '🧈' },
  { id: 29, name: 'Margarina 250g', category: 'ovos_laticinios', unit: 'un', basePrice: 4.90, icon: '🧈' },
  { id: 30, name: 'Margarina 500g', category: 'ovos_laticinios', unit: 'un', basePrice: 8.90, icon: '🧈' },

  // === ÓLEOS E AZEITES ===
  { id: 31, name: 'Óleo de Soja 900ml', category: 'oleos', unit: 'un', basePrice: 7.90, icon: '🫙' },
  { id: 32, name: 'Óleo de Milho 900ml', category: 'oleos', unit: 'un', basePrice: 11.90, icon: '🌽' },
  { id: 33, name: 'Óleo de Canola 900ml', category: 'oleos', unit: 'un', basePrice: 12.90, icon: '🫙' },
  { id: 34, name: 'Óleo de Girassol 900ml', category: 'oleos', unit: 'un', basePrice: 10.90, icon: '🌻' },
  { id: 35, name: 'Azeite Extra Virgem 500ml', category: 'oleos', unit: 'un', basePrice: 32.90, icon: '🫒' },
  { id: 36, name: 'Azeite Virgem 500ml', category: 'oleos', unit: 'un', basePrice: 24.90, icon: '🫒' },

  // === FARINHAS ===
  { id: 37, name: 'Farinha de Trigo 1kg', category: 'farinhas', unit: 'pct', basePrice: 5.90, icon: '🌾' },
  { id: 38, name: 'Farinha de Trigo 5kg', category: 'farinhas', unit: 'pct', basePrice: 22.90, icon: '🌾' },
  { id: 39, name: 'Farinha de Mandioca 1kg', category: 'farinhas', unit: 'pct', basePrice: 7.90, icon: '🌾' },

  // === VERDURAS ===
  { id: 40, name: 'Alface', category: 'verduras', unit: 'un', basePrice: 3.90, icon: '🥬' },
  { id: 41, name: 'Tomate', category: 'verduras', unit: 'kg', basePrice: 8.90, icon: '🍅' },
  { id: 42, name: 'Couve', category: 'verduras', unit: 'maço', basePrice: 4.50, icon: '🥬' },
  { id: 43, name: 'Brócolis', category: 'verduras', unit: 'un', basePrice: 6.90, icon: '🥦' },
  { id: 44, name: 'Agrião', category: 'verduras', unit: 'maço', basePrice: 4.90, icon: '🌿' },
  { id: 45, name: 'Espinafre', category: 'verduras', unit: 'maço', basePrice: 5.90, icon: '🌿' },
  { id: 46, name: 'Abobrinha', category: 'verduras', unit: 'kg', basePrice: 6.90, icon: '🥒' },

  // === LEGUMES ===
  { id: 47, name: 'Pimentão', category: 'legumes', unit: 'kg', basePrice: 9.90, icon: '🫑' },
  { id: 48, name: 'Batata', category: 'legumes', unit: 'kg', basePrice: 5.90, icon: '🥔' },
  { id: 49, name: 'Pepino', category: 'legumes', unit: 'kg', basePrice: 4.90, icon: '🥒' },

  // === HIGIENE E LIMPEZA ===
  { id: 50, name: 'Pasta de Dente', category: 'limpeza', unit: 'un', basePrice: 6.90, icon: '🪥' },
  { id: 51, name: 'Papel Higiênico 4 rolos', category: 'limpeza', unit: 'pct', basePrice: 6.90, icon: '🧻' },
  { id: 52, name: 'Papel Higiênico 12 rolos', category: 'limpeza', unit: 'pct', basePrice: 16.90, icon: '🧻' },
  { id: 53, name: 'Papel Higiênico 16 rolos', category: 'limpeza', unit: 'pct', basePrice: 22.90, icon: '🧻' },
  { id: 54, name: 'Sabonete', category: 'limpeza', unit: 'un', basePrice: 2.90, icon: '🧼' },
  { id: 55, name: 'Sabão em Pó 1kg', category: 'limpeza', unit: 'un', basePrice: 12.90, icon: '🧴' },
  { id: 56, name: 'Sabão em Pó 2kg', category: 'limpeza', unit: 'un', basePrice: 22.90, icon: '🧴' },
  { id: 57, name: 'Sabão em Pedra', category: 'limpeza', unit: 'un', basePrice: 3.90, icon: '🧼' },
  { id: 58, name: 'Alvejante', category: 'limpeza', unit: 'un', basePrice: 8.90, icon: '🫧' },
  { id: 59, name: 'Detergente', category: 'limpeza', unit: 'un', basePrice: 2.90, icon: '🫧' },
  { id: 60, name: 'Bombril (Palha de Aço)', category: 'limpeza', unit: 'un', basePrice: 3.90, icon: '🪮' },

  // === MERCEARIA ===
  { id: 62, name: 'Café Torrado e Moído 500g', category: 'mercearia', unit: 'pct', basePrice: 14.90, icon: '☕' },
  { id: 63, name: 'Açúcar Refinado 1kg', category: 'mercearia', unit: 'pct', basePrice: 4.50, icon: '🧊' },
];

export const getProductsByCategory = (categoryId) => {
  if (categoryId === 'all') return products;
  return products.filter(p => p.category === categoryId);
};

export const searchProducts = (query) => {
  const normalizedQuery = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return products.filter(p => {
    const normalizedName = p.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return normalizedName.includes(normalizedQuery);
  });
};
