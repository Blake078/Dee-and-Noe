import { data, Link } from "react-router";
import type { Route } from "./+types/product";
import { PhotoSlot, WhatsAppButton } from "../components/ui";
import { products } from "../lib/catalogue";

export function loader({ params }: Route.LoaderArgs) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) throw data(null, { status: 404 });
  return { product };
}

export const meta = ({ loaderData }: Route.MetaArgs) => [
  { title: `${loaderData?.product.name ?? "Product"} | Dee & Noe, Bulawayo` },
  { name: "description", content: loaderData?.product.description ?? "" },
];

export default function ProductPage({ loaderData: { product: p } }: Route.ComponentProps) {
  return (
    <div className="wrap py-10">
      <Link className="underline" to="/products">All products</Link>
      <div className="mt-5 grid gap-8 md:grid-cols-2">
        <PhotoSlot label={p.name} className="aspect-[4/3]" />
        <div>
          <h1 className="text-4xl text-brand-blue">{p.name}</h1>
          <p className="mt-1 text-muted">{p.category}, sold {p.unit}</p>
          <p className="mt-4">{p.description}</p>
          <p className="my-5 font-display text-2xl font-bold text-brand-blue">Price on request</p>
          <WhatsAppButton message={`Hello Dee & Noe,\n\nI would like to enquire about: ${p.name}\nQuantity:\nPreferred branch:\n\nPlease confirm the price and availability.`}>Enquire on WhatsApp</WhatsAppButton>
        </div>
      </div>
    </div>
  );
}
