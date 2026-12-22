import { Link } from "react-router";
import { whatsappLink } from "../lib/business";

export function WhatsAppButton({ message, children, className = "btn-primary" }:
  { message: string; children: React.ReactNode; className?: string }) {
  return <a className={`btn ${className}`} href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function PhotoSlot({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div role="img" aria-label={`Photo to come: ${label}`}
      className={`flex items-center justify-center border-2 border-dashed border-[#9a9db8] bg-counter p-4 text-center text-sm text-muted ${className}`}>
      Photo needed: {label}
    </div>
  );
}

export function ProductCard({ name, category, description, unit, price, slug }:
  { slug?: string; name: string; category: string; description: string; unit: string; price: string | null }) {
  return (
    <article className="flex flex-col border border-line">
      <PhotoSlot label={name} className="aspect-[4/3] border-0" />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-xl">{slug ? <Link className="underline-offset-4 hover:underline" to={`/products/${slug}`}>{name}</Link> : name}</h3>
        <p className="text-sm text-muted">{category}, sold {unit}</p>
        <p className="mt-2">{description}</p>
        <p className="mt-3 mb-4 font-display text-lg font-bold text-brand-blue">{price ?? "Price on request"}</p>
        <WhatsAppButton className="btn-secondary mt-auto" message={`Hello Dee & Noe, I would like to enquire about ${name}.`}>Enquire on WhatsApp</WhatsAppButton>
      </div>
    </article>
  );
}

export function PageHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="on-dark bg-brand-blue text-white">
      <div className="wrap py-12"><h1 className="text-4xl sm:text-5xl">{title}</h1><p className="mt-3 max-w-xl text-lg">{children}</p></div>
    </div>
  );
}

export const pageMeta = (title: string, description: string) => () => [
  { title: `${title} | Dee & Noe, Bulawayo` }, { name: "description", content: description },
];
