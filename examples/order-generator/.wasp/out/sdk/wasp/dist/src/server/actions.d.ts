import type { CreateClient, UpsertContract, PlaceOrder } from "wasp/server/operations";
export declare const createClient: CreateClient<{
    name: string;
    email: string;
}, {
    id: string;
}>;
export declare const upsertContract: UpsertContract<{
    clientId: string;
    title: string;
    validFrom: string;
    validTo?: string | null;
    currency?: string;
    items: Array<{
        sku: string;
        name: string;
        unitPrice: string;
        unit?: string;
        isActive?: boolean;
    }>;
}, {
    id: string;
}>;
export declare const placeOrder: PlaceOrder<{
    clientId: string;
    contractId: string;
    items: Array<{
        contractItemId: string;
        quantity: number;
    }>;
}, {
    id: string;
}>;
//# sourceMappingURL=actions.d.ts.map