
import type { Metadata } from "next";
import Navigation9 from "@/components/blocks/navigation-9";
import { FooterDtc } from "@/components/blocks/footer-dtc";
import { PartnersPage } from "@/components/blocks/partners-page";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import CTA1 from "@/components/blocks/cta-1";

export const metadata: Metadata = {
  title: "Partners · DTC Youth Policy Lab",
  description:
    "Organizations DTC Youth Policy Lab collaborates with on research, outreach, and policy work.",
};

export default function Partners() {
  return (
    <>
      <Navigation9 />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Partners" }]} />

      <main className="lg:relative lg:z-10 flex-1 bg-background">
        <PartnersPage />

        {/* Additional Partner */}
        <section className="container mx-auto px-6 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-semibold mb-6">
              Additional Partners
            </h2>

            <a
              href="https://helix-anthropis.eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-border p-6 transition-colors hover:bg-muted/50"
            >
              <h3 className="text-xl font-semibold mb-2">
                Helix Anthropis Institute
              </h3>
              <p className="text-muted-foreground">
                International institute focused on sustainable human
                development, knowledge sharing, cooperation, innovation,
                and sustainable futures.
              </p>
              <span className="inline-block mt-4 text-sm font-medium">
                Visit Website →
              </span>
            </a>
          </div>
        </section>

        <CTA1
          headingLine1="Got a project"
          headingLine2="we should discuss?"
          description="We work with organizations that want young people involved in policy decisions. Get in touch and we'll see whether there's a useful project to build."
          primaryLabel="Get in Touch"
          primaryHref="/contact"
          secondaryLabel="See Our Research"
          secondaryHref="/work"
        />
      </main>

      <FooterDtc />
    </>
  );
}
