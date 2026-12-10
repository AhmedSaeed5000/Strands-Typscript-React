"use client";
// ADDED: WebMCP page, "Expose every tool": OrderSearch plus the doc's deleteOrder tool, which opts out
// with `webmcp: false`.
import { OrderSearch } from "../OrderSearch";
import { DeleteOrder } from "./DeleteOrder";

export default function EveryToolPage() {
  return (
    <main style={{ padding: 24 }}>
      <OrderSearch />
      <DeleteOrder />
      <p>defaultWebMCPTools: searchOrders exposed, deleteOrder kept for the agent</p>
    </main>
  );
}
