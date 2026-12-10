"use client";
// ADDED: imports and the component around the doc's fragment.
import { useFrontendTool } from "@copilotkit/react-core/v2";
import { z } from "zod";

export function DeleteOrder() {
  useFrontendTool({
    name: "deleteOrder",
    description: "Delete one of the signed-in user's orders",
    parameters: z.object({ orderId: z.string() }),
    handler: async ({ orderId }) => deleteOrder(orderId),
    webmcp: false,
  });

  return null;
}

// ADDED: deleteOrder is called above but never defined on the page.
async function deleteOrder(orderId: string) {
  return `Order ${orderId} deleted`;
}
