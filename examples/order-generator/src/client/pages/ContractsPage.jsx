import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@wasp/queries";
import { useAction } from "@wasp/actions";
import listContracts from "@wasp/queries/listContracts";
import placeOrder from "@wasp/actions/placeOrder";

export default function Contracts() {
  const params = useParams();
  const clientId = params.clientId as string;
  const { data: contracts } = useQuery(listContracts, { clientId });
  const placeOrderAction = useAction(placeOrder);
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const activeContract = useMemo(() => contracts?.[0], [contracts]);

  const setQty = (itemId: string, value: number) => setQuantities({ ...quantities, [itemId]: value });

  const onPlaceOrder = async () => {
    if (!activeContract) return;
    const items = Object.entries(quantities)
      .filter(([, q]) => (q ?? 0) > 0)
      .map(([contractItemId, quantity]) => ({ contractItemId, quantity }));
    if (!items.length) return;
    await placeOrderAction({ clientId, contractId: activeContract.id, items });
    setQuantities({});
  };

  if (!activeContract) return <div style={{ padding: 24 }}>No contracts found.</div>;

  return (
    <div style={{ padding: 24 }}>
      <h1>Contract: {activeContract.title}</h1>
      <table border={1} cellPadding={6} style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Unit price</th>
            <th>Qty</th>
          </tr>
        </thead>
        <tbody>
          {activeContract.items.map((it: any) => (
            <tr key={it.id}>
              <td>{it.sku}</td>
              <td>{it.name}</td>
              <td>
                {activeContract.currency} {Number(it.unitPrice).toFixed(2)} / {it.unit}
              </td>
              <td>
                <input
                  type="number"
                  min={0}
                  value={quantities[it.id] ?? 0}
                  onChange={(e) => setQty(it.id, parseInt(e.target.value || "0", 10))}
                  style={{ width: 80 }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button style={{ marginTop: 12 }} onClick={onPlaceOrder}>
        Place Order
      </button>
    </div>
  );
}
