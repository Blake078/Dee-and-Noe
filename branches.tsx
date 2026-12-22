import { PageHeading, WhatsAppButton, pageMeta } from "../components/ui";
import { branches, business } from "../lib/business";

export const meta = pageMeta("Our branches", "Dee & Noe branches in Bulawayo: Town, eMarket and Luveve. Addresses, hours, directions and WhatsApp.");

/* From Google Maps listings, 22 Dec 2026. The client must confirm these before launch. eMarket: no listing found. */
const placeIds: Record<string, string> = { Town: "ChIJd4GenYFVtR4RvvVWBCZ0TKo", Luveve: "ChIJl02rdVdTtR4RHsXTiSNneJY" };

export default function Branches() {
  return (
    <>
      <PageHeading title="Our branches">Three places in Bulawayo to buy, collect or ask about delivery.</PageHeading>
      <div className="wrap space-y-10 py-10">
        {branches.map((b) => (
          <section key={b.name} id={b.name.toLowerCase()} className="grid gap-6 border-t-4 border-brand-blue pt-5 md:grid-cols-2">
            <div>
              <h2 className="text-3xl">{b.name}</h2>
              <p className="mt-2">{b.address}, Bulawayo</p>
              {b.phone && <p><a className="inline-block py-1 underline" href={`tel:${b.phone.replaceAll(" ", "")}`}>{b.phone}</a></p>}
              <p className="mt-3">{business.hours[0]}<br />{business.hours[1]}<br /><span className="text-muted">Hours are provisional.</span></p>
            </div>
            <div>
              <p>Collect from this branch once our staff confirm your order. For delivery, we will confirm the area, fee and arrangements.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <WhatsAppButton message={`Hello Dee & Noe, I have an enquiry for the ${b.name} branch.`}>WhatsApp about {b.name}</WhatsAppButton>
                <WhatsAppButton className="btn-secondary" message={`Hello Dee & Noe, I would like to ask about delivery from the ${b.name} branch.\nMy area:\nWhat I need:`}>Ask about delivery</WhatsAppButton>
                {placeIds[b.name] && (
                  <a className="btn btn-secondary" target="_blank" rel="noopener noreferrer"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Dee & Noe ${b.name}, Bulawayo`)}&destination_place_id=${placeIds[b.name]}`}>Get directions</a>
                )}
              </div>
              {!placeIds[b.name] && <p className="mt-3 text-muted">Map location to be confirmed. Message us for directions.</p>}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
