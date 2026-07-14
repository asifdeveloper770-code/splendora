import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteLayout } from "../components/site/Layout";

function NotFoundComponent() {
  return (
    <SiteLayout>
      <div className="container-lux min-h-[70vh] grid place-items-center text-center">
        <div>
          <div className="eyebrow">Lost in the cosmos</div>
          <h1 className="mt-4 font-display text-7xl text-gradient-gold">404</h1>
          <p className="mt-4 text-muted-foreground">This constellation does not exist.</p>
          <Link to="/" className="btn-ghost-lux mt-8 inline-flex">Return home</Link>
        </div>
      </div>
    </SiteLayout>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="min-h-screen grid place-items-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-gradient-gold">A cosmic disturbance</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Something went off-orbit. Refresh, or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-cosmos btn-cosmos-hover"
          >
            Try again
          </button>
          <a href="/" className="btn-ghost-lux">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Splendora Fashion — The Cosmos of Style" },
      { name: "description", content: "Splendora Fashion: avant-garde couture and celestial beauty. A digital sanctuary of infinite prestige, dressed in pink and gold." },
      { name: "author", content: "Splendora Fashion" },
      { property: "og:title", content: "Splendora Fashion — The Cosmos of Style" },
      { property: "og:description", content: "Splendora Fashion: avant-garde couture and celestial beauty. A digital sanctuary of infinite prestige, dressed in pink and gold." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Splendora Fashion — The Cosmos of Style" },
      { name: "twitter:description", content: "Splendora Fashion: avant-garde couture and celestial beauty. A digital sanctuary of infinite prestige, dressed in pink and gold." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f06817e1-56bd-42b9-a8fa-0294f897d798/id-preview-0608766b--9d9897fe-f376-42cc-8a26-ddcea1eac362.lovable.app-1784071640959.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f06817e1-56bd-42b9-a8fa-0294f897d798/id-preview-0608766b--9d9897fe-f376-42cc-8a26-ddcea1eac362.lovable.app-1784071640959.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
