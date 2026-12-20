"use client";

import { useCallback, useEffect, useState } from "react";
import { Command as CommandPrimitive } from "cmdk";
import { useLenis } from "lenis/react";
import { toast } from "sonner";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  Cpu,
  FlaskConical,
  FolderKanban,
  Mail,
  Route,
  Search,
  Send,
  Workflow,
} from "lucide-react";

import { BrandIcon } from "@/components/brand-icon";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { mailtoHref, navItems, profile, socials } from "@/content/profile";
import { copyText } from "@/lib/clipboard";

const NAV_ICONS: Record<string, typeof FlaskConical> = {
  lab: FlaskConical,
  work: FolderKanban,
  capabilities: Cpu,
  method: Workflow,
  ask: Send,
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const isK = key === "k" && (event.metaKey || event.ctrlKey);
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable === true;
      const isSlash = event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey;

      if (isK) {
        event.preventDefault();
        setOpen((value) => !value);
      } else if (isSlash && !open) {
        event.preventDefault();
        setOpen(true);
      }
    };

    const onOpenEvent = () => setOpen(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("vsad:open-command", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("vsad:open-command", onOpenEvent);
    };
  }, [open]);

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  const jumpTo = useCallback(
    (id: string) => {
      setOpen(false);
      window.setTimeout(() => {
        lenis?.start();
        if (id === "top") {
          lenis?.scrollTo(0, { duration: 1.1 });
        } else {
          lenis?.scrollTo(`#${id}`, { duration: 1.1 });
        }
        const target = document.getElementById(id);
        if (target) {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
      }, 140);
    },
    [lenis],
  );

  const handleCopy = useCallback(() => {
    setOpen(false);
    window.setTimeout(async () => {
      const ok = await copyText(profile.email);
      if (ok) toast.success("Email copied", { description: profile.email });
      else toast.error("Clipboard unavailable", { description: `Email: ${profile.email}` });
    }, 140);
  }, []);

  const openLink = useCallback((href: string) => {
    setOpen(false);
    window.setTimeout(() => {
      window.open(href, "_blank", "noopener,noreferrer");
    }, 140);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="top-[10vh] right-0 left-0 mx-auto max-h-[80vh] w-[min(92vw,600px)] gap-0 overflow-hidden rounded-2xl border-[var(--line-strong)] bg-[#070707] p-0"
      >
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription className="sr-only">
          Jump to a section, copy the email address, or open a social profile.
        </DialogDescription>

        <CommandPrimitive
          label="Command palette"
          className="flex w-full flex-col overflow-hidden rounded-2xl bg-[#070707] text-[var(--ink)]"
        >
          <div className="flex items-center gap-3 border-b border-[var(--line)] px-4">
            <Search className="size-4 shrink-0 text-[var(--ember)]" aria-hidden="true" />
            <CommandPrimitive.Input
              autoFocus
              placeholder="Jump to a section or run an action…"
              className="h-14 w-full bg-transparent text-[15px] text-[var(--ink)] outline-none placeholder:text-[#8f8c85]"
            />
            <kbd className="hidden shrink-0 rounded border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-[#8f8c85] sm:block">
              ESC
            </kbd>
          </div>

          <CommandPrimitive.List className="dossier-scroll max-h-[min(58vh,430px)] overflow-y-auto p-2">
            <CommandPrimitive.Empty className="px-3 py-8 text-center text-sm text-[var(--muted-ink)]">
              Nothing matches that query.
            </CommandPrimitive.Empty>

            <CommandPrimitive.Group
              heading="Navigate"
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.16em] [&_[cmdk-group-heading]]:text-[#8f8c85]"
            >
              {navItems.map((item) => {
                const Icon = NAV_ICONS[item.id] ?? Route;
                return (
                  <CommandPrimitive.Item
                    key={item.id}
                    value={`${item.label} ${item.index} ${item.id}`}
                    onSelect={() => jumpTo(item.id)}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-[#c9c6bf] outline-none data-[selected=true]:bg-white/[0.07] data-[selected=true]:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="size-4 text-[var(--ember)]" aria-hidden="true" />
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] text-[#8f8c85]">{item.index}</span>
                  </CommandPrimitive.Item>
                );
              })}
              <CommandPrimitive.Item
                value="Back to top"
                onSelect={() => jumpTo("top")}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-[#c9c6bf] outline-none data-[selected=true]:bg-white/[0.07] data-[selected=true]:text-white"
              >
                <span className="flex items-center gap-3">
                  <ArrowUp className="size-4 text-[var(--ember)]" aria-hidden="true" />
                  Back to top
                </span>
                <span className="font-mono text-[10px] text-[#8f8c85]">TOP</span>
              </CommandPrimitive.Item>
            </CommandPrimitive.Group>

            <CommandPrimitive.Group
              heading="Actions"
              className="mt-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.16em] [&_[cmdk-group-heading]]:text-[#8f8c85]"
            >
              <CommandPrimitive.Item
                value="Copy email address"
                onSelect={handleCopy}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-[#c9c6bf] outline-none data-[selected=true]:bg-white/[0.07] data-[selected=true]:text-white"
              >
                <span className="flex items-center gap-3">
                  <Copy className="size-4 text-[var(--ember)]" aria-hidden="true" />
                  Copy email — {profile.email}
                </span>
                <span className="font-mono text-[10px] text-[#8f8c85]">COPY</span>
              </CommandPrimitive.Item>
              <CommandPrimitive.Item
                value="Email VsadLabs send a brief"
                onSelect={() => {
                  setOpen(false);
                  window.setTimeout(() => {
                    window.location.href = mailtoHref("Hard problem for VsadLabs");
                  }, 140);
                }}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-[#c9c6bf] outline-none data-[selected=true]:bg-white/[0.07] data-[selected=true]:text-white"
              >
                <span className="flex items-center gap-3">
                  <Mail className="size-4 text-[var(--ember)]" aria-hidden="true" />
                  Send a brief by email
                </span>
                <CornerDownLeft className="size-3.5 text-[#8f8c85]" aria-hidden="true" />
              </CommandPrimitive.Item>
            </CommandPrimitive.Group>

            <CommandPrimitive.Group
              heading="Connect"
              className="mt-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.16em] [&_[cmdk-group-heading]]:text-[#8f8c85]"
            >
              {socials.map((social) => {
                const key =
                  social.label === "GitHub" ? "github" : social.label === "X" ? "x" : "youtube";
                return (
                  <CommandPrimitive.Item
                    key={social.label}
                    value={`${social.label} ${social.handle}`}
                    onSelect={() => openLink(social.href)}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm text-[#c9c6bf] outline-none data-[selected=true]:bg-white/[0.07] data-[selected=true]:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <BrandIcon name={key} className="size-4 text-[var(--ember)]" />
                      {social.label}
                      <span className="text-[#8f8c85]">{social.handle}</span>
                    </span>
                    <ArrowUpRight className="size-3.5 text-[#8f8c85]" aria-hidden="true" />
                  </CommandPrimitive.Item>
                );
              })}
            </CommandPrimitive.Group>
          </CommandPrimitive.List>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--line)] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8f8c85]">
            <span className="flex items-center gap-2">
              <span className="rounded border border-white/10 px-1.5 py-0.5">↑↓</span>
              navigate
            </span>
            <span className="flex items-center gap-2">
              <span className="rounded border border-white/10 px-1.5 py-0.5">↵</span>
              select
            </span>
            <span className="hidden items-center gap-2 sm:flex">
              <span className="rounded border border-white/10 px-1.5 py-0.5">esc</span>
              close
            </span>
          </div>
        </CommandPrimitive>
      </DialogContent>
    </Dialog>
  );
}
