import { PlusIcon } from "./icons";

const faqs = [
  {
    q: "How much does a house removal cost?",
    a: "It depends on the size of your move, the distance, the number of items, the access and any extra services. Ask us for a free quote with no obligation.",
  },
  {
    q: "Do you cover the whole UK?",
    a: "We do local and long-distance moves. Send us your collection and delivery locations and we'll confirm availability for your route.",
  },
  {
    q: "Can you move a single item?",
    a: "Yes. We move single sofas, beds, wardrobes, appliances and other large or bulky items.",
  },
  {
    q: "Do you offer packing?",
    a: "Yes. We can help pack and protect your furniture and belongings before they travel. Tell us what needs packing when you ask for your quote.",
  },
  {
    q: "How far ahead should I book?",
    a: "Booking early gives you the best choice of dates, especially at weekends and in busy periods. We may still be able to help at short notice.",
  },
  {
    q: "How are my belongings looked after?",
    a: "Our movers handle your furniture and belongings carefully during loading, transport and unloading.",
  },
  {
    q: "Do you move offices and businesses?",
    a: "Yes. We move furniture, equipment, boxes and other workplace items, with a plan that suits your business.",
  },
  {
    q: "What do you need for a quote?",
    a: "Your collection address, destination, moving date, property size and a list of the items being moved.",
  },
];

export function Faqs() {
  return (
    <div className="border-t border-[#2a3f64]">
      {faqs.map(({ q, a }) => (
        <details key={q} name="faq" className="faq group border-b border-[#2a3f64]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold text-white transition-colors hover:text-gold sm:text-xl [&::-webkit-details-marker]:hidden">
            {q}
            <PlusIcon className="size-6 text-gold transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" />
          </summary>
          <p className="max-w-xl pb-6 text-lg leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}
