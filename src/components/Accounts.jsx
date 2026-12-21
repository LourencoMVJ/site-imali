import { ArrowRight, Building2, Check, UserRound } from "lucide-react";
import { Link } from "react-router";
import { accounts } from "../data/content";
import { accountsDesign, accountsSection as section, STROKE_PATHS } from "../data/accountsDesign";
import { scrollToHash } from "../lib/lenis";
import "./accounts.css";

const ICONS = { UserRound, Building2 };

function cardVars(design) {
  const { stroke } = design;
  return {
    "--acc-top": design.top,
    "--acc-bottom": design.bottom,
    "--acc-border": design.border,
    "--acc-overlay": design.overlay,
    "--acc-card-blur": `${design.blur}px`,
    "--acc-shine": design.shine,
    "--acc-px": `${design.photoX}px`,
    "--acc-py": `${design.photoY}px`,
    "--acc-ps": design.photoScale,
    "--acc-pw": `${design.photoWidth}%`,
    "--acc-content": `${design.contentWidth}%`,
    "--acc-accent": section.accent,
    "--acc-stroke": stroke.color,
    "--acc-sw": stroke.width,
    "--acc-so": stroke.opacity,
    "--acc-sx": `${stroke.x}px`,
    "--acc-sy": `${stroke.y}px`,
    "--acc-ss": stroke.scale,
  };
}

function CardLink({ href, children }) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className="acc-cta">
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault();
        scrollToHash(href);
      }}
      className="acc-cta"
    >
      {children}
    </a>
  );
}

function AccountCard({ account }) {
  const design = accountsDesign[account.id];
  const Icon = ICONS[account.icon];

  return (
    <article data-reveal data-account={account.id} className="acc-card" style={cardVars(design)}>
      <svg aria-hidden="true" className="acc-stroke" viewBox="0 0 800 500" preserveAspectRatio="none">
        <path d={STROKE_PATHS[design.stroke.path]} />
      </svg>
      <img className="acc-photo" src={design.photo} alt="" loading="lazy" draggable="false" />

      <div className="acc-content">
        <span className="acc-symbol">
          <Icon size={27} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <h3 className="acc-card-title">{account.name}</h3>
        <p className="acc-desc">{account.text}</p>
        <ul className="acc-benefits">
          {account.points.map((point) => (
            <li key={point}>
              <span className="acc-check">
                <Check size={10} strokeWidth={3.5} aria-hidden="true" />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <CardLink href={account.href}>
          Saber mais <ArrowRight size={17} aria-hidden="true" />
        </CardLink>
      </div>
    </article>
  );
}

// "Escolhe a conta que" + "te serve": no mobile o fim do título passa para outra linha.
const TITLE_TAIL = "te serve";
const titleParts = section.title.endsWith(TITLE_TAIL)
  ? [section.title.slice(0, -TITLE_TAIL.length).trimEnd(), TITLE_TAIL]
  : [section.title, ""];

export default function Accounts() {
  const sectionVars = {
    "--acc-bg": section.bg,
    "--acc-heading": section.heading,
    "--acc-muted": section.muted,
    "--acc-bloom1": section.bloom1,
    "--acc-bloom2": section.bloom2,
    "--acc-bloom3": section.bloom3,
    "--acc-bloom-opacity": section.bloomOpacity,
    "--acc-blur": `${section.blur}px`,
    "--acc-grain": section.grain,
  };

  return (
    <section id="contas" className="acc-section" style={sectionVars}>
      <div aria-hidden="true" className="acc-bloom" />
      <div aria-hidden="true" className="acc-grain" />
      <div className="acc-inner">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-[color:var(--acc-heading)] md:text-5xl">
            {titleParts[0]}
            {titleParts[1] && (
              <>
                {" "}
                <br className="md:hidden" />
                {titleParts[1]}
              </>
            )}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[color:var(--acc-muted)] md:text-lg">{section.subtitle}</p>
        </div>
        <div className="acc-grid">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      </div>
    </section>
  );
}
