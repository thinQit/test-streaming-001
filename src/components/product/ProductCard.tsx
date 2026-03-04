'use client';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onImageClick?: (src: string) => void;
}

export function ProductCard({ product, onImageClick }: ProductCardProps) {
  const imageSrc = (product.images?.[0] as string) || '/images/feature.jpg';

  return (
    <Card className="group overflow-hidden">
      <button
        type="button"
        className="aspect-[4/5] w-full bg-muted"
        aria-label={`Open preview for ${product.title || 'product'}`}
        onClick={() => onImageClick?.(imageSrc)}
      >
        <img
          src={imageSrc}
          alt={product.title || 'Product image'}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </button>
      <div className="space-y-2 p-4">
        <Link href={`/product/${product.slug || product.id}`} className="block">
          <h3 className="text-sm font-semibold text-foreground">
            {product.title || 'Premium Case'}
          </h3>
        </Link>
        <p className="text-sm text-secondary">
          {product.currency || 'USD'} {product.price?.toFixed(2) || '59.00'}
        </p>
      </div>
    </Card>
  );
}

export default ProductCard;
