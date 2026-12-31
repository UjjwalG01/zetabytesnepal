import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import { useEffect } from "react";

import { SiteHeader } from "@/components/zeta/SiteHeader";
import { SiteFooter } from "@/components/zeta/SiteFooter";
import { TrialProvider } from "@/lib/trial-context";
import { ProductTransitionProvider } from "@/lib/product-transition";
import { TrialModal } from "@/components/zeta/TrialModal";
import { Toaster } from "@/components/ui/sonner";
import { isCurrentCmsPath } from "@/lib/cms-path";
import { ThemeProvider, useTheme } from "@/lib/theme";
import { SITE_URL } from "@/lib/site";

function NotFoundComponent() {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const shouldRedirectHome = pathname.startsWith("/admin") || pathname.startsWith("/zb-");

  useEffect(() => {
    if (shouldRedirectHome) {
      void router.navigate({ to: "/", replace: true });
    }
  }, [router, shouldRedirectHome]);

  if (shouldRedirectHome) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      {
        title: "Zetabytes Nepal — Software Engineering & Enterprise SaaS",
      },
      {
        name: "description",
        content:
          "Zetabytes Nepal engineers dependable cloud platforms, SaaS products, and custom digital systems for modern organizations across Nepal.",
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

/**
 * Client-side sync of TanStack Router `head()` output into <head>.
 * Replaces the SSR-only <HeadContent /> shell so per-route titles /
 * meta descriptions still update in this pure SPA build.
 */
function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function DocumentHeadSync() {
  const matches = useRouterState({ select: (s) => s.matches });
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    let title: string | undefined;
    let description: string | undefined;
    let ogTitle: string | undefined;
    let ogDescription: string | undefined;
    let canonical: string | undefined;

    for (const m of matches) {
      const meta = (m as { meta?: Array<Record<string, string | undefined>> }).meta;
      if (Array.isArray(meta)) {
        for (const tag of meta) {
          if (tag.title) title = tag.title;
          if (tag.name === "description" && tag.content) description = tag.content;
          if (tag.property === "og:title" && tag.content) ogTitle = tag.content;
          if (tag.property === "og:description" && tag.content) ogDescription = tag.content;
        }
      }
      const links = (m as { links?: Array<Record<string, string | undefined>> }).links;
      if (Array.isArray(links)) {
        for (const link of links) {
          if (link.rel === "canonical" && link.href) canonical = link.href;
        }
      }
    }

    const isCms = isCurrentCmsPath(pathname);
    const resolvedCanonical = canonical || `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    if (title) document.title = title;
    if (description) upsertMeta("name", "description", description);
    upsertMeta("name", "robots", isCms ? "noindex, nofollow" : "index, follow");

    if (ogTitle || title) upsertMeta("property", "og:title", ogTitle || title || "");
    if (ogDescription || description) {
      upsertMeta("property", "og:description", ogDescription || description || "");
    }
    upsertMeta("property", "og:url", resolvedCanonical);

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", resolvedCanonical);
  }, [matches, pathname]);

  return null;
}

function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster position="top-center" richColors theme={theme} />;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = isCurrentCmsPath(pathname);

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TrialProvider>
          <ProductTransitionProvider>
            <DocumentHeadSync />
            <div className="flex min-h-screen flex-col bg-background text-foreground">
              {!isAdmin && <SiteHeader />}
              <main className="flex-1">
                <Outlet />
              </main>
              {!isAdmin && <SiteFooter />}
            </div>
            <TrialModal />
            <ThemedToaster />
          </ProductTransitionProvider>
        </TrialProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
