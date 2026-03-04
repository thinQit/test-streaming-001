'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api } from '@/lib/api';
import type { Order } from '@/types';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';

function OrderDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOrder = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await api.get<Order>(`/api/orders/${id}`);
        setOrder(data ?? null);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Unable to load order.');
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto flex w-full max-w-4xl items-center gap-2 px-4 py-10 text-secondary md:px-6">
        <Spinner /> Loading order...
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10 md:px-6">
        <div className="rounded-lg border border-border bg-white p-6 text-sm text-error">{error}</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10 text-sm text-secondary md:px-6">
        Order not found.
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10 md:px-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-foreground">Order {order.id}</h1>
        <Badge variant={order.status === 'completed' ? 'success' : 'warning'}>
          {order.status || 'pending'}
        </Badge>
        <p className="text-sm text-secondary">
          Placed on {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
        </p>
      </header>
      <div className="space-y-4 rounded-lg border border-border p-6">
        <p className="text-sm text-secondary">Order total</p>
        <p className="text-lg font-semibold text-foreground">
          {order.currency || 'USD'} {order.total?.toFixed(2) || '0.00'}
        </p>
      </div>
      <div className="rounded-lg border border-border p-6 text-sm text-secondary">
        Shipping and billing summaries will appear here along with tracking updates.
      </div>
    </div>
  );
}

export default OrderDetailPage;
