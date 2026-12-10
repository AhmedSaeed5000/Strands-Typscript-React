// ADDED: WebMCP page, "Expose every tool": the doc's layout.tsx fragment as this route's own layout (the app
// layout keeps the quickstart provider); the import and the function around it are ours.
import { CopilotKitProvider } from "@copilotkit/react-core/v2";

export default function EveryToolLayout({ children }: { children: React.ReactNode }) {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit" defaultWebMCPTools>
      {children}
    </CopilotKitProvider>
  );
}
