"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Plus, ShieldCheck } from "lucide-react";

import { AccessLinkStats } from "@/features/access-links/components/access-link-stats";
import { AccessLinksTable } from "@/features/access-links/components/access-links-table";
import {
  ACCESS_LINK_STORAGE_KEY,
  getInitialAccessLinks,
  type AccessLink,
} from "@/features/access-links/data/access-links-mock";
import { VirtualAccessLinkDialog } from "@/features/virtual-office/components/virtual-access-link-dialog";

const STORAGE_EVENT = "cirvo:access-links-change";

const SERVER_LINKS = getInitialAccessLinks();

let cachedRaw: string | null | undefined;
let cachedLinks: AccessLink[] = SERVER_LINKS;
let storageUnavailable = false;

function notifySubscribers() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }
}

function getAccessLinksSnapshot(): AccessLink[] {
  if (typeof window === "undefined" || storageUnavailable) {
    return cachedLinks;
  }

  try {
    const raw = window.localStorage.getItem(ACCESS_LINK_STORAGE_KEY);

    if (raw === cachedRaw) {
      return cachedLinks;
    }

    cachedRaw = raw;

    if (!raw) {
      cachedLinks = SERVER_LINKS;
      return cachedLinks;
    }

    const parsed: unknown = JSON.parse(raw);

    cachedLinks = Array.isArray(parsed)
      ? (parsed as AccessLink[])
      : SERVER_LINKS;

    return cachedLinks;
  } catch {
    storageUnavailable = true;
    return cachedLinks;
  }
}

function getServerAccessLinksSnapshot(): AccessLink[] {
  return SERVER_LINKS;
}

function subscribeToAccessLinks(callback: () => void) {
  window.addEventListener(STORAGE_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(STORAGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function saveAccessLinks(links: AccessLink[]) {
  const serialized = JSON.stringify(links);

  cachedLinks = links;
  cachedRaw = serialized;

  try {
    window.localStorage.setItem(ACCESS_LINK_STORAGE_KEY, serialized);
  } catch {
    storageUnavailable = true;
    notifySubscribers();

    throw new Error("Browser storage is unavailable.");
  }

  notifySubscribers();
}

export function AccessLinksPage() {
  const links = useSyncExternalStore(
    subscribeToAccessLinks,
    getAccessLinksSnapshot,
    getServerAccessLinksSnapshot,
  );

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [revokeTarget, setRevokeTarget] = useState<AccessLink | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const activeTarget = useMemo(
    () => links.find((link) => link.id === revokeTarget?.id),
    [links, revokeTarget],
  );

  async function handleCopy(link: AccessLink) {
    try {
      await navigator.clipboard.writeText(link.url);

      setNotice(`Copied ${link.destination} link to clipboard.`);
    } catch {
      setNotice(
        `Clipboard access was blocked. Copy this link manually: ${link.url}`,
      );
    }
  }

  function handleCreate(link: AccessLink) {
    try {
      saveAccessLinks([link, ...links]);

      setNotice(
        `Demo link created for ${link.destination}. No invitation was sent and no server token was issued.`,
      );
    } catch {
      setNotice(
        `Link created for this session, but browser storage is unavailable.`,
      );
    }

    setIsCreateOpen(false);
  }

  function handleRevoke() {
    if (!activeTarget) return;

    try {
      const updatedLinks = links.map((link) =>
        link.id === activeTarget.id
          ? { ...link, status: "Revoked" as const }
          : link,
      );

      saveAccessLinks(updatedLinks);

      setNotice(
        `The ${activeTarget.destination} link was marked as revoked in this browser demo.`,
      );
    } catch {
      setNotice(
        "The link could not be saved because browser storage is unavailable.",
      );
    }

    setRevokeTarget(null);
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-heading-32 font-bold tracking-tight text-foreground">
            Access links
          </h1>

          <p className="body-sm-regular mt-1.5 text-muted-foreground">
            Every link is scoped, can expire and can be revoked.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setNotice(null);
            setIsCreateOpen(true);
          }}
          className="button-primary body-md-medium inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-5"
        >
          <Plus className="size-4" />
          Create link
        </button>
      </header>

      {notice ? (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm text-muted-foreground"
        >
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss message"
            className="shrink-0 rounded p-1 hover:bg-muted"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
      ) : null}

      <AccessLinkStats links={links} />

      <AccessLinksTable
        links={links}
        onCopy={handleCopy}
        onRevoke={setRevokeTarget}
      />

      <aside className="flex gap-3 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-4 text-sm text-slate-600 sm:px-5">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-sky-700" />

        <p>
          A private link still requires sign-in and membership. A guest link can
          have an expiry, participant cap and host approval. A passwordless link
          should be short-lived and single-use. Frontend demo links do not
          enforce these security rules.
        </p>
      </aside>

      <VirtualAccessLinkDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={handleCreate}
      />

      {revokeTarget ? (
        <div
          role="presentation"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setRevokeTarget(null);
            }
          }}
        >
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="revoke-link-title"
            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
          >
            <h2
              id="revoke-link-title"
              className="text-lg font-semibold text-foreground"
            >
              Revoke access link?
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              The{" "}
              <strong className="font-medium text-foreground">
                {revokeTarget.destination}
              </strong>{" "}
              link will be marked revoked in this browser demo. Production
              revocation must invalidate the token server-side.
            </p>

            <div className="mt-6 flex flex-col-reverse justify-end gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => setRevokeTarget(null)}
                className="h-10 rounded-lg border border-border px-4 text-sm font-medium text-foreground hover:bg-muted"
              >
                Keep link
              </button>

              <button
                type="button"
                onClick={handleRevoke}
                className="h-10 rounded-lg bg-rose-600 px-4 text-sm font-medium text-white hover:bg-rose-700"
              >
                Revoke link
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
