import { Link, NavLink } from "react-router";
import { business, branches } from "../lib/business";

const links = [["/", "Home"], ["/products", "Products"], ["/specials", "Braai packs and specials"],
  ["/deli-grill", "Deli and grill"], ["/branches", "Branches"], ["/about-contact", "About and contact"]] as const;

function NavItems() {
  return links.map(([to, label]) => (
    <li key={to}><NavLink to={to} className={({ isActive }) =>
      `block py-3 font-semibold lg:border-b-2 ${isActive ? "text-brand-red-strong lg:border-brand-red-strong" : "text-brand-blue lg:border-transparent"}`}>{label}</NavLink></li>
  ));
}

export function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-2">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.jpg" alt="Dee & Noe Butchery" width={76} height={76} className="size-[76px]" />
          <span className="font-display text-lg font-bold leading-tight text-brand-blue">Dee &amp; Noe<br /><span className="font-sans text-sm font-semibold">Butchery Deli &amp; Grill</span></span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block"><ul className="flex gap-5 text-base"><NavItems /></ul></nav>
        {/* Works without JavaScript; closes on navigation through the key in root.tsx */}
        <details className="group lg:hidden [&[open]]:w-full">
          <summary className="btn btn-secondary ml-auto w-fit cursor-pointer list-none"><span className="group-open:hidden">Menu</span><span className="hidden group-open:inline">Close</span></summary>
          <nav aria-label="Main"><ul className="mt-2 divide-y divide-line"><NavItems /></ul></nav>
        </details>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-brand-blue-deep text-white">
      <div className="wrap grid gap-8 py-12 md:grid-cols-4">
        {branches.map((b) => (
          <div key={b.name}>
            <h2 className="text-lg">{b.name}</h2>
            <p className="mt-1">{b.address}</p>
            {b.phone && <a className="mt-1 inline-block py-1 underline" href={`tel:${b.phone.replaceAll(" ", "")}`}>{b.phone}</a>}
          </div>
        ))}
        <div>
          <h2 className="text-lg">Contact us</h2>
          <ul className="mt-1">
            <li><a className="inline-block py-1 underline" href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp {business.whatsappDisplay}</a></li>
            <li><a className="inline-block py-1 underline break-all" href={`mailto:${business.email}`}>{business.email}</a></li>
            <li><a className="inline-block py-1 underline" href={business.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </div>
      </div>
      <p className="wrap border-t border-white/20 py-4 text-sm">{business.name}, Bulawayo</p>
    </footer>
  );
}
