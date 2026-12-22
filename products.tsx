import { Form, Link, useSearchParams } from "react-router";
import { PageHeading, ProductCard, WhatsAppButton, pageMeta } from "../components/ui";
import { categories } from "../lib/business";
import { filterProducts, products } from "../lib/catalogue";

export const meta = pageMeta("Our products", "Beef, goat and mutton, chicken, fish, processed meat and offals. Ask about cuts and prices on WhatsApp.");

export default function Products() {
  const [params] = useSearchParams();
  const category = params.get("category") ?? "";
  const q = (params.get("q") ?? "").slice(0, 60);
  const found = filterProducts(products, category, q);
  const href = (c: string) => `/products?${new URLSearchParams({ ...(c && { category: c }), ...(q && { q }) })}`;

  return (
    <>
      <PageHeading title="Our products">Search or choose a section, then ask us about price and availability.</PageHeading>
      <div className="wrap py-10">
        <p className="mb-6 border-l-4 border-brand-red pl-3 text-muted">Preview: these are sample products until the catalogue is supplied.</p>
        <Form role="search" className="flex max-w-xl items-end gap-3" key={q}>
          {category && <input type="hidden" name="category" value={category} />}
          <label className="flex-1">Search products<input className="field" type="search" name="q" defaultValue={q} maxLength={60} /></label>
          <button type="submit" className="btn btn-primary">Search</button>
        </Form>
        <nav aria-label="Product categories" className="mt-5">
          <ul className="flex flex-wrap gap-2">
            {["", ...categories].map((c) => (
              <li key={c}><Link to={href(c)} preventScrollReset aria-current={c === category ? "true" : undefined}
                className={`btn ${c === category ? "border-brand-blue bg-brand-blue text-white" : "btn-secondary"}`}>{c || "All"}</Link></li>
            ))}
          </ul>
        </nav>
        <p role="status" className="mt-6">{found.length} {found.length === 1 ? "product" : "products"}</p>
        {found.length ? (
          <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {found.map((p) => <ProductCard key={p.slug} {...p} price={null} />)}
          </div>
        ) : (
          <div className="mt-3">
            <p>Nothing matches that search. Clear it, or ask us for what you need.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link className="btn btn-secondary" to="/products">Clear search</Link>
              <WhatsAppButton message={`Hello Dee & Noe, do you have ${q || category}?`}>Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
