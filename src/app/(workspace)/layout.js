import AppShell from "@/components/app-shell";
import { VisitorProvider } from "@/context/visitor-context";

export default function WorkspaceLayout({ children }) {
  return (
    <AppShell>
      <VisitorProvider>{children}</VisitorProvider>
    </AppShell>
  );
}