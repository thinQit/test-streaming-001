'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import type { PaginatedResponse, Product } from '@/types';
import Button from '@/components/ui/Button';
import Spinner from '@/components/ui/Spinner';

function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await api.get<PaginatedResponse<Product>>('/api/products', {
          params: { page: 1, pageSize: 5 }
        });
        setProducts(data?.items ?? []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Unable to load products.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:px-6">
      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Admin Dashboard</h1>
          <p className="text-sm text-secondary">Manage catalog, categories, and inventory.</p>
        </div>
        <Button>Create product</Button>
      </header>

      {loading ? (
        <div className="flex items-center gap-2 text-secondary">
          <Spinner /> Loading products...
        </div>
      ) : error ? (
        <div className="rounded-lg border border-border bg-white p-6 text-sm text-error">{error}</div>
      ) : products.length === 0 ? (
        <div className="rounded-lg border border-border bg-white p-6 text-sm text-secondary">No products yet.</div>
      ) : (
        <div className="rounded-lg border border-border bg-white">
          <div className="grid grid-cols-4 border-b border-border px-4 py-3 text-xs font-semibold uppercase text-secondary">
            <span>Product</span>
            <span>Price</span>
            <span>Inventory</span>
            <span>Actions</span>
          </div>
          {products.map((product) => (
            <div key={product.id} className="grid grid-cols-4 items-center px-4 py-3 text-sm">
              <span>{product.title || 'Untitled'}</span>
              <span>
                {product.currency || 'USD'} {product.price?.toFixed(2) || '0.00'}
              </span>
              <span>{product.inventory ?? 0}</span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Edit
                </Button>
                <Button size="sm" variant="ghost">
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminPage;
