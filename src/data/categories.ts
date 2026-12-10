export interface CategoryNode {
  slug: string;
  name: string;
  level: 1 | 2 | 3;
  parentSlug?: string;
  description?: string;
}

/**
 * Taxonomía de 35 categorías en 3 niveles para el catálogo B2B de JulioBordados.
 * Nivel 1: 5 grandes líneas
 * Nivel 2: 10 sublíneas
 * Nivel 3: 20 categorías específicas de producto/servicio
 * Total = 35 categorías
 */
export const CATEGORIES: CategoryNode[] = [
  // NIVEL 1 (5)
  {
    slug: 'ropa-corporativa',
    name: 'Ropa Corporativa',
    level: 1,
    description: 'Uniformes y prendas ejecutivas confeccionadas y bordadas para tu equipo.',
  },
  {
    slug: 'seguridad-industrial',
    name: 'Seguridad Industrial',
    level: 1,
    description: 'Prendas de alta visibilidad y resistencia para planta, obra y minería.',
  },
  {
    slug: 'merchandising-textil',
    name: 'Merchandising Textil',
    level: 1,
    description: 'Mochilas, bolsos ecológicos, gorras y accesorios textiles con tu marca.',
  },
  {
    slug: 'articulos-promocionales',
    name: 'Artículos Promocionales',
    level: 1,
    description: 'Tomatodos, libretas, tecnología y kits corporativos para ferias y onboarding.',
  },
  {
    slug: 'servicio-bordado-industrial',
    name: 'Servicio de Bordado',
    level: 1,
    description: 'Maquila de bordado computarizado a gran volumen con maquinaria multicabezal.',
  },

  // NIVEL 2 (10)
  { slug: 'polos-y-camisas', name: 'Polos y Camisas', level: 2, parentSlug: 'ropa-corporativa' },
  { slug: 'casacas-y-poleras', name: 'Casacas y Poleras', level: 2, parentSlug: 'ropa-corporativa' },
  { slug: 'chalecos-y-overoles', name: 'Chalecos y Overoles', level: 2, parentSlug: 'seguridad-industrial' },
  { slug: 'prendas-alta-visibilidad', name: 'Alta Visibilidad', level: 2, parentSlug: 'seguridad-industrial' },
  { slug: 'mochilas-y-maletines', name: 'Mochilas y Maletines', level: 2, parentSlug: 'merchandising-textil' },
  { slug: 'bolsas-y-gorras', name: 'Bolsas y Gorras', level: 2, parentSlug: 'merchandising-textil' },
  { slug: 'tomatodos-y-mugs', name: 'Tomatodos y Mugs', level: 2, parentSlug: 'articulos-promocionales' },
  { slug: 'oficina-y-eco', name: 'Oficina y Ecológicos', level: 2, parentSlug: 'articulos-promocionales' },
  { slug: 'bordado-en-prenda', name: 'Bordado en Prenda', level: 2, parentSlug: 'servicio-bordado-industrial' },
  { slug: 'parches-y-aplicaciones', name: 'Parches y Aplicaciones', level: 2, parentSlug: 'servicio-bordado-industrial' },

  // NIVEL 3 (20)
  { slug: 'polos-pique-corporativos', name: 'Polos Piqué Corporativos', level: 3, parentSlug: 'polos-y-camisas' },
  { slug: 'polos-jersey-publicitarios', name: 'Polos Jersey Publicitarios', level: 3, parentSlug: 'polos-y-camisas' },
  { slug: 'camisas-oxford-ejecutivas', name: 'Camisas Oxford Ejecutivas', level: 3, parentSlug: 'polos-y-camisas' },
  { slug: 'casacas-impermeables-taslan', name: 'Casacas Impermeables Taslan', level: 3, parentSlug: 'casacas-y-poleras' },
  { slug: 'poleras-corporativas-franela', name: 'Poleras de Franela', level: 3, parentSlug: 'casacas-y-poleras' },
  { slug: 'chalecos-drill-operativos', name: 'Chalecos Drill Operativos', level: 3, parentSlug: 'chalecos-y-overoles' },
  { slug: 'mamelucos-y-overoles', name: 'Mamelucos y Overoles', level: 3, parentSlug: 'chalecos-y-overoles' },
  { slug: 'chalecos-reflectivos-cinta', name: 'Chalecos Reflectivos 3M', level: 3, parentSlug: 'prendas-alta-visibilidad' },
  { slug: 'casacas-termicas-reflectivas', name: 'Casacas Térmicas Reflectivas', level: 3, parentSlug: 'prendas-alta-visibilidad' },
  { slug: 'mochilas-porta-laptop', name: 'Mochilas Porta Laptop', level: 3, parentSlug: 'mochilas-y-maletines' },
  { slug: 'maletines-deportivos-viaje', name: 'Maletines y Mochilas Publicitarias', level: 3, parentSlug: 'mochilas-y-maletines' },
  { slug: 'bolsas-ecologicas-tocuyo', name: 'Bolsas Ecológicas Tocuyo / Notex', level: 3, parentSlug: 'bolsas-y-gorras' },
  { slug: 'gorras-drill-bordadas', name: 'Gorras Drill y Trucker', level: 3, parentSlug: 'bolsas-y-gorras' },
  { slug: 'tomatodos-termicos-acero', name: 'Tomatodos Térmicos de Acero', level: 3, parentSlug: 'tomatodos-y-mugs' },
  { slug: 'mugs-y-tazas-corporativas', name: 'Mugs y Tazas Corporativas', level: 3, parentSlug: 'tomatodos-y-mugs' },
  { slug: 'libretas-ecologicas-lapiceros', name: 'Libretas Ecológicas y Lapiceros', level: 3, parentSlug: 'oficina-y-eco' },
  { slug: 'kits-welcome-pack', name: 'Kits Welcome Pack', level: 3, parentSlug: 'oficina-y-eco' },
  { slug: 'bordado-directo-alto-volumen', name: 'Bordado Directo por Volumen', level: 3, parentSlug: 'bordado-en-prenda' },
  { slug: 'bordado-gorras-y-mochilas', name: 'Bordado en Gorras y Mochilas', level: 3, parentSlug: 'bordado-en-prenda' },
  { slug: 'parches-bordados-termoadhesivos', name: 'Parches Bordados y Velcro', level: 3, parentSlug: 'parches-y-aplicaciones' },
];

export function getCategoriesByLevel(level: 1 | 2 | 3, parentSlug?: string) {
  return CATEGORIES.filter(
    (c) => c.level === level && (parentSlug === undefined || c.parentSlug === parentSlug)
  );
}

export function getCategoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}
