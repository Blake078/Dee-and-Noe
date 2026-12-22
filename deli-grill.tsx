import { Link } from "react-router";
import { PageHeading, PhotoSlot, WhatsAppButton, pageMeta } from "../components/ui";
import { branches } from "../lib/business";

export const meta = pageMeta("Deli and grill", "The deli and grill side of Dee & Noe in Bulawayo. Ask what is on today.");

export default function DeliGrill() {
  return (
    <>
      <PageHeading title="Deli and grill">Food from the grill, from the same people who cut your meat.</PageHeading>
      <div className="wrap py-10">
        <PhotoSlot label="the deli and grill" className="aspect-[16/7]" />
        <section className="mt-10">
          <h2 className="text-3xl text-brand-blue">Meal highlights</h2>
          <p className="mt-2 text-muted">Selected meals will appear here once the business confirms them.</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {[1, 2, 3].map((n) => <PhotoSlot key={n} label={`meal highlight ${n}`} className="aspect-square" />)}
          </div>
          <WhatsAppButton className="btn-primary mt-6" message="Hello Dee & Noe, what is on at the deli and grill today?">Ask what is on today</WhatsAppButton>
        </section>
        <section className="mt-12">
          <h2 className="text-3xl text-brand-blue">Where to find us</h2>
          <p className="mt-2">Ask which branches are serving food before you travel.</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {branches.map((b) => <li key={b.name} className="py-3"><strong>{b.name}:</strong> {b.address}</li>)}
          </ul>
          <Link className="btn btn-secondary mt-5" to="/branches">Branch details</Link>
        </section>
      </div>
    </>
  );
}
