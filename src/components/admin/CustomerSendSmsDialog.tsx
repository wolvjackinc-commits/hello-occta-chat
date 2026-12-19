import { useEffect, useState, type ReactNode } from "react";
import { MessageSquare } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface Props {
  customer: { id: string; full_name: string | null; phone: string | null; account_number: string | null };
  onSent?: () => void;
  trigger?: ReactNode;
}

const MAX = 300;

const SKIP_REASONS: Record<string, string> = {
  no_mobile: "This customer has no valid UK mobile number on their profile.",
  customer_deleted: "This customer has been deleted, so no text was sent.",
  disabled: "Customer texts are switched off in settings.",
};

/** Admin → Customer → Communications: send a one-off service text. */
export function CustomerSendSmsDialog({ customer, onSent, trigger }: Props) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [recent, setRecent] = useState<{ id: string; created_at: string; kind: string; status: string; body: string }[]>([]);

  useEffect(() => {
    if (!open) return;
    (supabase as any)
      .from("customer_sms_log")
      .select("id, created_at, kind, status, body")
      .eq("user_id", customer.id)
      .order("created_at", { ascending: false })
      .limit(10)
      .then(({ data }: { data: any[] | null }) => setRecent(data ?? []));
  }, [open, customer.id]);

  const send = async () => {
    setSending(true);
    try {
      const { data, error } = await supabase.functions.invoke("admin-send-customer-sms", {
        body: { user_id: customer.id, message: text },
      });
      const result = (data ?? {}) as { sent?: boolean; skipped?: string; error?: string };
      if (error || !result.sent) {
        const reason = (result.skipped && SKIP_REASONS[result.skipped]) || result.error || "The text could not be sent.";
        toast({ title: "Text not sent", description: reason, variant: "destructive" });
        return;
      }
      toast({ title: "Text sent", description: `Sent to ${customer.full_name ?? customer.account_number ?? "the customer"}.` });
      setText("");
      setOpen(false);
      onSent?.();
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button size="sm" variant="outline" className="gap-1 border-2 border-foreground">
            <MessageSquare className="h-3.5 w-3.5" /> Send text
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="border-2 border-foreground">
        <DialogHeader>
          <DialogTitle className="font-display uppercase">Send a text</DialogTitle>
          <DialogDescription>
            To {customer.full_name ?? "this customer"}
            {customer.phone ? ` on the mobile number on their account` : " (no mobile number on file)"}. Service messages only, never marketing.
            It starts with "OCCTA:" and is logged.
          </DialogDescription>
        </DialogHeader>
        <label htmlFor="admin-sms-text" className="text-sm font-semibold">Message</label>
        <Textarea
          id="admin-sms-text"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX))}
          rows={4}
          aria-describedby="admin-sms-count"
          placeholder="e.g. Your router was delivered today. Plug it in and your line will be live from 9am tomorrow."
        />
        <p id="admin-sms-count" className="text-xs text-muted-foreground">
          {text.length}/{MAX} characters. Over 153 characters is sent as 2 texts.
        </p>
        {recent.length > 0 && (
          <div className="max-h-48 overflow-y-auto border-t pt-3">
            <p className="mb-2 text-sm font-semibold">Recent texts to this customer</p>
            <ul className="space-y-2 text-xs">
              {recent.map((r) => (
                <li key={r.id}>
                  <span className="font-semibold">{new Date(r.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</span>
                  {" · "}{r.kind.replace(/_/g, " ")}{" · "}{r.status}
                  <div className="text-muted-foreground">{r.body}</div>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={send} disabled={sending || text.trim().length < 2 || !customer.phone}>
            {sending ? "Sending…" : "Send text"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
