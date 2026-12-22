import { Link } from "react-router";
import { PhotoSlot, ProductCard, WhatsAppButton } from "../components/ui";
import { products } from "../lib/catalogue";
import { business, branches, categories, heroImage } from "../lib/business";

export const meta = () => [
  { title: "Dee & Noe Butchery Deli & Grill | Farm meat in Bulawayo" },
  { name: "description", content: "Farm meat, braai packs, deli and grill at three Bulawayo branches: Town, eMarket and Luveve. Enquire on WhatsApp." },
];

export default function Home() {
  return (
    <>
      <section className="on-dark relative isolate flex min-h-[32rem] items-center overflow-hidden bg-brand-blue-deep text-white lg:min-h-[40rem]">
        {heroImage && <img src={heroImage} alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" />}
        {/* Overlay: darkest behind the text so it stays readable over any photo */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-blue-deep/75 lg:bg-transparent lg:bg-linear-to-r lg:from-brand-blue-deep/95 lg:via-brand-blue-deep/75 lg:to-brand-blue-deep/35" />
        <div className="wrap py-16">
          <h1 className="max-w-2xl text-4xl sm:text-5xl lg:text-7xl">{business.slogan}</h1>
          <p className="mt-5 max-w-md text-lg">A butchery, deli and grill with three branches in Bulawayo. Tell us the cut you want and ask us on WhatsApp.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className="btn btn-primary" to="/products">Explore our products</Link>
            <Link className="btn btn-on-dark" to="/about-contact">Contact us</Link>
          </div>
          {!heroImage && <p className="mt-10 w-fit border border-dashed border-white/60 px-3 py-2 text-sm">Photo needed: meat on a table (background)</p>}
        </div>
      </section>
      <p className="ribbon relative z-10 mx-auto -mt-5 w-fit bg-brand-red-strong px-9 py-2 text-center font-display text-lg font-bold text-white">Finest farm meat</p>

      <section className="wrap py-16 md:grid md:grid-cols-[1fr_2fr] md:gap-12">
        <div>
          <h2 className="text-3xl text-brand-blue">From our counter</h2>
          <p className="mt-2 text-muted">Choose a section to see what we sell.</p>
        </div>
        <ul className="mt-6 grid border-t-2 border-brand-blue sm:grid-cols-2 sm:gap-x-8 md:mt-0">
          {categories.map((c) => (
            <li key={c} className="border-b border-line">
              <Link to={`/products?category=${encodeURIComponent(c)}`} className="block py-4 font-display text-2xl font-bold hover:text-brand-red-strong">{c}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-counter py-16">
        <div className="wrap">
          <h2 className="text-3xl text-brand-blue">Featured products</h2>
          <p className="mt-2 text-muted">Layout preview. Real products and prices will come from your catalogue.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p) => (
              <div key={p.slug} className="bg-white"><ProductCard {...p} price={null} /></div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-8 py-16 md:grid-cols-2">
        <PhotoSlot label="a braai pack laid out" className="aspect-[4/3]" />
        <div>
          <h2 className="text-3xl text-brand-blue">Braai packs and specials</h2>
          <p className="mt-3 max-w-prose">Packs for families, weekends and events. Ask what is on offer this week.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link className="btn btn-secondary" to="/specials">See packs and specials</Link>
            <WhatsAppButton message="Hello Dee & Noe, what braai packs and specials do you have?">Ask on WhatsApp</WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="border-y border-line py-16">
        <div className="wrap grid gap-8 md:grid-cols-3">
          <h2 className="text-3xl text-brand-blue md:col-span-3">Why choose Dee &amp; Noe</h2>
          {[["Farm meat", "Our promise is simple: nothing but the best farm meat."],
            ["Cut your way", "Tell us how you want it: steaks, cubes, mince or stew portions, where the product allows."],
            ["Three branches", "Collect in Town, at eMarket or in Luveve, or ask us about delivery."]].map(([t, d]) => (
            <div key={t} className="border-l-4 border-brand-red pl-4"><h3 className="text-xl">{t}</h3><p className="mt-1">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap grid items-center gap-8 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl text-brand-blue">Deli and grill</h2>
          <p className="mt-3">Buy your meat and enjoy food from the grill with us.</p>
          <Link className="btn btn-secondary mt-6" to="/deli-grill">Visit the deli and grill</Link>
        </div>
        <PhotoSlot label="food from the grill" className="aspect-[4/3]" />
      </section>

      <section className="bg-counter py-16">
        <div className="wrap">
          <h2 className="text-3xl text-brand-blue">Our branches</h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {branches.map((b) => (
              <li key={b.name} className="border-t-4 border-brand-blue bg-white p-5">
                <h3 className="text-2xl">{b.name}</h3><p className="mt-1">{b.address}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5">{business.hours.join(". ")}. <span className="text-muted">Hours are provisional, so please check before you travel.</span></p>
          <Link className="btn btn-secondary mt-5" to="/branches">Find a branch</Link>
        </div>
      </section>

      <section className="on-dark bg-brand-blue py-14 text-white">
        <div className="wrap flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <h2 className="text-3xl">Ask about a cut, a pack or a bulk order</h2>
          <WhatsAppButton message="Hello Dee & Noe, I have an enquiry.">Message us on WhatsApp</WhatsAppButton>
        </div>
      </section>
    </>
  );
}
