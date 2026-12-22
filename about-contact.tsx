import { PageHeading, WhatsAppButton, pageMeta } from "../components/ui";
import { business } from "../lib/business";

export const meta = pageMeta("About and contact", "Contact Dee & Noe in Bulawayo about general, bulk, restaurant, corporate and event orders.");

const enquiries = [
  ["General enquiry", "Cuts, prices and availability.", "Hello Dee & Noe, I have a question:"],
  ["Bulk order", "Larger quantities for your home or business.", "Hello Dee & Noe, I would like to ask about a bulk order.\nProducts and quantities:\nBranch:\nCollection or delivery:"],
  ["Restaurant and corporate", "Supply for kitchens, companies and institutions.", "Hello Dee & Noe, I would like to ask about supplying our business.\nBusiness name:\nWhat we need:"],
  ["Events", "Meat for weddings, gatherings and braais.", "Hello Dee & Noe, I am planning an event.\nDate:\nNumber of guests:\nWhat we need:"],
] as const;

export default function AboutContact() {
  return (
    <>
      <PageHeading title="About and contact">Who we are and how to reach us.</PageHeading>
      <div className="wrap grid gap-12 py-10 md:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="text-3xl text-brand-blue">About Dee &amp; Noe</h2>
          <p className="mt-3 max-w-prose">Dee &amp; Noe is a butchery, deli and grill in Bulawayo with branches in Town, at eMarket and in Luveve. Our promise is nothing but the best farm meat.</p>
          <h2 className="mt-10 text-3xl text-brand-blue">What do you need?</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {enquiries.map(([title, text, message]) => (
              <li key={title} className="flex flex-col items-start gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div><h3 className="text-xl">{title}</h3><p>{text}</p></div>
                <WhatsAppButton className="btn-secondary shrink-0" message={message}>Ask on WhatsApp</WhatsAppButton>
              </li>
            ))}
          </ul>
        </div>
        <aside>
          <h2 className="text-3xl text-brand-blue">Contact</h2>
          <dl className="mt-4 space-y-3">
            <div><dt className="font-semibold">WhatsApp</dt><dd>{business.whatsappDisplay}</dd></div>
            <div><dt className="font-semibold">Alternative WhatsApp</dt><dd>{business.whatsappAlt}</dd></div>
            <div><dt className="font-semibold">Email</dt><dd><a className="break-all underline" href={`mailto:${business.email}`}>{business.email}</a></dd></div>
            <div><dt className="font-semibold">Instagram</dt><dd><a className="underline" href={business.instagram} target="_blank" rel="noopener noreferrer">@deeandnoe_butchery</a></dd></div>
          </dl>
          <WhatsAppButton className="btn-primary mt-6" message="Hello Dee & Noe, I have an enquiry.">Message us on WhatsApp</WhatsAppButton>
        </aside>
      </div>
    </>
  );
}
