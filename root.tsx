import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, isRouteErrorResponse, useRouteError } from "react-router";
import { useContext } from "react";
import { NonceContext } from "./lib/nonce";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-sans-3";
import "./app.css";
import { Header, Footer } from "./components/layout";

export const headers = () => ({
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
});

export function Layout({ children }: { children: React.ReactNode }) {
  const nonce = useContext(NonceContext);
  return (
    <html lang="en">
      <head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><link rel="icon" href="/logo.jpg" /><Meta /><Links /></head>
      <body>{children}<ScrollRestoration nonce={nonce} /><Scripts nonce={nonce} /></body>
    </html>
  );
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:block focus:p-3">Skip to content</a>
      <Header key={pathname} />
      <main id="content"><Outlet /></main>
      <Footer />
    </>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className="wrap py-20">
      <h1 className="text-3xl">{notFound ? "We could not find that page" : "This page did not load"}</h1>
      <p className="mt-3">{notFound ? "Check the address, or go to the home page." : "Refresh to try again."}</p>
      <a className="btn btn-primary mt-6" href="/">Go to the home page</a>
    </main>
  );
}
