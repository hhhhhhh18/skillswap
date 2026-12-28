import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that apply when you use the SkillSwap demonstration website, including the limits of the demo submission mode.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Use"
      summary="These terms explain what SkillSwap is, what the demonstration does and does not do, and how we ask visitors to use the site."
      lastUpdated="27 December 2026"
    >
      <LegalSection id="terms-acceptance" title="1. Acceptance of these terms">
        <p>
          By accessing or using the SkillSwap website, you agree to these Terms of Use.
          If you do not agree, please do not use the site. If you are a minor, use the
          site only with the involvement of a parent or guardian.
        </p>
      </LegalSection>

      <LegalSection id="terms-service" title="2. What SkillSwap is">
        <p>
          SkillSwap is a peer-to-peer student skill exchange concept. The site explains
          the idea and provides an interactive demonstration of skill discovery and
          exchange preferences. It is not a paid course marketplace, a tutoring agency,
          an accredited educational institution, or a background-check service.
        </p>
        <p>
          SkillSwap does not verify skills, qualifications, identity, or safety of any
          person shown in an illustrative sample, and it does not guarantee that a
          match, lesson, or learning outcome will be available. Nothing on the site is
          professional, legal, financial, or academic advice.
        </p>
      </LegalSection>

      <LegalSection id="terms-demo" title="3. Demonstration submissions">
        <p>
          The submission form currently runs in demonstration mode. Your entries are
          validated in your browser and used to show a confirmation screen. They are not
          transmitted to a server, are not stored in a database, and do not create an
          account, profile, listing, or match. A confirmation message is therefore not a
          promise that another student will contact you.
        </p>
        <p>
          Do not submit passwords, sensitive personal records, another person&apos;s
          private information, or content that is unlawful or harmful. Use sample
          information when trying the form.
        </p>
      </LegalSection>

      <LegalSection id="terms-use" title="4. Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc space-y-1.5 pl-5 marker:text-brand/50">
          <li>use the site for unlawful, deceptive, harassing, or harmful purposes;</li>
          <li>
            attempt to gain unauthorised access to the site, hosting account, or
            systems;
          </li>
          <li>introduce malware or interfere with the site&apos;s normal operation;</li>
          <li>impersonate another person or misrepresent an affiliation; or</li>
          <li>
            scrape or redistribute the site in a way that harms its availability or
            rights holders.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="terms-content" title="5. Sample profiles and site content">
        <p>
          Names, programs, skills, and exchanges shown in sample profiles are
          illustrative and are not real SkillSwap users. They contain no contact
          details. Any future community features would need separate safety and
          verification rules before real user profiles are introduced.
        </p>
        <p>
          The SkillSwap name, interface, written content, and source code are part of
          this project. Open-source libraries, icons, and typefaces remain subject to
          their own licences.
        </p>
      </LegalSection>

      <LegalSection
        id="terms-third-party"
        title="6. Availability and third-party services"
      >
        <p>
          The site is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          basis. Hosting, domain, and network services are supplied by third parties,
          and we do not guarantee uninterrupted availability or freedom from errors.
          Links to external sites, if added later, are not endorsements of those sites.
        </p>
      </LegalSection>

      <LegalSection id="terms-liability" title="7. Limitation of liability">
        <p>
          To the fullest extent permitted by applicable law, SkillSwap is not liable for
          indirect, incidental, special, or consequential losses arising from your use
          of this demonstration site. Nothing in these terms excludes or limits rights
          or liabilities that cannot lawfully be excluded or limited.
        </p>
      </LegalSection>

      <LegalSection id="terms-changes" title="8. Changes and contact">
        <p>
          These terms may be updated as the site changes. The &ldquo;last updated&rdquo;
          date above shows the latest revision. An official contact channel will be
          published before accounts, persistent submissions, or live exchanges are
          enabled.
        </p>
        <p>
          For information about how the demonstration handles form entries, read our{" "}
          <Link
            href="/privacy"
            prefetch={false}
            className="font-bold text-brand underline decoration-brand/25 underline-offset-2 hover:decoration-brand"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
