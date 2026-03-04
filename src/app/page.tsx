'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import type { Category, PaginatedResponse, Product } from '@/types';
import { ProductCard } from '@/components/product/ProductCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Spinner from '@/components/ui/Spinner';
import { Lightbox } from '@/components/common/Lightbox';

function HomePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ open: boolean; src: string | null }>({
    open: false,
    src: null
  });

  const page = Number(searchParams.get('page') || 1);
  const query = searchParams.get('query') || '';
  const category = searchParams.get('category') || '';

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (query) params.set('query', query);
    if (category) params.set('category', category);
    params.set('page', String(page));
    return params.toString();
  }, [query, category, page]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [productResponse, categoryResponse] = await Promise.all([
          api.get<PaginatedResponse<Product>>('/api/products', {
            params: { query, category, page, pageSize: 8 }
          }),
          api.get<Category[]>('/api/categories')
        ]);
        setProducts(productResponse?.items ?? []);
        setCategories(categoryResponse ?? []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Unable to load catalog.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query, category, page]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const params = new URLSearchParams(queryString);
    if (value) {
      params.set('query', value);
    } else {
      params.delete('query');
    }
    params.set('page', '1');
    router.push(`/?${params.toString()}`);
  };

  const handleCategoryChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    const params = new URLSearchParams(queryString);
    if (value) {
      params.set('category', value);
    } else {
      params.delete('category');
    }
    params.set('page', '1');
    router.push(`/?${params.toString()}`);
  };

  const handlePageChange = (nextPage: number) => {
    const params = new URLSearchParams(queryString);
    params.set('page', String(nextPage));
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="space-y-16">
      <Lightbox
        open={lightbox.open}
        src={lightbox.src}
        onClose={() => setLightbox({ open: false, src: null })}
      />

      <section className="bg-muted">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-4 py-16 md:flex-row md:px-6">
          <div className="space-y-6 md:w-1/2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
              DailyObjects Studio Collection
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Elevate your everyday with designer cases and precision-crafted accessories.
            </h1>
            <p className="text-base text-secondary md:text-lg">
              Discover minimalist, premium phone cases, sleeves, and tech accessories with bold photography, curated
              materials, and limited seasonal drops. Built for modern professionals who value form and function.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg">Shop New Arrivals</Button>
              <Button variant="outline" size="lg">
                Explore Collections
              </Button>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="aspect-[4/5] overflow-hidden rounded-lg bg-white shadow-lg">
              <img
                src="/images/hero.jpg"
                alt="DailyObjects premium case hero"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-[1.2fr,1fr]">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">Crafted for modern minimalists</h2>
            <p className="text-sm text-secondary">
              Our signature materials blend premium textures, streamlined silhouettes, and drop-tested protection.
              Every DailyObjects accessory is designed to amplify the everyday.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Curated Materials',
                  description: 'Italian vegan leather, anodized aluminum, and matte textures tuned for daily carry.'
                },
                {
                  title: 'Smart Variants',
                  description: 'Choose color, device size, and drop-tested protection levels with real-time availability.'
                },
                {
                  title: 'Secure Checkout',
                  description: 'Tokenized payments, express shipping, and instant order confirmation built in.'
                },
                {
                  title: 'Thoughtful Design',
                  description: 'Slim profiles, precision cutouts, and premium finishes for your devices.'
                }
              ].map((feature) => (
                <div key={feature.title} className="rounded-lg border border-border bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm text-secondary">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-border bg-muted">
            <img src="/images/feature.jpg" alt="DailyObjects craftsmanship" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-6 px-4 md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Featured Products</h2>
            <p className="text-sm text-secondary">Explore the latest DailyObjects drops and essentials.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Input
              value={query}
              onChange={handleSearchChange}
              placeholder="Search cases, sleeves, accessories"
              aria-label="Search products"
            />
            <select
              value={category}
              onChange={handleCategoryChange}
              className="h-10 rounded-md border border-border bg-white px-3 text-sm text-foreground"
              aria-label="Filter by category"
            >
              <option value="">All categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug || ''}>
                  {cat.name || 'Category'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-sm text-secondary">
            <Spinner /> Loading curated products...
          </div>
        ) : error ? (
          <div className="rounded-lg border border-border bg-white p-6 text-sm text-error">{error}</div>
        ) : products.length === 0 ? (
          <div className="rounded-lg border border-border bg-white p-6 text-sm text-secondary">
            No products match these filters. Try adjusting your search.
          </div>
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
      </section>

      <section className="bg-foreground text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-6">
          <div className="max-w-xl space-y-3">
            <h2 className="text-2xl font-semibold">Ready to upgrade your everyday carry?</h2>
            <p className="text-sm text-slate-200">
              Join DailyObjects and unlock member-only launches, wishlists, and tailored recommendations.
            </p>
          </div>
          <div className="w-full max-w-sm overflow-hidden rounded-lg border border-white/20">
            <img src="/images/cta.jpg" alt="DailyObjects CTA" className="h-full w-full object-cover" />
          </div>
          <Button size="lg" className="bg-white text-foreground hover:bg-slate-100">
            Create an account
          </Button>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 text-sm text-secondary md:flex-row md:items-center md:justify-between md:px-6">
          <div>© 2024 DailyObjects. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="/account" className="hover:text-foreground">
              Account
            </a>
            <a href="/cart" className="hover:text-foreground">
              Cart
            </a>
            <a href="/checkout" className="hover:text-foreground">
              Checkout
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
