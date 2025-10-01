import React from "react";
import { useQuery } from "@wasp/queries";
import listClients from "@wasp/queries/listClients";
export default function Home() {
    const { data: clients } = useQuery(listClients);
    return (<div style={{ padding: 24 }}>
      <h1>Order Generator</h1>
      <a href="/admin">Go to Admin</a>
      <h2>Clients</h2>
      <ul>
        {clients?.map((c) => (<li key={c.id}>
            {c.name} - <a href={`/contracts/${c.id}`}>View Contracts</a>
          </li>))}
      </ul>
    </div>);
}
//# sourceMappingURL=HomePage.jsx.map