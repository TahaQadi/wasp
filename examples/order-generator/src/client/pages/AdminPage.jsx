import React, { useState } from "react";
import { useQuery } from "@wasp/queries";
import { useAction } from "@wasp/actions";
import listClients from "@wasp/queries/listClients";
import createClient from "@wasp/actions/createClient";
import upsertContract from "@wasp/actions/upsertContract";

export default function Admin() {
  const { data: clients, refetch } = useQuery(listClients);
  const createClientAction = useAction(createClient);
  const upsertContractAction = useAction(upsertContract);
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [contractTitle, setContractTitle] = useState("");
  const [validFrom, setValidFrom] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [items, setItems] = useState([{ sku: "", name: "", unitPrice: "0.00", unit: "each" }]);

  const addItem = () => setItems([...items, { sku: "", name: "", unitPrice: "0.00", unit: "each" }]);
  const updateItem = (idx: number, field: string, value: string) => {
    const next = items.slice();
    // @ts-ignore
    next[idx][field] = value;
    setItems(next);
  };

  const onCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    await createClientAction({ name: clientName, email: clientEmail });
    setClientName("");
    setClientEmail("");
    await refetch();
  };

  const onCreateContract = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId) return;
    await upsertContractAction({ clientId: selectedClientId, title: contractTitle, validFrom, currency, items });
    setContractTitle("");
    setItems([{ sku: "", name: "", unitPrice: "0.00", unit: "each" }]);
  };

  return (
    <div>
      <h1>Admin</h1>
      <section>
        <h2>Create Client</h2>
        <form onSubmit={onCreateClient} style={{ display: "grid", gap: 8, maxWidth: 480 }}>
          <input placeholder="Name" value={clientName} onChange={(e) => setClientName(e.target.value)} required />
          <input placeholder="Email" value={clientEmail} onChange={(e) => setClientEmail(e.target.value)} required />
          <button type="submit">Create</button>
        </form>
      </section>

      <section style={{ marginTop: 24 }}>
        <h2>Create Contract</h2>
        <div style={{ marginBottom: 8 }}>
          <label>
            Client:
            <select value={selectedClientId ?? ""} onChange={(e) => setSelectedClientId(e.target.value || null)}>
              <option value="">Select client</option>
              {clients?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <form onSubmit={onCreateContract} style={{ display: "grid", gap: 8, maxWidth: 640 }}>
          <input placeholder="Contract title" value={contractTitle} onChange={(e) => setContractTitle(e.target.value)} required />
          <input type="date" placeholder="Valid from" value={validFrom} onChange={(e) => setValidFrom(e.target.value)} required />
          <input placeholder="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)} />
          <div>
            <h3>Items</h3>
            {items.map((it, idx) => (
              <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 8 }}>
                <input placeholder="SKU" value={it.sku} onChange={(e) => updateItem(idx, "sku", e.target.value)} required />
                <input placeholder="Name" value={it.name} onChange={(e) => updateItem(idx, "name", e.target.value)} required />
                <input placeholder="Unit price" value={it.unitPrice} onChange={(e) => updateItem(idx, "unitPrice", e.target.value)} required />
                <input placeholder="Unit" value={it.unit} onChange={(e) => updateItem(idx, "unit", e.target.value)} />
              </div>
            ))}
            <button type="button" onClick={addItem}>
              + Add item
            </button>
          </div>
          <button type="submit" disabled={!selectedClientId}>
            Create Contract
          </button>
        </form>
      </section>
    </div>
  );
}
