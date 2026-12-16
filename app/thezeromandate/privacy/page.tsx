import React from "react";
import Link from "next/link";
import BlueprintShell from "../../components/BlueprintShell";

export default function PrivacyPolicyPage() {
  return (
    <BlueprintShell
      drawingNumber="BSVS-002A"
      sheetTitle="Privacy Policy — The Zero Mandate"
      activePath="/thezeromandate"
    >
      <section className="px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="max-w-3xl space-y-6">
          <Link
            href="/thezeromandate"
            className="inline-block font-mono-bp type-small font-bold text-[var(--ink-white)] underline underline-offset-4 hover:text-white"
          >
            ← Return to Developer Hub (BSVS-002)
          </Link>

          <h1 className="type-hero">Privacy Policy</h1>

          <div className="p-5 rule-double rounded-sm bg-[#0D1E45] font-mono-bp type-small space-y-1.5 text-[var(--ink-secondary)]">
            <div>
              EFFECTIVE DATE: <strong className="text-[var(--ink-white)]">June 14, 2026</strong>
            </div>
            <div>
              APPLICABLE SITE: <strong className="text-[var(--ink-white)]">thezeromandate.com</strong>
            </div>
            <div>
              GOVERNING ENTITY:{" "}
              <strong className="text-[var(--ink-white)]">
                Be Still Visual Studio LLC, a Texas limited liability company
              </strong>
            </div>
            <div>
              REGISTERED ADDRESS: <strong className="text-[var(--ink-white)]">Denton County, TX</strong>
            </div>
          </div>

          <p className="type-body">
            This Privacy Policy describes how Be Still Visual Studio LLC (“we,”
            “us,” or “our”) handles personal information in connection with
            thezeromandate.com (the “Site”). The Site is a purely informational,
            view-only website. We are committed to protecting your privacy. By
            accessing or using our Site, you agree to the terms of this Privacy
            Policy. If you do not agree with the practices described herein,
            please discontinue use of our Site immediately.
          </p>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">1. Information We Collect</h2>
            <p className="type-body">
              The Site is view-only. It does not provide accounts, registration,
              logins, contact forms, comment fields, prompt boxes, or any
              feature that allows you to submit, create, write, or transmit
              information about yourself. Accordingly, we do not collect
              personal information from you through the Site.
            </p>
            <p className="type-body">
              <strong className="text-[var(--ink-white)]">
                Information You Send Us Directly (off-Site):
              </strong>{" "}
              If you choose to email us at{" "}
              <a
                href="mailto:mkd@bestillvisualstudio.com"
                className="text-[var(--ink-white)] underline underline-offset-4"
              >
                mkd@bestillvisualstudio.com
              </a>
              , we will receive whatever you include in that message (such as
              your name and email address). This is the only circumstance in
              which we hold personal information, and it comes from your own
              outbound email, not from the Site.
            </p>
            <p className="type-body">
              <strong className="text-[var(--ink-white)]">
                Automatic Technical Data (host-level):
              </strong>{" "}
              As with most websites, our hosting provider may automatically
              record standard technical information when the Site is accessed —
              such as IP address, browser type, and date/time of access — for
              security and to keep the Site operating. We do not use analytics
              tools, and we do not use this data to identify individual
              visitors.
            </p>
            <p className="type-body">
              <strong className="text-[var(--ink-white)]">Cookies:</strong> The
              Site does not use cookies or other tracking technologies.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">2. How We Use Your Information</h2>
            <p className="type-body">
              Because we collect no information through the Site, our use of
              personal information is limited to: (a) responding to email you
              send us directly; (b) maintaining the security and operation of
              the Site using host-level technical data; and (c) complying with
              applicable legal obligations.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">3. Disclosure and Sharing of Your Data</h2>
            <p className="type-body">
              We do not sell, rent, trade, lease, or monetize your personal
              information. We share information only in these limited
              circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 type-body">
              <li>
                <strong className="text-[var(--ink-white)]">Service Providers:</strong>{" "}
                We may share minimal technical data with our cloud/hosting
                provider, who operates on our behalf to keep the Site running
                and is contractually prohibited from using it for any
                independent purpose.
              </li>
              <li>
                <strong className="text-[var(--ink-white)]">
                  Legal Obligations and Protection:
                </strong>{" "}
                We may disclose information if required by law, subpoena, or
                court order, or where reasonably necessary to comply with legal
                process, protect our rights, defend against claims, or protect
                the safety of our operations or the public.
              </li>
              <li>
                <strong className="text-[var(--ink-white)]">Business Transfers:</strong>{" "}
                In a reorganization, merger, acquisition, or asset sale, any
                information we hold may be transferred to a successor entity,
                subject to the protections of this policy.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">4. Data Security and Retention</h2>
            <p className="type-body">
              We implement standard administrative, physical, and electronic
              security measures designed to protect personal data from
              unauthorized access, loss, alteration, or disclosure. No method of
              internet transmission or electronic storage is 100% secure, and we
              cannot guarantee absolute security. We retain email correspondence
              you send us for no longer than 24 months after the matter to which
              it relates is resolved, after which it is deleted unless a longer
              period is required by law.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">5. Governing Law and Geographic Scope</h2>
            <p className="type-body">
              Our operations are governed by the laws of the State of Texas,
              United States. The Site is operated from and directed to users
              within the United States; we do not target or actively solicit
              users outside the United States.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">6. Your California Privacy Rights</h2>
            <p className="type-body">
              We do not collect personal information through the Site, do not
              maintain user profiles or marketing databases, and do not sell or
              share personal information. If you are a California resident, you
              may request to know what personal information we hold about you
              (limited to any email you have sent us) and request its deletion.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">7. Children’s Privacy</h2>
            <p className="type-body">
              The Site is intended for users at least 18 years of age and is not
              directed to children. We do not knowingly collect personal
              information from children under 13.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">8. Changes to This Privacy Policy</h2>
            <p className="type-body">
              We may update this Privacy Policy from time to time. When we do,
              we will revise the “Effective Date” above. Your continued use of
              the Site after an update constitutes acceptance of the revised
              policy.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">9. Contact Information</h2>
            <p className="type-body">
              The Site is operated by Be Still Visual Studio LLC, which also
              operates bestillvisualstudio.com. Contact us at:{" "}
              <a
                href="mailto:mkd@bestillvisualstudio.com"
                className="text-[var(--ink-white)] underline underline-offset-4"
              >
                mkd@bestillvisualstudio.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </BlueprintShell>
  );
}
