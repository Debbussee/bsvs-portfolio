import React from "react";
import Link from "next/link";
import BlueprintShell from "../../components/BlueprintShell";

export default function TermsOfUsePage() {
  return (
    <BlueprintShell
      drawingNumber="BSVS-002B"
      sheetTitle="Terms of Use — The Zero Mandate"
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

          <h1 className="type-hero">Terms of Use</h1>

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
          </div>

          <p className="type-body">
            Welcome to thezeromandate.com (the “Site”). These Terms of Use
            (“Terms”) govern your access to and use of the Site offered by Be
            Still Visual Studio LLC (“we,” “us,” or “our”). By accessing,
            browsing, or interacting with the Site, you accept and agree to be
            bound by these Terms and our Privacy Policy. If you do not agree,
            you must immediately cease accessing the Site.
          </p>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">1. AI-Assisted Content Disclaimer</h2>
            <p className="type-body">
              The Site may display images, video, or other creative content
              produced with the assistance of generative artificial
              intelligence. Such content is provided for informational and
              illustrative purposes only and may contain inaccuracies or
              artifacts. The Site and all content on it are provided on an
              “AS-IS” and “AS-AVAILABLE” basis, without warranties of any kind.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">2. Limitation of Liability</h2>
            <p className="type-body">
              To the fullest extent permitted by applicable law, in no event
              shall Be Still Visual Studio LLC or its members, officers,
              employees, agents, or licensors be liable for any indirect,
              incidental, special, consequential, punitive, or exemplary
              damages. Our total aggregate liability for any and all claims
              arising out of or relating to these Terms or the Site shall not
              exceed one hundred U.S. dollars (US$100).
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">3. Acceptable Use</h2>
            <p className="type-body">
              The Site is provided for viewing only. You agree to access it
              solely for lawful purposes and in accordance with these Terms.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">4. Intellectual Property and Ownership</h2>
            <p className="type-body">
              You may use the Site strictly for your personal viewing, or for
              legitimate professional or commercial inquiries in connection with
              engaging Be Still Visual Studio LLC or the Zero Mandate Engine.
              You must not reproduce, distribute, modify, create derivative
              works of, publicly display, republish, download, store, transmit,
              or scrape any of the material on our Site without express prior
              written consent.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">5. Prohibited Uses</h2>
            <p className="type-body">
              You are strictly prohibited from systematically retrieving content
              from the Site to create a database or directory without written
              permission, engaging in unauthorized framing or linking, or
              attempting to bypass or interfere with security measures or
              operations of the Site.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">6. Indemnification</h2>
            <p className="type-body">
              You agree to defend, indemnify, and hold harmless Be Still Visual
              Studio LLC, its affiliates, licensors, and service providers from
              and against any claims, liabilities, damages, losses, costs, or
              expenses arising out of your violation of these Terms or misuse of
              the Site.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">7. Governing Law and Jurisdiction</h2>
            <p className="type-body">
              All matters relating to the Site and these Terms shall be governed
              by the internal laws of the State of Texas, United States. Any
              legal proceeding arising out of these Terms or the Site shall be
              instituted exclusively in the federal or state courts located in
              the County of Denton, Texas.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">8. Changes to the Terms of Use</h2>
            <p className="type-body">
              We may revise these Terms from time to time in our sole
              discretion. All changes are effective immediately when posted.
            </p>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">9. Additional Terms</h2>
            <ul className="list-disc pl-6 space-y-2 type-body">
              <li>
                <strong className="text-[var(--ink-white)]">Age Requirement:</strong>{" "}
                The Site is intended for users at least 18 years of age.
              </li>
              <li>
                <strong className="text-[var(--ink-white)]">
                  Termination / Right to Refuse Service:
                </strong>{" "}
                We may suspend, restrict, or terminate access to the Site at any
                time, with or without notice.
              </li>
              <li>
                <strong className="text-[var(--ink-white)]">Severability:</strong>{" "}
                If any provision is held invalid, remaining provisions remain in
                full force.
              </li>
              <li>
                <strong className="text-[var(--ink-white)]">Entire Agreement:</strong>{" "}
                These Terms and our Privacy Policy constitute the entire
                agreement between you and Be Still Visual Studio LLC regarding
                the Site.
              </li>
              <li>
                <strong className="text-[var(--ink-white)]">Force Majeure:</strong>{" "}
                We are not liable for any failure or delay resulting from causes
                beyond our reasonable control.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-4 rule-t">
            <h2 className="type-h2">10. Contact Information</h2>
            <p className="type-body">
              To submit questions, comments, or formal notifications regarding
              these Terms, contact us at:{" "}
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
