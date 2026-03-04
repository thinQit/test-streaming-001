import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcryptjs.hash('AdminPass123!', 10);
  const customerPassword = await bcryptjs.hash('CustomerPass123!', 10);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@dailyobjects.com',
      passwordHash: adminPassword,
      name: 'DailyObjects Admin',
      roles: JSON.stringify(['admin'])
    }
  });

  const customer = await prisma.user.create({
    data: {
      email: 'hello@dailyobjects.com',
      passwordHash: customerPassword,
      name: 'Avery Patel',
      phone: '+1-555-012-3456',
      roles: JSON.stringify(['customer'])
    }
  });

  const cases = await prisma.category.create({
    data: {
      name: 'Phone Cases',
      slug: 'phone-cases',
      description: 'Premium cases crafted for modern devices.',
      order: 1
    }
  });

  const accessories = await prisma.category.create({
    data: {
      name: 'Tech Accessories',
      slug: 'tech-accessories',
      description: 'Refined accessories for everyday carry.',
      order: 2
    }
  });

  await prisma.product.create({
    data: {
      title: 'Obsidian Matte iPhone Case',
      slug: 'obsidian-matte-iphone-case',
      description: 'Slim protection with matte finish and precision fit.',
      categoryId: cases.id,
      variants: JSON.stringify([
        { color: 'Obsidian', size: 'iPhone 15 Pro', stock: 42 },
        { color: 'Graphite', size: 'iPhone 15', stock: 18 }
      ]),
      price: 59,
      currency: 'USD',
      images: JSON.stringify(['/images/hero.jpg', '/images/feature.jpg']),
      inventory: 60,
      metadata: JSON.stringify({ material: 'Vegan leather', finish: 'Matte' })
    }
  });

  await prisma.product.create({
    data: {
      title: 'Sandstone AirPods Sleeve',
      slug: 'sandstone-airpods-sleeve',
      description: 'Soft-touch sleeve with reinforced interior lining.',
      categoryId: accessories.id,
      variants: JSON.stringify([{ color: 'Sandstone', size: 'AirPods Pro', stock: 25 }]),
      price: 39,
      currency: 'USD',
      images: JSON.stringify(['/images/feature.jpg', '/images/cta.jpg']),
      inventory: 25,
      metadata: JSON.stringify({ material: 'Microfiber', finish: 'Textured' })
    }
  });

  const address = await prisma.address.create({
    data: {
      userId: customer.id,
      fullName: 'Avery Patel',
      line1: '123 Studio Avenue',
      line2: 'Suite 4B',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US'
    }
  });

  await prisma.user.update({
    where: { id: customer.id },
    data: { addresses: JSON.stringify([address.id]) }
  });

  const cart = await prisma.cart.create({
    data: {
      userId: customer.id,
      items: JSON.stringify([
        { productId: 'seed-placeholder', quantity: 1, variantId: 'obsidian' }
      ]),
      subtotal: 59,
      currency: 'USD'
    }
  });

  const order = await prisma.order.create({
    data: {
      userId: customer.id,
      items: cart.items,
      total: cart.subtotal,
      currency: 'USD',
      status: 'pending',
      shippingAddress: JSON.stringify({
        fullName: 'Avery Patel',
        line1: '123 Studio Avenue',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'US'
      }),
      billingAddress: JSON.stringify({
        fullName: 'Avery Patel',
        line1: '123 Studio Avenue',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'US'
      }),
      paymentIntentId: 'pi_seed_123'
    }
  });

  await prisma.payment.create({
    data: {
      orderId: order.id,
      provider: 'stripe',
      status: 'pending',
      amount: order.total || 0,
      currency: order.currency || 'USD'
    }
  });

  console.log({ admin: admin.email, customer: customer.email });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
