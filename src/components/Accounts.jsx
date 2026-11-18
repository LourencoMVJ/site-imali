import { BadgeCheck, Building2, Code2, UserRound } from "lucide-react";
import { Link } from "react-router";
import { accounts } from "../data/content";
import { scrollToHash } from "../lib/lenis";

const ICONS = { UserRound, Building2, Code2 };

function AccountCard({ account }) {
  const Icon = ICONS[account.icon];
  const Highlight = account.highlight && ICONS[account.highlight.icon];
  const featured = Boolean(account.highlight);

  return (
    <article
      data-reveal
      className={`group relative flex flex-col overflow-hidden rounded-[28px] p-6 text-left xl:p-8 ${
        featured
          ? "bg-gradient-to-b from-brand-600/25 to-white/[0.04] ring-1 ring-brand-400/40"
          : "bg-white/[0.05] ring-1 ring-white/10"
      }`}
    >
      <h3 className="font-display text-2xl font-medium tracking-tight text-white">{account.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-white/70">{account.text}</p>

      <ul className="mt-5 grid gap-2.5 xl:mt-6 xl:gap-3">
        {account.points.map((point) => (
          <li key={point} className="flex gap-3 text-[15px] leading-snug text-white/90">
            <BadgeCheck size={20} strokeWidth={2} className="mt-px shrink-0 fill-white/10 text-white/60" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      {account.highlight && (
        <div className="mt-4 flex gap-3 rounded-2xl bg-brand-500/5 px-4 py-3 ring-1 ring-brand-400/20">
          <span className="grid size-8 shrink-0 place-items-center text-brand-400/50">
            <Highlight size={25}aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-lg font-semibold text-white">{account.highlight.title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-white/75">{account.highlight.text}</p>
          </div>
        </div>
      )}

      {account.href.startsWith("/") ? (
        <Link
          to={account.href}
          className="mt-auto inline-block self-start pt-5 text-sm font-semibold xl:pt-7 text-white underline decoration-white/40 underline-offset-[6px] transition-colors hover:text-brand-400 hover:decoration-brand-400"
        >
          Saber mais
        </Link>
      ) : (
        <a
          href={account.href}
          onClick={(event) => {
            event.preventDefault();
            scrollToHash(account.href);
          }}
          className="mt-auto inline-block self-start pt-5 text-sm font-semibold xl:pt-7 text-white underline decoration-white/40 underline-offset-[6px] transition-colors hover:text-brand-400 hover:decoration-brand-400"
        >
          Saber mais
        </a>
      )}

      <Icon
        aria-hidden="true"
        strokeWidth={1.25}
        className="pointer-events-none absolute -bottom-4 -right-4 size-32 text-brand-500 opacity-[0.18] transition-transform duration-500 group-hover:scale-110"
      />
    </article>
  );
}

export default function Accounts() {
  return (
    <section id="contas" className="relative overflow-hidden bg-ink px-4 py-16 text-white md:px-8 md:py-16 xl:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="relative mx-auto max-w-[1000px]">
        <h2 data-reveal className="text-center font-display text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-4xl xl:text-5xl">
          Escolhe a conta <span className="text-gradient-brand">que te serve</span>
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:mt-12">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      </div>
    </section>
  );
}
