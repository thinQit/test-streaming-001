'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
import type { PaginatedResponse, Product } from '@/types';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';
import { Lightbox } from '@/components/common/Lightbox';

function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ open: boolean; src: string | null }>({
    open: false,
    src: null
  });

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const productResponse = await api.get<Product>(`/api/products/${slug}`);
        setProduct(productResponse ?? null);
        const relatedResponse = await api.get<PaginatedResponse<Product>>('/api/products', {
          params: { page: 1, pageSize: 4 }
        });
        setRelated(relatedResponse?.items ?? []);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Unable to load product.');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-4 py-10 text-secondary md:px-6">
        <Spinner /> Loading product...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
        <div className="rounded-lg border border-border bg-white p-6 text-sm text-error">{error}</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-10 text-sm text-secondary md:px-6">
        Product not found.
      </div>
    );
  }

  const primaryImage = (product.images?.[0] as string) || '/images/feature.jpg';

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-10 md:px-6">
      <Lightbox
        open={lightbox.open}
        src={lightbox.src}
        onClose={() => setLightbox({ open: false, src: null })}
      />

      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <button
            type="button"
            className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-muted"
            onClick={() => setLightbox({ open: true, src: primaryImage })}
            aria-label="Open product image"
          >
            <img
              src={primaryImage}
              alt={product.title || 'Product image'}
              className="h-full w-full object-cover"
            />
          </button>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((index) => {
              const imageSrc = (product.images?.[index] as string) || '/images/feature.jpg';
              return (
                <button
                  key={index}
                  type="button"
                  className="aspect-square overflow-hidden rounded-md bg-muted"
                  onClick={() => setLightbox({ open: true, src: imageSrc })}
                >
                  <img src={imageSrc} alt="Product thumbnail" className="h-full w-full object-cover" />
                </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.2em] text-secondary">SKU {product.id}</p>
            <h1 className="text-3xl font-semibold text-foreground">{product.title}</h1>
            <p className="text-lg font-semibold text-foreground">
              {product.currency || 'USD'} {product.price?.toFixed(2) || '59.00'}
            </p>
          </div>
          <p className="text-sm text-secondary">
            {product.description ||
              'Engineered with precision materials, this case delivers slim protection, bold texture, and a refined silhouette.'}
          </p>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">Stock Status</p>
            <Badge variant={product.inventory && product.inventory > 0 ? 'success' : 'warning'}>
              {product.inventory && product.inventory > 0 ? 'In stock' : 'Limited stock'}
            </Badge>
          </div>
          <div className="rounded-lg border border-border p-4 text-sm text-secondary">
            Select color, size, and protection level to see updated pricing and availability.
          </div>
          <div className="flex gap-3">
            <Button size="lg">Add to cart</Button>
            <Button variant="outline" size="lg">
              Save to wishlist
            </Button>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">Related products</h2>
        {related.length === 0 ? (
          <p className="text-sm text-secondary">No related products available right now.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <div key={item.id} className="rounded-lg border border-border bg-white p-4">
                <div className="aspect-[4/5] rounded-md bg-muted">
                  <img
                    src={(item.images?.[0] as string) || '/images/feature.jpg'}
                    alt={item.title || 'Related product'}
                    className="h-full w-full rounded-md object-cover"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-foreground">{item.title || 'DailyObjects Essential Case'}</p>
                <p className="text-sm text-secondary">
                  {item.currency || 'USD'} {item.price?.toFixed(2) || '49.00'}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ProductDetailPage;
