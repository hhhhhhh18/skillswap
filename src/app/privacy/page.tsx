import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/layout/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How the SkillSwap demonstration handles the information you enter, what is not collected, and what would change if persistent submissions are enabled.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      summary="A plain-language explanation of what happens to your information on SkillSwap. The short version: this demonstration does not send or store what you type."
      lastUpdated="27 December 2026"
    >
      <LegalSection id="privacy-overview" title="1. Overview">
        <p>
          SkillSwap is a peer-to-peer student skill exchange concept, currently
          published as a static demonstration website. This policy describes how the
          current build handles information. It applies to the SkillSwap site and the
          demonstration submission form on the homepage.
        </p>
        <p>
          If a persistent community version is launched later, this policy will be
          updated before that version collects or stores submissions.
        </p>
      </LegalSection>

      <LegalSection id="privacy-information" title="2. Information you enter">
        <p>
          The demonstration form lets you enter a full name, an optional email address,
          a skill you can teach, a skill you want to learn, and an optional short
          introduction. These values are held in the memory of the current browser tab
          so that validation messages and the confirmation screen can work.
        </p>
        <p>
          When you submit the form, the values are checked in your browser. They are not
          transmitted to SkillSwap or to any third party, are not added to a database,
          and are not written to cookies or browser storage by the application. Closing
          or reloading the tab clears them from the application&apos;s memory.
        </p>
      </LegalSection>

      <LegalSection
        id="privacy-cookies"
        title="3. Cookies, analytics, and hosting logs"
      >
        <p>
          The SkillSwap application itself does not set cookies, use analytics, load
          advertising pixels, or create user accounts. It does not track you across
          sites.
        </p>
        <p>
          Like most websites, the hosting provider that delivers these static files may
          process standard technical logs such as an IP address, browser user agent,
          requested URL, and timestamp for security and reliability. Those logs are
          controlled by the hosting provider&apos;s own policies, not by the SkillSwap
          application.
        </p>
      </LegalSection>

      <LegalSection id="privacy-use" title="4. How information is used">
        <p>
          In this build, the information you enter is used only to validate the form and
          display your confirmation and swap snapshot in the same tab. It is not used
          for marketing, profiling, or automated decision-making, and it is not sold or
          shared.
        </p>
      </LegalSection>

      <LegalSection id="privacy-retention" title="5. Retention and your choices">
        <p>
          Because demonstration submissions are not transmitted or stored, SkillSwap
          retains no submission data for you to request, correct, or delete. You can
          clear the form at any time by reloading the page, and you can avoid entering
          an email address or any other detail you would rather not type.
        </p>
        <p>
          Please do not enter sensitive personal information, passwords, government
          identifiers, or another person&apos;s private details into the demonstration
          form.
        </p>
      </LegalSection>

      <LegalSection id="privacy-security" title="6. Security">
        <p>
          Reasonable care has been taken to keep the site simple and to avoid collecting
          unnecessary personal information. No method of transmission or storage is
          completely secure. A future version that enables persistent submissions would
          require server-side validation, encrypted transport, restricted database
          access, and appropriate retention controls before launch.
        </p>
      </LegalSection>

      <LegalSection id="privacy-changes" title="7. Changes to this policy">
        <p>
          This policy may be updated to reflect changes to the site or applicable legal
          requirements. The &ldquo;last updated&rdquo; date on this page will show when
          a revision was made.
        </p>
      </LegalSection>

      <LegalSection id="privacy-contact" title="8. Contact">
        <p>
          An official SkillSwap contact channel has not been published yet. It will be
          added here before any persistent submissions or accounts are enabled. In the
          meantime, please use the{" "}
          <Link
            href="/#join"
            className="font-bold text-brand underline decoration-brand/25 underline-offset-2 hover:decoration-brand"
          >
            demonstration form
          </Link>{" "}
          only for sample information. See also our{" "}
          <Link
            href="/terms"
            prefetch={false}
            className="font-bold text-brand underline decoration-brand/25 underline-offset-2 hover:decoration-brand"
          >
            Terms of Use
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
