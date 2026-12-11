import { HeartHandshake, LayoutGrid, MessageCircle, Tag, Users } from "lucide-react";

const items = [
  { icon: Tag, title: "Affordable pricing", text: "Everyday shoes and clothing at prices that suit family budgets." },
  { icon: LayoutGrid, title: "Wide product variety", text: "Sneakers, joggers, loafers, winter shoes, unstitched suits and ready-to-wear in one place." },
  { icon: Users, title: "Family shopping", text: "Men's, women's and kids' sections, so the whole family can shop together." },
  { icon: HeartHandshake, title: "Helpful customer service", text: "Ask about sizes, colors and availability and get a direct answer from the shop." },
  { icon: MessageCircle, title: "Convenient WhatsApp ordering", text: "Build your cart online and send it to the shop in one tap." },
];

export default function Highlights() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Why shop with us</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-t-full rounded-b-lg bg-marigold text-ink">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
