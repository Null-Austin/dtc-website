"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/components/ui/link";
import { useEffect, useRef } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface PartnerItem {
  id: string;
  name: string;
  role: string;
  focusArea: string;
  summary: string;
  websiteUrl: string;
  ctaLabel: string;
  featured?: boolean;
}

const PARTNERS: PartnerItem[] = [
  {
    id: "helix-anthropis",
    name: "Helix Anthropis Institute",
    role: "International Institute for Sustainable Human Development",
    focusArea: "Human Development · UN SDGs · Cross-Border Cooperation",
    summary:
      "Works across human development, open knowledge and education, cross-border cooperation, innovation, and sustainable futures aligned with the UN Sustainable Development Goals.",
    websiteUrl: "https://helix-anthropis.eu/",
    ctaLabel: "Visit Helix Anthropis",
    featured: true,
  }
];

function ExternalArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M7 17L17 7M17 7H7M17 7V17"
      />
    </svg>
  );
}

function PartnerLink({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={label} className={className}>
      {children}
    </Link>
  );
}

export function PartnerDtc({
  partners = PARTNERS,
}: {
  partners?: PartnerItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 50%",
            scrub: 1,
          },
        }
      );

      const cards = gridRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
              end: "top 40%",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [leadPartner, ...secondaryPartners] = partners;

  return (
    <section
      ref={sectionRef}
      id="partners"
      className="text-white py-24 lg:py-32 dark bg-background"
    >
      <div className="px-6 sm:px-12 lg:px-24 max-w-360 2xl:max-w-450 3xl:max-w-550 mx-auto">
        <div
          ref={headerRef}
          className="flex items-center justify-between gap-4 mb-12 lg:mb-16"
        >
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Partners
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 mt-2 max-w-2xl">
              Organizations and institutes working alongside young people on
              sustainable development, research, and policy.
            </p>
          </div>
          <Link
            href="/partners"
            className="hidden sm:inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-neutral-950 text-sm font-medium transition-opacity hover:opacity-85 shrink-0"
          >
            Become a partner
          </Link>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {leadPartner && (
            <article className="lg:col-span-7 bg-neutral-900/90 hover:bg-neutral-900 transition-colors rounded-2xl p-8 flex flex-col justify-between border border-white/10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="inline-flex items-center rounded-full bg-[var(--un-blue)]/20 text-[var(--un-blue)] border border-[var(--un-blue)]/30 px-3 py-1 text-xs font-semibold tracking-wide uppercase">
                    Featured Partner
                  </span>
                  <span className="text-xs font-medium text-neutral-400">
                    {leadPartner.focusArea}
                  </span>
                </div>

                <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-white">
                  {leadPartner.name}
                </h3>
                <p className="text-sm font-medium text-neutral-300 mt-1">
                  {leadPartner.role}
                </p>

                <p className="text-base lg:text-lg leading-relaxed text-neutral-300 mt-5 max-w-2xl">
                  {leadPartner.summary}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-white/10">
                <span className="text-xs sm:text-sm font-mono text-neutral-400 truncate">
                  helix-anthropis.eu
                </span>
                <PartnerLink
                  href={leadPartner.websiteUrl}
                  label={`Open ${leadPartner.name} website`}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-neutral-950 px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-85 shrink-0"
                >
                  <span>{leadPartner.ctaLabel}</span>
                  <ExternalArrowIcon className="w-4 h-4" />
                </PartnerLink>
              </div>
            </article>
          )}

          <div className="lg:col-span-5 flex flex-col gap-4">
            {secondaryPartners.map((partner) => (
              <article
                key={partner.id}
                className="flex-1 bg-neutral-900/90 hover:bg-neutral-900 transition-colors rounded-2xl p-6 lg:p-7 flex flex-col justify-between border border-white/10"
              >
                <div>
                  <p className="text-xs font-medium text-neutral-400">
                    {partner.focusArea}
                  </p>
                  <h3 className="text-xl font-bold text-white mt-1.5">
                    {partner.name}
                  </h3>
                  <p className="text-xs font-medium text-neutral-400 mt-0.5">
                    {partner.role}
                  </p>
                  <p className="text-sm leading-relaxed text-neutral-300 mt-3">
                    {partner.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                  <span className="text-sm font-medium text-neutral-200">
                    {partner.ctaLabel}
                  </span>
                  <PartnerLink
                    href={partner.websiteUrl}
                    label={`Learn more about ${partner.name}`}
                    className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white hover:text-neutral-950 transition-colors"
                  >
                    <ExternalArrowIcon className="w-4 h-4" />
                  </PartnerLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}