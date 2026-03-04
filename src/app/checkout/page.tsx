'use client';

import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

function CheckoutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10 md:px-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-foreground">Checkout</h1>
        <p className="text-sm text-secondary">Securely complete your purchase with tokenized payment.</p>
      </header>
      <div className="grid gap-8 md:grid-cols-[2fr,1fr]">
        <form className="space-y-6">
          <section className="space-y-4">
            <h2 className="text-lg font-semibold">Shipping Address</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Full name" placeholder="Jane Doe" />
              <Input label="Phone" placeholder="+1 (555) 123-4567" />
            </div>
            <Input label="Address line 1" placeholder="123 Studio Ave" />
            <Input label="Address line 2" placeholder="Suite 4B" />
            <div className="grid gap-4 md:grid-cols-3">
              <Input label="City" placeholder="New York" />
              <Input label="State" placeholder="NY" />
              <Input label="Postal code" placeholder="10001" />
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="text-lg font-semibold">Payment</h2>
            <div className="rounded-lg border border-border p-4 text-sm text-secondary">
              Secure payment tokenization will be handled here with your selected payment provider.
            </div>
          </section>
          <Button size="lg">Place order</Button>
        </form>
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
        </aside>
      </div>
    </div>
  );
}

export default CheckoutPage;
