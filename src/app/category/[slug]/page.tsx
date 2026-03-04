'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import type { PaginatedResponse, Product } from '@/types';
import { ProductCard } from '@/components/product/ProductCard';
import Spinner from '@/components/ui/Spinner';
import Input from '@/components/ui/Input';
import { Lightbox } from '@/components/common/Lightbox';

function CategoryPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const searchParams = useSearchParams();
  const router = useRouter();
  const page = Number(searchParams.get('page') || 1);
  const query = searchParams.get('query') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ open: boolean; src: string | null }>({
    open: false,
    src: null
  });

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await api.get<PaginatedResponse<Product>>('/api/products', {
          params: { category: slug, query, page, pageSize: 12 }
        });
        setProducts(data?.items ?? []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Unable to load products.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [slug, query, page]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set('query', value);
    } else {
      params.delete('query');
    }
    params.set('page', '1');
    router.push(`/category/${slug}?${params.toString()}`);
  };

  const handlePageChange = (nextPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(nextPage));
    router.push(`/category/${slug}?${params.toString()}`);
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:px-6">
      <Lightbox
        open={lightbox.open}
        src={lightbox.src}
        onClose={() => setLightbox({ open: false, src: null })}
      />

      <header className="space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-secondary">Category</p>
        <h1 className="text-3xl font-semibold text-foreground">{slug}</h1>
        <p className="text-sm text-secondary">Refined accessories tailored for {slug} lovers.</p>
      </header>

      <div className="flex flex-wrap gap-3">
        <Input
          value={query}
          onChange={handleSearchChange}
          placeholder="Search within category"
          aria-label="Search category"
        />
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-secondary">
          <Spinner /> Loading products...
        </div>
      ) : error ? (
        <div className="rounded-lg border border-border bg-white p-6 text-sm text-error">{error}</div>
      ) : products.length === 0 ? (
        <p className="text-sm text-secondary">No products found in this category.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onImageClick={(src) => setLightbox({ open: true, src })}
            />
          ))}
        </div>
      )}

      <div className="flex items-center justify-between border-t border-border pt-6 text-sm text-secondary">
        <button
          type="button"
          className="rounded-md border border-border px-3 py-1 text-sm font-semibold text-foreground disabled:opacity-50"
          disabled={page <= 1}
          onClick={() => handlePageChange(page - 1)}
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button
          type="button"
          className="rounded-md border border-border px-3 py-1 text-sm font-semibold text-foreground"
          onClick={() => handlePageChange(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default CategoryPage;
