"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

export interface ShowcaseSection {
  id: string;
  labelTop: string;
  labelBottom: string;
  description: string;
  backgroundImage: string;
  thumbnailImage: string;
  objectPosition?: string;
}

export interface EditorialColumnShowcaseProps extends React.HTMLAttributes<HTMLElement> {
  brandName?: string;
  taglineTop?: string;
  taglineBottom?: string;
  locationLabel?: string;
  headlineTop?: string;
  headlineBottom?: string;
  ctaLabel?: string;
  scrollHintLabel?: string;
  sections?: ShowcaseSection[];
  activeId?: string | null;
  defaultActiveId?: string | null;
  onActiveChange?: (id: string | null) => void;
  showCustomCursor?: boolean;
  theme?: "auto" | "light" | "dark";
}

export const DEFAULT_SHOWCASE_SECTIONS: ShowcaseSection[] = [
  {
    id: "homes", labelTop: "FIND", labelBottom: "YOUR HOME",
    description: "Explore thoughtfully selected rental homes, from compact city apartments to spacious family houses.",
    backgroundImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    thumbnailImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "neighborhood", labelTop: "LIVE", labelBottom: "LOCAL",
    description: "Discover the neighborhood around your next address and make everyday travel simpler.",
    backgroundImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85",
    thumbnailImage: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "comfort", labelTop: "ROOM", labelBottom: "TO GROW",
    description: "Compare bedrooms, balconies, parking, furnishing and the details that make a house feel right.",
    backgroundImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85",
    thumbnailImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "simple", labelTop: "RENT", labelBottom: "WITH EASE",
    description: "Shortlist a home, review the details and contact the owner directly to arrange a visit.",
    backgroundImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85",
    thumbnailImage: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=700&q=85"
  }
];

export const EditorialColumnShowcase = React.forwardRef<HTMLElement, EditorialColumnShowcaseProps>(
  function EditorialColumnShowcase({
    brandName = "RentNest",
    taglineTop = "A better way",
    taglineBottom = "to find your place",
    locationLabel = "Homes • India",
    headlineTop = "FIND A PLACE",
    headlineBottom = "TO CALL HOME",
    ctaLabel = "EXPLORE HOMES",
    scrollHintLabel = "Discover rental homes",
    sections = DEFAULT_SHOWCASE_SECTIONS,
    activeId: controlledId,
    defaultActiveId = null,
    onActiveChange,
    showCustomCursor = false,
    theme = "light",
    className,
    ...props
  }, ref) {
    const reduced = useReducedMotion();
    const [internalId, setInternalId] = React.useState<string | null>(defaultActiveId);
    const [hoverId, setHoverId] = React.useState<string | null>(null);
    const activeId = controlledId !== undefined ? controlledId : internalId;
    const active = sections.find(s => s.id === activeId) ?? null;
    const choose = (id: string | null) => {
      if (controlledId === undefined) setInternalId(id);
      onActiveChange?.(id);
    };
    const current = active ? sections.findIndex(s => s.id === active.id) : -1;
    const next = () => choose(sections[(Math.max(current, -1) + 1) % sections.length].id);
    const dark = theme === "dark";
    return (
      <section ref={ref} className={cn("relative isolate aspect-[1.45] min-h-[430px] w-full overflow-hidden rounded-[1.8rem] bg-stone-900 text-white", className)} {...props}>
        {sections.map((s, i) => {
          const selected = activeId === s.id;
          const hovered = !active && hoverId === s.id;
          return <motion.div key={s.id} className="absolute inset-0" animate={{ opacity: selected ? 1 : activeId ? 0 : hovered ? 1 : i === 0 ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.65 }}>
            <img src={s.backgroundImage} alt="" className="h-full w-full object-cover" style={{ objectPosition: s.objectPosition ?? "center" }} />
          </motion.div>;
        })}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/5 to-black/65" />
        <div className="absolute inset-0 z-10 grid grid-cols-2 md:grid-cols-4">
          {sections.map(s => <button key={s.id} aria-label={`${s.labelTop} ${s.labelBottom}`} onMouseEnter={() => setHoverId(s.id)} onMouseLeave={() => setHoverId(null)} onFocus={() => setHoverId(s.id)} onClick={() => choose(activeId === s.id ? null : s.id)} className="border-r border-white/35 bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white" />)}
        </div>
        <div className="pointer-events-none absolute inset-0 z-20 p-6 md:p-9">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2 text-lg font-semibold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-full border border-white/70 text-sm">R</span>{brandName}</div>
            <p className="hidden text-sm leading-5 text-white/90 sm:block">{taglineTop}<br />{taglineBottom}</p>
            <span className="text-xs uppercase tracking-[.2em] text-white/80">{locationLabel}</span>
          </div>
          <div className="absolute left-6 right-6 top-[29%] md:left-9">
            <motion.p key={active?.id ?? "intro"} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl text-4xl font-medium leading-[.98] tracking-[-.05em] sm:text-5xl md:text-7xl">
              {active ? <>{active.labelTop}<br />{active.labelBottom}</> : <>{headlineTop}<br />{headlineBottom}</>}
            </motion.p>
            <p className="mt-4 max-w-md text-sm text-white/85 md:text-base">{active?.description ?? "Thoughtful homes, clear details and a simpler way to find your next address."}</p>
            <button onClick={active ? next : () => choose(sections[0].id)} className="pointer-events-auto mt-6 inline-flex items-center gap-3 rounded-full border border-white/80 px-5 py-3 text-[11px] font-semibold tracking-[.18em] transition hover:bg-white hover:text-stone-900">
              {active ? "NEXT STORY" : ctaLabel}<ArrowUpRight size={15} />
            </button>
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between md:bottom-9 md:left-9 md:right-9">
            <div className="flex gap-3 md:gap-7">
              {sections.map(s => <div key={s.id} className="text-[10px] font-medium uppercase tracking-[.12em] text-white/90 md:text-sm"><span className="block opacity-70">{s.labelTop}</span>{s.labelBottom}</div>)}
            </div>
            <span className="hidden text-xs text-white/80 sm:block">{scrollHintLabel} ↗</span>
          </div>
        </div>
        {active && <button onClick={() => choose(null)} className="absolute right-5 top-20 z-30 rounded-full border border-white/70 bg-black/20 px-4 py-2 text-xs text-white backdrop-blur">Back to overview ×</button>}
      </section>
    );
  }
);

export const component = EditorialColumnShowcase;
export const Component = EditorialColumnShowcase;
export default EditorialColumnShowcase;
