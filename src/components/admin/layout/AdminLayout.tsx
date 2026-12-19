import { useEffect, useMemo, useState, lazy, Suspense, useCallback } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  BadgeDollarSign,
  CalendarDays,
  ClipboardList,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Mail,
  Send,
  Shield,
  Settings,
  Ticket,
  Users,
  Wrench,
  Search,
  ScrollText,
  MessageSquare,
  FileSignature,
  Inbox,
  Percent,
  Truck,
  TrendingUp,
  Receipt,
  ShieldCheck,
  ShieldAlert,
  PackageCheck,
  ChevronDown,
  Plus,
  FileCog,
  LifeBuoy,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { GlobalSearch, useGlobalSearch } from "@/components/admin/GlobalSearch";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const AIChatBot = lazy(() => import("@/components/chat/AIChatBot"));

/**
 * Phase 5 — Admin navigation consolidated into exactly eight top-level
 * sections. No routes were deleted; pages that used to live at the top
 * level are now reachable through these groups. Bookmarked legacy URLs
 * continue to work because every route is still defined in App.tsx.
 */
type NavChild = { label: string; to: string };
type NavSection = { label: string; icon: typeof LayoutGrid; to?: string; children?: NavChild[] };

// Feature flags for sections that are not part of production today.
// Toggle by setting VITE_FEATURE_REWARDS / VITE_FEATURE_REFERRALS /
// VITE_FEATURE_CAMPAIGNS to "true". Default = hidden.
const env = (import.meta as any).env ?? {};
const FEATURE_CAMPAIGNS  = String(env.VITE_FEATURE_CAMPAIGNS ?? "")  === "true";

const navSections: NavSection[] = [
  { label: "Overview", icon: LayoutGrid, to: "/admin/overview" },
  {
    label: "Sales", icon: Inbox, children: [
      { label: "Quote Requests", to: "/admin/quote-requests" },
      { label: "Quotes",         to: "/admin/quotes" },
      { label: "Business Leads", to: "/admin/business-leads" },
      { label: "Business Quotes", to: "/admin/business-quotes" },
      { label: "Outreach",       to: "/admin/outreach" },
      { label: "Partners",       to: "/admin/partners" },
      ...(FEATURE_CAMPAIGNS ? [{ label: "Campaigns", to: "/admin/campaigns" }] : []),
    ],
  },
  { label: "Customers", icon: Users, to: "/admin/customers" },
  { label: "OCCTA Care", icon: LifeBuoy, to: "/admin/care" },
  {
    label: "Orders", icon: ClipboardList, children: [
      { label: "All Orders",             to: "/admin/orders" },
      { label: "Installations",          to: "/admin/installations" },
      { label: "Services",               to: "/admin/services" },
      { label: "SIM Orders",             to: "/admin/sim-orders" },
      { label: "SIM Plans",              to: "/admin/sim-plans" },
    ],
  },
  {
    label: "Billing", icon: BadgeDollarSign, children: [
      { label: "Invoices",      to: "/admin/billing" },
      { label: "DD Setup Requests", to: "/admin/payment-requests" },
      { label: "Direct Debit",  to: "/admin/payments-dd" },
      { label: "Reconciliation", to: "/admin/billing/reconciliation" },
      { label: "Payment reconciliation", to: "/admin/billing/payment-reconciliation" },
      { label: "Payment details", to: "/admin/billing/payment-details" },
      { label: "Live Chain Check", to: "/admin/billing/chain-check" },
    ],
  },
  {
    label: "Support", icon: Ticket, children: [
      { label: "Tickets",          to: "/admin/tickets" },
      { label: "Complaints",       to: "/admin/complaints" },
      { label: "Service Status",   to: "/admin/service-status" },
      { label: "Communications",   to: "/admin/communications" },
      { label: "Chat Transcripts", to: "/admin/chat-transcripts" },
      { label: "Live Chat",        to: "/admin/live-chat" },
      { label: "Knowledge Base",   to: "/admin/knowledge-base" },
      { label: "Blog",             to: "/admin/blog" },
    ],
  },
  {
    label: "Products & Pricing", icon: Percent, children: [
      { label: "Plans",             to: "/admin/plans" },
      { label: "Suppliers",         to: "/admin/suppliers" },
      { label: "Giacom Import",     to: "/admin/suppliers/giacom-import" },
      { label: "Pricing Rules",     to: "/admin/pricing-rules" },
      { label: "Margin Rules",      to: "/admin/margin-rules" },
      { label: "Fair Pricing",      to: "/admin/fair-pricing" },
      { label: "VAT",               to: "/admin/vat-settings" },
      { label: "Contract Benefits", to: "/admin/contract-benefits" },
      { label: "Rewards & cash payouts", to: "/admin/rewards" },
      { label: "Refer a friend", to: "/admin/referrals" },
    ],
  },
  {
    label: "Settings & Compliance", icon: Settings, children: [
      { label: "Settings",      to: "/admin/settings" },
      { label: "Journey Control", to: "/admin/journey-control" },
      { label: "Network Validation", to: "/admin/network-validation" },
      { label: "Notifications", to: "/admin/notification-settings" },
      { label: "Notification Events", to: "/admin/notification-events" },
      { label: "Webhook Monitor", to: "/admin/webhook-monitor" },
      { label: "Compliance",    to: "/admin/compliance" },
      { label: "Audit Log",     to: "/admin/audit-log" },
    ],
  },
];

type SearchResult = {
  id: string;
  type: "customer" | "order" | "guest_order" | "quote_request";
  label: string;
  description?: string | null;
  href: string;
};

type QuickActionType =
  | "ticket"
  | "installation"
  | "email"
  | null;

const accountNumberPattern = /^OCC\d{8}$/;

function CollapsibleGroup({
  label,
  Icon,
  children,
}: {
  label: string;
  Icon: typeof LayoutGrid;
  children: NavChild[];
}) {
  // Determine if any child route is active for default-open behaviour.
  const isChildActive =
    typeof window !== "undefined" &&
    children.some((c) => window.location.pathname.startsWith(c.to));
  const [open, setOpen] = useState<boolean>(isChildActive);
  return (
    <div className="space-y-0.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
      >
        <Icon className="h-3.5 w-3.5" />
        <span className="flex-1 text-left">{label}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open &&
        children.map((child) => (
          <NavLink
            key={child.to}
            to={child.to}
            className={({ isActive }) =>
              `block rounded border border-transparent pl-8 pr-2 py-1 text-sm transition ${
                isActive
                  ? "border-foreground bg-secondary text-foreground"
                  : "text-muted-foreground hover:border-foreground/40 hover:bg-secondary/60"
              }`
            }
          >
            {child.label}
          </NavLink>
        ))}
    </div>
  );
}

export const AdminLayout = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { open: globalSearchOpen, setOpen: setGlobalSearchOpen } = useGlobalSearch();
  const [searchTerm, setSearchTerm] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  // Phone / staff app: the sidebar becomes a slide-out menu with a bottom tab bar.
  const [menuOpen, setMenuOpen] = useState(false);
  const openChat = useCallback(() => setChatOpen(true), []);
  useEffect(() => {
    window.addEventListener("open-ai-chat", openChat);
    return () => window.removeEventListener("open-ai-chat", openChat);
  }, [openChat]);
  const [activeAction, setActiveAction] = useState<QuickActionType>(null);
  const [actionPayload, setActionPayload] = useState({
    accountNumber: "",
    subject: "",
    message: "",
    orderId: "",
    slotId: "",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    orderNumber: "",
  });
  const [matchedTicketCustomer, setMatchedTicketCustomer] = useState<{
    id: string;
    full_name: string | null;
    email: string | null;
    account_number: string | null;
  } | null>(null);
  const [isLookingUpTicketCustomer, setIsLookingUpTicketCustomer] = useState(false);

  const searchEnabled = searchTerm.trim().length >= 2;
  const normalizedSearchTerm = searchTerm.trim().toUpperCase();
  const isExactAccountNumber = accountNumberPattern.test(normalizedSearchTerm);

  const { data: searchResults = [], isFetching: isSearching } = useQuery({
    queryKey: ["admin-search", searchTerm],
    enabled: searchEnabled,
    queryFn: async () => {
      const term = searchTerm.trim();
      const [profiles, quoteRequests, guestOrders, orders] = await Promise.all([
        supabase
          .from("profiles")
          .select("id, full_name, email, phone, account_number")
          .or(
            `full_name.ilike.%${term}%,email.ilike.%${term}%,phone.ilike.%${term}%,account_number.ilike.%${term}%`
          )
          .limit(10),
        (supabase as any)
          .from("quote_requests")
          .select("id, reference, full_name, email, phone, postcode, status")
          .or(
            `full_name.ilike.%${term}%,email.ilike.%${term}%,phone.ilike.%${term}%,postcode.ilike.%${term}%,reference.ilike.%${term}%`
          )
          .order("created_at", { ascending: false })
          .limit(10),
        supabase
          .from("guest_orders")
          .select("id, order_number, full_name, email")
          .ilike("order_number", `%${term}%`)
          .limit(5),
        supabase
          .from("orders")
          .select("id, user_id, plan_name")
          .ilike("id", `%${term}%`)
          .limit(5),
      ]);

      const results: SearchResult[] = [];

      profiles.data?.forEach((profile) => {
        results.push({
          id: profile.id,
          type: "customer",
          label: profile.full_name || profile.email || "Customer",
          description: profile.account_number || profile.email || profile.phone,
          // Never route by UUID. Profiles without an account_number go
          // through the reconciliation queue instead of a broken link.
          href: profile.account_number
            ? `/admin/customers/${profile.account_number}`
            : "/admin/customers",
        });
      });

      quoteRequests.data?.forEach((request: any) => {
        results.push({
          id: request.id,
          type: "quote_request",
          label: `Quote Request ${request.reference || request.id.slice(0, 8)}`,
          description: [request.full_name, request.email, request.phone, request.postcode, request.status]
            .filter(Boolean)
            .join(" · "),
          href: `/admin/quote-requests?search=${encodeURIComponent(request.reference || request.email || request.phone || "")}`,
        });
      });

      guestOrders.data?.forEach((order) => {
        results.push({
          id: order.id,
          type: "guest_order",
          label: `Guest Order ${order.order_number}`,
          description: order.full_name || order.email,
          href: `/admin/orders?guest=${order.id}`,
        });
      });

      orders.data?.forEach((order) => {
        results.push({
          id: order.id,
          type: "order",
          label: `Order ${order.id.slice(0, 8)}`,
          description: order.plan_name,
          href: `/admin/orders?order=${order.id}`,
        });
      });

      return results;
    },
  });

  useEffect(() => {
    if (!isExactAccountNumber) return;
    let isActive = true;
    const lookupCustomer = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("id, account_number")
        .eq("account_number", normalizedSearchTerm)
        .maybeSingle();
      if (!isActive || !data) return;
      navigate(
        data.account_number
          ? `/admin/customers/${data.account_number}`
          : "/admin/customers",
      );
      setSearchTerm("");
    };
    lookupCustomer();
    return () => {
      isActive = false;
    };
  }, [isExactAccountNumber, normalizedSearchTerm, navigate]);

  useEffect(() => {
    if (activeAction !== "ticket") {
      setMatchedTicketCustomer(null);
      setIsLookingUpTicketCustomer(false);
      return;
    }
    const normalizedAccountNumber = actionPayload.accountNumber.trim().toUpperCase();
    if (!normalizedAccountNumber) {
      setMatchedTicketCustomer(null);
      setIsLookingUpTicketCustomer(false);
      return;
    }
    if (!accountNumberPattern.test(normalizedAccountNumber)) {
      setMatchedTicketCustomer(null);
      setIsLookingUpTicketCustomer(false);
      return;
    }

    let isActive = true;
    setMatchedTicketCustomer(null);
    setIsLookingUpTicketCustomer(true);
    const timeoutId = window.setTimeout(async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, email, account_number")
        .eq("account_number", normalizedAccountNumber)
        .maybeSingle();
      if (!isActive) return;
      if (error) {
        setMatchedTicketCustomer(null);
      } else {
        setMatchedTicketCustomer(data || null);
      }
      setIsLookingUpTicketCustomer(false);
    }, 300);

    return () => {
      isActive = false;
      window.clearTimeout(timeoutId);
    };
  }, [activeAction, actionPayload.accountNumber]);

  const actionTitle = useMemo(() => {
    switch (activeAction) {
      case "ticket":
        return "Create ticket";
      case "installation":
        return "Book installation";
      case "email":
        return "Send email";
      default:
        return "";
    }
  }, [activeAction]);

  const handleActionSubmit = async () => {
    try {
      if (activeAction === "ticket") {
        const normalizedAccountNumber = actionPayload.accountNumber.trim().toUpperCase();
        if (!accountNumberPattern.test(normalizedAccountNumber)) {
          toast({ title: "Enter a valid account number (OCC########).", variant: "destructive" });
          return;
        }
        const { data: customer, error: customerError } = await supabase
          .from("profiles")
          .select("id, full_name, email, account_number")
          .eq("account_number", normalizedAccountNumber)
          .maybeSingle();
        if (customerError) throw customerError;
        if (!customer) {
          toast({
            title: `Customer not found for ${normalizedAccountNumber}`,
            variant: "destructive",
          });
          return;
        }
        const { error } = await supabase.from("support_tickets").insert({
          user_id: customer.id,
          subject: actionPayload.subject,
          description: actionPayload.message,
          status: "open",
          priority: "medium",
        });
        if (error) throw error;
      }

      if (activeAction === "installation") {
        const { error } = await supabase.from("installation_bookings").insert({
          customer_name: actionPayload.customerName,
          customer_email: actionPayload.customerEmail,
          customer_phone: actionPayload.customerPhone,
          order_id: actionPayload.orderId,
          order_type: "admin",
          slot_id: actionPayload.slotId,
          status: "booked",
        });
        if (error) throw error;
      }

      if (activeAction === "email") {
        const { error } = await supabase.functions.invoke("send-email", {
          body: {
            type: "order_message",
            to: actionPayload.customerEmail,
            data: {
              full_name: actionPayload.customerName || "Customer",
              order_number: actionPayload.orderNumber,
              message: actionPayload.message,
            },
          },
        });
        if (error) throw error;
      }

      toast({ title: "Action completed" });
      setActiveAction(null);
      setActionPayload({
        accountNumber: "",
        subject: "",
        message: "",
        orderId: "",
        slotId: "",
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        orderNumber: "",
      });
      setMatchedTicketCustomer(null);
    } catch (error) {
      toast({
        title: "Action failed",
        description: "Please check the form details and try again.",
        variant: "destructive",
      });
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Persistent Admin Top Bar */}
      <div className="sticky top-0 z-40 border-b-2 border-foreground bg-muted/95 px-4 py-1.5 lg:static lg:bg-muted/40" style={{ paddingTop: "max(6px, env(safe-area-inset-top))" }}>
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between">
          <button
            type="button"
            className="-ml-2 flex h-10 w-10 items-center justify-center lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open admin menu"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Admin Console
          </span>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" asChild className="h-8">
              <Link to="/dashboard">
                <LayoutDashboard className="h-3.5 w-3.5 lg:mr-1.5" />
                <span className="hidden lg:inline">Dashboard</span>
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="h-8">
              <Link to="/">
                <ExternalLink className="h-3.5 w-3.5 lg:mr-1.5" />
                <span className="hidden lg:inline">Website</span>
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="h-8">
              <LogOut className="h-3.5 w-3.5 lg:mr-1.5" />
              <span className="hidden lg:inline">Log out</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {menuOpen && (
          <button
            type="button"
            aria-label="Close admin menu"
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}
        <aside
          className={`${menuOpen ? "fixed inset-y-0 left-0 z-50 block w-72 overflow-y-auto bg-background shadow-xl" : "hidden"} border-r border-border p-3 lg:static lg:block lg:min-h-[calc(100vh-42px)] lg:w-56 lg:bg-muted/20 lg:shadow-none`}
          style={menuOpen ? { paddingTop: "max(12px, env(safe-area-inset-top))" } : undefined}
        >
          <div className="mb-4 flex items-center gap-2 px-1">
            <Badge className="rounded px-2 py-0.5 text-[10px] uppercase">Admin</Badge>
            <span className="font-display text-sm">Ops Console</span>
            <button type="button" className="ml-auto flex h-9 w-9 items-center justify-center lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close admin menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="space-y-0.5" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setMenuOpen(false); }}>
            {navSections.map((section) => {
              const Icon = section.icon;
              if (section.to) {
                return (
                  <NavLink
                    key={section.label}
                    to={section.to}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded border border-transparent px-2 py-1.5 text-sm transition ${
                        isActive
                          ? "border-foreground bg-secondary text-foreground"
                          : "text-muted-foreground hover:border-foreground/40 hover:bg-secondary/60"
                      }`
                    }
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {section.label}
                  </NavLink>
                );
              }
              return (
                <CollapsibleGroup key={section.label} label={section.label} Icon={Icon} children={section.children ?? []} />
              );
            })}
          </nav>
        </aside>

        <div className="flex-1">
          <header className="border-b border-border bg-background/90 backdrop-blur lg:sticky lg:top-0 lg:z-10">
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="relative flex-1 max-w-xl">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setGlobalSearchOpen(true)}
                  className="w-full justify-start gap-2 border border-foreground text-muted-foreground h-9"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span className="flex-1 text-left">Search customers, orders...</span>
                  <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                    <span className="text-xs">⌘</span>K
                  </kbd>
                </Button>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" className="h-9 gap-1 border border-foreground">
                    <Plus className="h-3.5 w-3.5" /> Quick actions <ChevronDown className="h-3.5 w-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 border-2 border-foreground">
                  <DropdownMenuLabel>Create</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => setActiveAction("ticket")}>
                    <Ticket className="mr-2 h-3.5 w-3.5" /> Create ticket
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveAction("email")}>
                    <Mail className="mr-2 h-3.5 w-3.5" /> Send email
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveAction("installation")}>
                    <CalendarDays className="mr-2 h-3.5 w-3.5" /> Book installation
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Navigate</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link to="/admin/payment-requests"><Receipt className="mr-2 h-3.5 w-3.5" /> DD setup request</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/admin/billing"><BadgeDollarSign className="mr-2 h-3.5 w-3.5" /> Create invoice</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/admin/customers"><Users className="mr-2 h-3.5 w-3.5" /> Create customer</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Advanced</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link to="/admin/legacy-remediation"><FileCog className="mr-2 h-3.5 w-3.5" /> Legacy remediation</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/admin/audit-log"><ScrollText className="mr-2 h-3.5 w-3.5" /> Audit log</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main className="p-4 pb-24 admin-dense lg:pb-4">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Bottom tab bar on phones and in the OCCTA Admin app */}
      <nav
        aria-label="Admin shortcuts"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t-2 border-foreground bg-background lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {[
          { to: "/admin/overview", label: "Overview", Icon: LayoutGrid },
          { to: "/admin/customers", label: "Customers", Icon: Users },
          { to: "/admin/orders", label: "Orders", Icon: PackageCheck },
          { to: "/admin/billing", label: "Invoices", Icon: Receipt },
        ].map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/admin/billing"}
            className={({ isActive }) => `flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold ${isActive ? "bg-primary text-foreground" : "text-muted-foreground"}`}
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
        <button type="button" onClick={() => setMenuOpen(true)} className="flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-semibold text-muted-foreground">
          <MenuIcon className="h-5 w-5" />
          More
        </button>
      </nav>

      {chatOpen && (
        <Suspense fallback={null}>
          <AIChatBot initialOpen onClose={() => setChatOpen(false)} />
        </Suspense>
      )}

      <Dialog open={!!activeAction} onOpenChange={() => setActiveAction(null)}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display text-xl">
              <Mail className="h-5 w-5" />
              {actionTitle}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {activeAction === "ticket" && (
              <>
                <Input
                  placeholder="Account number (OCC12345678)"
                  value={actionPayload.accountNumber}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, accountNumber: event.target.value }))
                  }
                />
                {matchedTicketCustomer && (
                  <p className="text-xs text-muted-foreground">
                    Customer: {matchedTicketCustomer.full_name || "Customer"}{" "}
                    {matchedTicketCustomer.email ? `· ${matchedTicketCustomer.email}` : ""}
                  </p>
                )}
                {!matchedTicketCustomer &&
                  accountNumberPattern.test(actionPayload.accountNumber.trim().toUpperCase()) &&
                  !isLookingUpTicketCustomer && (
                    <p className="text-xs text-muted-foreground">
                      No customer found for {actionPayload.accountNumber.trim().toUpperCase()}.
                    </p>
                  )}
                <Input
                  placeholder="Subject"
                  value={actionPayload.subject}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, subject: event.target.value }))
                  }
                />
                <Textarea
                  placeholder="Issue description"
                  value={actionPayload.message}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, message: event.target.value }))
                  }
                />
              </>
            )}
            {activeAction === "installation" && (
              <>
                <Input
                  placeholder="Slot ID"
                  value={actionPayload.slotId}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, slotId: event.target.value }))
                  }
                />
                <Input
                  placeholder="Order ID"
                  value={actionPayload.orderId}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, orderId: event.target.value }))
                  }
                />
                <Input
                  placeholder="Customer name"
                  value={actionPayload.customerName}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, customerName: event.target.value }))
                  }
                />
                <Input
                  placeholder="Customer email"
                  value={actionPayload.customerEmail}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, customerEmail: event.target.value }))
                  }
                />
                <Input
                  placeholder="Customer phone"
                  value={actionPayload.customerPhone}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, customerPhone: event.target.value }))
                  }
                />
              </>
            )}
            {activeAction === "email" && (
              <>
                <Input
                  placeholder="Customer name"
                  value={actionPayload.customerName}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, customerName: event.target.value }))
                  }
                />
                <Input
                  placeholder="Customer email"
                  value={actionPayload.customerEmail}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, customerEmail: event.target.value }))
                  }
                />
                <Input
                  placeholder="Order number"
                  value={actionPayload.orderNumber}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, orderNumber: event.target.value }))
                  }
                />
                <Textarea
                  placeholder="Message"
                  value={actionPayload.message}
                  onChange={(event) =>
                    setActionPayload((prev) => ({ ...prev, message: event.target.value }))
                  }
                />
              </>
            )}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setActiveAction(null)}>
                Cancel
              </Button>
              <Button onClick={handleActionSubmit}>Submit</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Global Search (Ctrl+K) */}
      <GlobalSearch open={globalSearchOpen} onOpenChange={setGlobalSearchOpen} />
    </div>
  );
};
