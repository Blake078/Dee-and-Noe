import { PageHeading, PhotoSlot, WhatsAppButton, pageMeta } from "../components/ui";
import { packs, packTypes } from "../lib/catalogue";

export const meta = pageMeta("Braai packs and specials", "Braai packs, family bundles, weekend specials and event packages from Dee & Noe in Bulawayo.");

export default function Specials() {
  return (
    <>
      <PageHeading title="Braai packs and specials">For the weekend, the family table or a big gathering.</PageHeading>
      <div className="wrap py-10">
        <p className="border-l-4 border-brand-red pl-3 text-muted">Preview: these are sample offers. No current offers or prices have been supplied.</p>
        {packTypes.map((type) => (
          <section key={type} className="mt-10">
            <h2 className="border-b-2 border-brand-blue pb-2 text-2xl text-brand-blue">{type}</h2>
            {packs.filter((p) => p.type === type).map((p) => (
              <article key={p.slug} className="mt-5 grid items-center gap-5 md:grid-cols-[1fr_2fr]">
                <PhotoSlot label={p.name} className="aspect-[4/3]" />
                <div>
                  <h3 className="text-xl">{p.name}</h3>
                  <p className="mt-1">{p.description}</p>
                  <p className="my-3 font-display text-lg font-bold text-brand-blue">Price on request</p>
                  <WhatsAppButton className="btn-secondary" message={`Hello Dee & Noe, I would like to enquire about ${p.name} (${p.type}).`}>Enquire on WhatsApp</WhatsAppButton>
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
