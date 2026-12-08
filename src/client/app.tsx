import { AppNav, type AppNavItem } from "@clawnify/app/client";
import { useCrmState } from "./hooks/use-crm";
import { CrmContext } from "./context";
import { useRouter } from "./hooks/use-router";
import { ErrorBanner } from "./components/error-banner";
import { EmptyState, PageSkeleton } from "./components/shared";
import { Button } from "./components/ui/button";
import { TooltipProvider } from "./components/ui/tooltip";
import { ContactsPage } from "./components/contacts/contacts-page";
import { ContactDetail } from "./components/contacts/contact-detail";
import { CompaniesPage } from "./components/companies/companies-page";
import { DealsBoard } from "./components/deals/deals-board";
import { PropertiesPage } from "./components/properties/properties-page";

// One definition of the navigation. <AppNav> paints it as this app's own
// sidebar when opened directly, and hands it to the Clawnify dashboard's
// sidebar when embedded there. Each record type owns a colour: the tile
// behind its icon.
const RECORDS: AppNavItem[] = [
  // The app opens on people. This hidden item is what the app's name opens
  // (the brand row standalone, the app's row in the dashboard).
  { id: "home", label: "People", href: "/", home: true },
  { id: "contacts", label: "People", icon: "users", href: "/contacts", color: "blue" },
  { id: "companies", label: "Companies", icon: "building-2", href: "/companies", color: "violet" },
  { id: "deals", label: "Deals", icon: "dollar-sign", href: "/deals", color: "green" },
];
const SETTINGS: AppNavItem[] = [
  { id: "properties", label: "Attributes", icon: "settings", href: "/settings/properties" },
];

export function App() {
  const isAgent = document.documentElement.hasAttribute("data-agent");
  const state = useCrmState(isAgent);
  const { route, navigate } = useRouter();
  const activeKey = route.name === "contact" ? "contacts" : route.name;
  const counts: Record<string, number> = { contacts: state.stats.contacts, companies: state.stats.companies, deals: state.stats.deals };

  return (
    <CrmContext.Provider value={state}>
    <TooltipProvider delayDuration={200}>
      <div className="flex h-screen min-h-0 flex-col overflow-hidden bg-background text-foreground md:flex-row">
        <AppNav
          title="OpenDealflow"
          icon="users"
          active={activeKey}
          groups={[
            { items: RECORDS.map((n) => (counts[n.id] ? { ...n, count: counts[n.id] } : n)) },
            { label: "Settings", items: SETTINGS },
          ]}
          onNavigate={(item) => navigate(item.href ?? "/")}
        />
        <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {state.loading ? (
            <PageSkeleton />
          ) : (
            <>
              {route.name === "contacts" && <ContactsPage navigate={navigate} />}
              {route.name === "contact" && <ContactDetail id={route.id} navigate={navigate} />}
              {route.name === "companies" && <CompaniesPage />}
              {route.name === "deals" && <DealsBoard />}
              {route.name === "properties" && <PropertiesPage />}
              {route.name === "not-found" && (
                <EmptyState
                  title="That page doesn't exist."
                  action={<Button variant="secondary" onClick={() => navigate("/contacts")}>Back to contacts</Button>}
                />
              )}
            </>
          )}
        </main>
        <ErrorBanner />
      </div>
    </TooltipProvider>
    </CrmContext.Provider>
  );
}
