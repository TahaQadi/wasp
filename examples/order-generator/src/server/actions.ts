import { prisma } from "@wasp/db";
import type { Action } from "@wasp/actions/types";

export const createClient: Action<{ name: string; email: string }, { id: string }> = async (args, _context) => {
  const client = await prisma.client.create({ data: { name: args.name, email: args.email } });
  return { id: client.id };
};

export const upsertContract: Action<{ clientId: string; title: string; validFrom: string; validTo?: string | null; currency?: string; items: Array<{ sku: string; name: string; unitPrice: string; unit?: string; isActive?: boolean }> }, { id: string }> = async (args, _context) => {
  const { clientId, title, validFrom, validTo, currency = "USD", items } = args;
  const contract = await prisma.contract.create({
    data: {
      clientId,
      title,
      validFrom: new Date(validFrom),
      validTo: validTo ? new Date(validTo) : null,
      currency,
      items: {
        create: items.map((it) => ({
          sku: it.sku,
          name: it.name,
          unitPrice: it.unitPrice,
          unit: it.unit ?? "each",
          isActive: it.isActive ?? true,
        })),
      },
    },
  });
  return { id: contract.id };
};

export const placeOrder: Action<{ clientId: string; contractId: string; items: Array<{ contractItemId: string; quantity: number }> }, { id: string }> = async (args, _context) => {
  const contractItems = await prisma.contractItem.findMany({
    where: { id: { in: args.items.map((i) => i.contractItemId) }, contractId: args.contractId },
  });

  const priceById = new Map(contractItems.map((ci) => [ci.id, ci.unitPrice]));
  const orderItemsData = args.items.map((i) => {
    const unitPrice = priceById.get(i.contractItemId);
    if (!unitPrice) throw new Error("Invalid contract item");
    const lineTotal = (BigInt(Math.round(Number(unitPrice) * 100)) * BigInt(i.quantity)).toString();
    return { contractItemId: i.contractItemId, quantity: i.quantity, unitPrice: unitPrice as any, lineTotal: (Number(unitPrice) * i.quantity).toFixed(2) as any };
  });
  const total = orderItemsData.reduce((acc, it) => acc + Number(it.lineTotal as any), 0).toFixed(2);

  const order = await prisma.order.create({
    data: {
      clientId: args.clientId,
      contractId: args.contractId,
      total: total as any,
      items: { create: orderItemsData },
    },
  });
  return { id: order.id };
};
