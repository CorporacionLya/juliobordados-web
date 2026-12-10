import { useEffect, useMemo, useState } from 'react';
import { Filter, Plus, Search, X } from 'lucide-react';
import { CATEGORIES, type CategoryNode } from '../data/categories';
import { addToQuoteCart } from '../lib/quoteCart';

export interface CatalogProductItem {
  slug: string;
  sku: string;
  title: string;
  shortDescription: string;
  categoryLevel1: string;
  categoryLevel2: string;
  categoryLevel3: string;
  minOrder: number;
  personalization: string[];
  images: string[];
  leadTime: string;
}

interface Props {
  products: CatalogProductItem[];
}

export default function CatalogBrowser({ products }: Props) {
  const [search, setSearch] = useState('');
  const [level1, setLevel1] = useState('');
  const [level2, setLevel2] = useState('');
  const [level3, setLevel3] = useState('');
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    if (!cat) return;
    const found = CATEGORIES.find((c) => c.slug === cat);
    if (!found) return;
    if (found.level === 1) {
      setLevel1(found.slug);
    } else if (found.level === 2) {
      setLevel1(found.parentSlug || '');
      setLevel2(found.slug);
    } else if (found.level === 3) {
      const parent2 = CATEGORIES.find((c) => c.slug === found.parentSlug);
      setLevel1(parent2?.parentSlug || '');
      setLevel2(found.parentSlug || '');
      setLevel3(found.slug);
    }
  }, []);

  const level1Options = useMemo(() => CATEGORIES.filter((c) => c.level === 1), []);

  const level2Options = useMemo(
    () =>
      CATEGORIES.filter(
        (c) => c.level === 2 && (!level1 || c.parentSlug === level1)
      ),
    [level1]
  );

  const level3Options = useMemo(() => {
    if (level2) {
      return CATEGORIES.filter((c) => c.level === 3 && c.parentSlug === level2);
    }
    if (level1) {
      const l2Slugs = new Set(level2Options.map((c) => c.slug));
      return CATEGORIES.filter((c) => c.level === 3 && c.parentSlug && l2Slugs.has(c.parentSlug));
    }
    return CATEGORIES.filter((c) => c.level === 3);
  }, [level1, level2, level2Options]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (level1 && p.categoryLevel1 !== level1) return false;
      if (level2 && p.categoryLevel2 !== level2) return false;
      if (level3 && p.categoryLevel3 !== level3) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });
  }, [products, search, level1, level2, level3]);

  const categoryName = (slug: string) =>
    CATEGORIES.find((c: CategoryNode) => c.slug === slug)?.name ?? slug;

  const resetFilters = () => {
    setSearch('');
    setLevel1('');
    setLevel2('');
    setLevel3('');
  };

  const handleQuickAdd = (product: CatalogProductItem) => {
    addToQuoteCart({
      slug: product.slug,
      sku: product.sku,
      title: product.title,
      quantity: product.minOrder,
      minOrder: product.minOrder,
      personalization: product.personalization[0] || 'Bordado Computarizado',
      image: product.images[0],
    });
    setAddedSlug(product.slug);
    setTimeout(() => setAddedSlug(null), 1800);
  };

  return (
    <div className="space-y-8">
      {/* Filtros en 3 niveles */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Filter className="h-4 w-4 text-[#9a712d]" />
            <span>Filtrar catálogo (35 categorías en 3 niveles)</span>
          </div>
          {(search || level1 || level2 || level3) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Limpiar filtros
            </button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar producto o SKU..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <select
            aria-label="Categoría Nivel 1"
            value={level1}
            onChange={(e) => {
              setLevel1(e.target.value);
              setLevel2('');
              setLevel3('');
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          >
            <option value="">Nivel 1: Todas las líneas</option>
            {level1Options.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Categoría Nivel 2"
            value={level2}
            onChange={(e) => {
              setLevel2(e.target.value);
              setLevel3('');
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          >
            <option value="">Nivel 2: Todas las sublíneas</option>
            {level2Options.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Categoría Nivel 3"
            value={level3}
            onChange={(e) => setLevel3(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
          >
            <option value="">Nivel 3: Todas las categorías</option>
            {level3Options.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Resultados */}
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>
          Mostrando <strong className="text-slate-900">{filteredProducts.length}</strong>{' '}
          {filteredProducts.length === 1 ? 'resultado' : 'resultados'}
        </span>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-semibold text-slate-800">
            No encontramos productos en esta combinación de filtros.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            También confeccionamos modelos a medida y realizamos servicio de bordado por volumen.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <a href={`/catalogo/${product.slug}`} className="bg-slate-50 p-4">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  width={600}
                  height={450}
                  loading="lazy"
                  className="h-48 w-full object-contain"
                />
              </a>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-blue-800">
                    <span>{categoryName(product.categoryLevel3)}</span>
                    <span className="text-slate-400">{product.sku}</span>
                  </div>
                  <h2 className="mt-1.5 text-lg font-bold text-slate-900">
                    <a href={`/catalogo/${product.slug}`} className="hover:text-blue-700">
                      {product.title}
                    </a>
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Pedido mín.: <strong>{product.minOrder} uds.</strong></span>
                    <span>{product.leadTime}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`/catalogo/${product.slug}`}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Ver ficha
                    </a>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#11223a] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1b3457]"
                    >
                      <Plus className="h-3.5 w-3.5 text-[#cfa55b]" />
                      {addedSlug === product.slug ? '¡Agregado!' : 'Cotizar'}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
