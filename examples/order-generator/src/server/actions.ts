import type { CreateClient, UpsertContract, PlaceOrder } from "wasp/server/operations";

export const createClient: CreateClient<{ name: string; email: string }, { id: string }> = async (args, context) => {
  const client = await context.entities.Client.create({ data: { name: args.name, email: args.email } });
  return { id: client.id };
};

export const upsertContract: UpsertContract<{ clientId: string; title: string; validFrom: string; validTo?: string | null; currency?: string; items: Array<{ sku: string; name: string; unitPrice: string; unit?: string; isActive?: boolean }> }, { id: string }> = async (args, context) => {
  const { clientId, title, validFrom, validTo, currency = "USD", items } = args;
  const contract = await context.entities.Contract.create({
    data: {
      clientId,
      title,
      validFrom: new Date(validFrom),
      validTo: validTo ? new Date(validTo) : null,
      currency,
      items: {
        create: items.map((it) => {
          const unitPriceCents = Math.round(Number(it.unitPrice) * 100);
          return {
            sku: it.sku,
            name: it.name,
            unitPriceCents,
            unit: it.unit ?? "each",
            isActive: it.isActive ?? true,
          };
        }),
      },
    },
  });
  return { id: contract.id };
};

export const placeOrder: PlaceOrder<{ clientId: string; contractId: string; items: Array<{ contractItemId: string; quantity: number }> }, { id: string }> = async (args, context) => {
  const contractItems = await context.entities.ContractItem.findMany({
    where: { id: { in: args.items.map((i) => i.contractItemId) }, contractId: args.contractId },
  });

  const priceById = new Map(contractItems.map((ci) => [ci.id, ci.unitPriceCents]));
  const orderItemsData = args.items.map((i) => {
    const unitPrice = priceById.get(i.contractItemId);
    if (!unitPrice) throw new Error("Invalid contract item");
    const unitPriceCents = Number(unitPrice);
    const lineTotalCents = unitPriceCents * i.quantity;
    return { contractItemId: i.contractItemId, quantity: i.quantity, unitPriceCents, lineTotalCents };
  });
  const totalCents = orderItemsData.reduce((acc, it) => acc + it.lineTotalCents, 0);

  const order = await context.entities.Order.create({
    data: {
      clientId: args.clientId,
      contractId: args.contractId,
      totalCents,
      items: { create: orderItemsData },
    },
  });
  return { id: order.id };
};
