import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import {
  OrderSide,
  OrderStatus,
  OrderType,
  PrismaClient,
  TradingType,
} from '@prisma/client';

const prisma = new PrismaClient();

function rand(min: number, max: number, decimals = 4): number {
  const v = Math.random() * (max - min) + min;
  return Number(v.toFixed(decimals));
}

function refCode(): string {
  return randomUUID().replace(/-/g, '').slice(0, 8).toUpperCase();
}

// Approximate reference prices for seeded data.
const PRICES: Record<string, number> = {
  BTC: 64000,
  ETH: 3200,
  USDT: 1,
};

async function main() {
  console.log('[seed] seeding NexVault database...');

  // ── Super admin ─────────────────────────────────────────
  const adminPassword = await bcrypt.hash('Admin@123456', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@nexvault.io' },
    update: {},
    create: {
      email: 'admin@nexvault.io',
      username: 'nexadmin',
      password: adminPassword,
      firstName: 'Nex',
      lastName: 'Admin',
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      kycStatus: 'APPROVED',
      kycLevel: 2,
      isEmailVerified: true,
      referralCode: 'NEXADMIN',
    },
  });
  console.log(`[seed] admin ready: ${admin.email}`);

  // ── 5 regular users ─────────────────────────────────────
  const userPassword = await bcrypt.hash('User@123456', 10);
  const sampleUsers = [
    { email: 'alice@nexvault.io', username: 'alice', firstName: 'Alice', lastName: 'Nguyen' },
    { email: 'bob@nexvault.io', username: 'bob', firstName: 'Bob', lastName: 'Smith' },
    { email: 'carol@nexvault.io', username: 'carol', firstName: 'Carol', lastName: 'Diaz' },
    { email: 'dave@nexvault.io', username: 'dave', firstName: 'Dave', lastName: 'Kim' },
    { email: 'erin@nexvault.io', username: 'erin', firstName: 'Erin', lastName: 'Lee' },
  ];

  const currencies = ['USDT', 'BTC', 'ETH'] as const;

  for (const u of sampleUsers) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        ...u,
        password: userPassword,
        role: 'USER',
        status: 'ACTIVE',
        kycStatus: 'APPROVED',
        kycLevel: 1,
        isEmailVerified: true,
        referralCode: refCode(),
      },
    });

    // ── Wallets (USDT, BTC, ETH) ──────────────────────────
    for (const currency of currencies) {
      const balance =
        currency === 'USDT' ? rand(1000, 50000, 2) : rand(0.1, 5, 6);
      await prisma.wallet.upsert({
        where: { userId_currency: { userId: user.id, currency } },
        update: {},
        create: {
          userId: user.id,
          currency,
          balance,
          lockedBalance: 0,
          network: currency === 'BTC' ? 'Bitcoin' : currency === 'ETH' ? 'ERC20' : 'TRC20',
          address: `0x${randomUUID().replace(/-/g, '')}`,
        },
      });
    }

    // ── Sample orders ─────────────────────────────────────
    const symbols = ['BTC/USDT', 'ETH/USDT'];
    for (let i = 0; i < 3; i++) {
      const symbol = symbols[i % symbols.length];
      const base = symbol.split('/')[0];
      const price = PRICES[base] * (1 + rand(-0.03, 0.03, 4));
      const quantity = base === 'BTC' ? rand(0.01, 0.5, 6) : rand(0.1, 3, 6);
      const side: OrderSide = i % 2 === 0 ? OrderSide.BUY : OrderSide.SELL;
      const status: OrderStatus = i === 0 ? OrderStatus.OPEN : OrderStatus.FILLED;
      const totalValue = Number((price * quantity).toFixed(4));

      const order = await prisma.order.create({
        data: {
          userId: user.id,
          symbol,
          orderType: OrderType.LIMIT,
          tradingType: TradingType.SPOT,
          side,
          status,
          price,
          quantity,
          filledQty: status === OrderStatus.FILLED ? quantity : 0,
          totalValue,
          fee: Number((totalValue * 0.001).toFixed(6)),
          filledAt: status === OrderStatus.FILLED ? new Date() : null,
        },
      });

      // A trade for filled orders.
      if (status === OrderStatus.FILLED) {
        await prisma.trade.create({
          data: {
            userId: user.id,
            orderId: order.id,
            symbol,
            side,
            price,
            quantity,
            fee: Number((totalValue * 0.001).toFixed(6)),
            total: totalValue,
            isMaker: side === OrderSide.SELL,
          },
        });
      }
    }

    // ── Sample deposit ────────────────────────────────────
    const depAmount = rand(500, 5000, 2);
    await prisma.deposit.create({
      data: {
        userId: user.id,
        currency: 'USDT',
        network: 'TRC20',
        amount: depAmount,
        fee: 0,
        netAmount: depAmount,
        status: 'CONFIRMED',
        txHash: randomUUID().replace(/-/g, ''),
        toAddress: `T${randomUUID().replace(/-/g, '').slice(0, 33)}`,
        confirmedAt: new Date(),
      },
    });

    // ── Sample withdrawal ─────────────────────────────────
    const wdAmount = rand(100, 1000, 2);
    await prisma.withdrawal.create({
      data: {
        userId: user.id,
        currency: 'USDT',
        network: 'TRC20',
        amount: wdAmount,
        fee: 1,
        netAmount: Number((wdAmount - 1).toFixed(2)),
        toAddress: `T${randomUUID().replace(/-/g, '').slice(0, 33)}`,
        status: 'PENDING',
      },
    });

    console.log(`[seed] user ready: ${user.email}`);
  }

  // ── System settings ─────────────────────────────────────
  const settings: Array<[string, string]> = [
    ['platform_name', 'NexVault'],
    ['maintenance_mode', 'false'],
    ['default_maker_fee_bps', '10'],
    ['default_taker_fee_bps', '20'],
    ['min_withdrawal_usdt', '10'],
  ];
  for (const [key, value] of settings) {
    await prisma.systemSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  console.log('[seed] done.');
  console.log('[seed] admin login: admin@nexvault.io / Admin@123456');
  console.log('[seed] user login:  alice@nexvault.io / User@123456 (and bob/carol/dave/erin)');
}

main()
  .catch((e) => {
    console.error('[seed] error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
