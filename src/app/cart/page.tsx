'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

function CartPage() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10 md:px-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-foreground">Your Cart</h1>
        <p className="text-sm text-secondary">Review your DailyObjects selections before checkout.</p>
      </header>
      <div className="grid gap-8 md:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <div className="flex gap-4 rounded-lg border border-border p-4">
            <img
              src="/images/feature.jpg"
              alt="Obsidian Matte Case"
              className="h-24 w-20 rounded-md object-cover"
            />
            <div className="flex-1 space-y-2">
              <h3 className="text-sm font-semibold">Obsidian Matte Case</h3>
              <p className="text-sm text-secondary">USD 59.00</p>
              <div className="w-24">
                <Input
                  label="Qty"
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    setQuantity(Number(event.target.value))
                  }
                />
              </div>
            </div>
            <Button variant="ghost">Remove</Button>
          </div>
        </div>
        <aside className="space-y-4 rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <div className="space-y-2 text-sm text-secondary">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>USD 59.00</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>USD 6.00</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>USD 4.80</span>
            </div>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>USD 69.80</span>
          </div>
          <Button size="lg" className="w-full">
            Proceed to checkout
          </Button>
        </aside>
      </div>
    </div>
  );
}

export default CartPage;
