import React from "react";
import { Outlet, Link } from "react-router-dom";
export function Root() {
    return (<div style={{ padding: 24, maxWidth: 960, margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <h3>Order Generator</h3>
        <nav style={{ display: "flex", gap: 12 }}>
          <Link to="/">Home</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </header>
      <Outlet />
    </div>);
}
//# sourceMappingURL=Root.jsx.map