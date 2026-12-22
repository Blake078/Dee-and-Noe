import { ProductCard } from "../components/ui";
import { categories, branches } from "../lib/business";

export const meta = () => [{ title: "Design system | Dee & Noe" }, { name: "robots", content: "noindex" }];
const colours = [["Blue", "#2e318f"], ["Deep blue", "#1c1e5c"], ["Logo red", "#ee1d23"], ["Text red", "#c4141a"], ["Ink", "#17182b"], ["Counter", "#f3f4f8"]];
const modules = ["Overview", "Products", "Categories", "Pricing", "Braai packs", "Promotions", "Branches", "Enquiries", "Homepage content", "Business settings"];

export default function DesignSystem() {
  return (
    <div className="wrap space-y-14 py-12">
      <h1 className="text-4xl text-brand-blue">Design system</h1>
      <section>
        <h2 className="text-2xl">Colours</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-6">
          {colours.map(([n, v]) => <li key={v}><div className="h-20 border border-line" style={{ background: v }} /><p className="text-sm">{n}<br />{v}</p></li>)}
        </ul>
      </section>
      <section>
        <h2 className="text-2xl">Buttons</h2>
        <div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-primary">Primary</button><button type="button" className="btn btn-secondary">Secondary</button></div>
      </section>
      <section>
        <h2 className="text-2xl">Price states on product cards</h2>
        <p className="text-muted">Dashes stand in for amounts. No prices have been supplied.</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-3">
          <ProductCard name="Price per kilogram" category="Beef" unit="per kg" description="Sample card." price="US$ –.–– per kg" />
          <ProductCard name="Fixed price" category="Processed meat" unit="per pack" description="Sample card." price="US$ –.–– per pack" />
          <ProductCard name="On request or hidden" category="Fish" unit="per kg" description="Sample card." price={null} />
        </div>
      </section>
      <section>
        <h2 className="text-2xl">Form fields</h2>
        <p className="text-muted">Style preview only. Enquiry forms start working in Stage 6.</p>
        <fieldset className="mt-4 grid max-w-xl gap-4 sm:grid-cols-2">
          <label>Your name<input className="field" autoComplete="name" /></label>
          <label>Phone number<input className="field" type="tel" autoComplete="tel" /></label>
          <label>Branch<select className="field">{branches.map((b) => <option key={b.name}>{b.name}</option>)}</select></label>
          <label>Category<select className="field">{categories.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className="sm:col-span-2">Cutting instructions<textarea className="field py-2" rows={3} /></label>
        </fieldset>
      </section>
      <section>
        <h2 className="text-2xl">Dashboard layout</h2>
        <p className="text-muted">A picture of the layout. It holds no data and has no controls yet.</p>
        <div className="mt-4 grid border border-line md:grid-cols-[14rem_1fr]">
          <ul className="bg-brand-blue-deep p-3 text-white">{modules.map((m, i) => <li key={m} className={`px-3 py-1.5 ${i === 1 ? "bg-white font-semibold text-brand-blue" : ""}`}>{m}</li>)}</ul>
          <div className="overflow-x-auto p-4">
            <h3 className="text-xl">Products</h3>
            <table className="mt-3 w-full min-w-[28rem] text-left">
              <thead><tr className="border-b-2 border-brand-blue">{["Name", "Category", "Price shown", "Status"].map((h) => <th key={h} className="py-2">{h}</th>)}</tr></thead>
              <tbody><tr className="border-b border-line">{["Sample product", "Beef", "No", "Draft"].map((c) => <td key={c} className="py-2">{c}</td>)}</tr></tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
