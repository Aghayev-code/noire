import "@fontsource/gloock/latin.css";
import "@fontsource-variable/hanken-grotesk/index.css";
import "./styles.css";
import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, useLocation } from "react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F3EFE7" />
        <link rel="icon" href={`${import.meta.env.BASE_URL}favicon.svg`} type="image/svg+xml" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        {/* Changing menu category keeps the reader where they are. */}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header overPhoto={pathname === "/"} />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  );
}

export function ErrorBoundary({ error }: { error: unknown }) {
  return (
    <main className="wrap not-found">
      <h1>Something spilled.</h1>
      <p>{isRouteErrorResponse(error) ? error.statusText : "The page could not be shown."} <a className="link" href={import.meta.env.BASE_URL}>Go to the homepage</a></p>
    </main>
  );
}
