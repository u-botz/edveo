import type { Metadata } from "next";
import Link from "next/link";
import SiteNavbar from "../components/SiteNavbar";
import SiteFooter from "../components/SiteFooter";
import styles from "../legal/legal.module.css";
import { CONTACT_EMAIL } from "@/lib/contactEmail";

export const metadata: Metadata = {
  title: "Privacy Policy — Edveo",
  description:
    "How Edveo Technologies Private Limited collects, uses, and shares personal data in the Edveo app and website, and how you can delete your data or contact us.",
};

const LAST_UPDATED = "28 December 2026";
const COMPANY_NAME = "Edveo Technologies Private Limited";

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteNavbar />
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>Legal</p>
            <h1 className={styles.title}>Privacy Policy</h1>
            <p className={styles.meta}>Last updated: {LAST_UPDATED}</p>
          </header>

          <div className={styles.body}>
            <p>
              {COMPANY_NAME} (&quot;Edveo&quot;, &quot;we&quot;, &quot;us&quot;) runs the Edveo
              platform: the Edveo mobile app for Android and iOS, the Edveo websites, and the
              websites and apps we run for academies (together, the &quot;Services&quot;). This
              policy explains what personal data we collect, why, who we share it with, and the
              choices you have.
            </p>
            <p>
              On Edveo, an <strong>academy</strong> is the school, coaching centre, institute or
              educator you learn or work with. Your academy decides which features it uses and
              controls the records of its own students and staff. We process that data for the
              academy, to provide the Services.
            </p>

            <h2>1. What data we collect</h2>
            <ul>
              <li>
                <strong>Account details</strong> — name, phone number, email address, your academy,
                your role (student, teacher or owner) and an optional profile photo.
              </li>
              <li>
                <strong>Learning activity</strong> — courses you join, lessons watched and how far,
                test answers, scores and time taken per question, practice, attendance in live
                classes, and study plans.
              </li>
              <li>
                <strong>Content you add</strong> — photos and PDFs you upload (for example answer
                sheets, doubts and lessons), chat messages in live classes, and posts and replies in
                community discussions.
              </li>
              <li>
                <strong>Camera and microphone</strong> — used only during a live class, and only
                when you turn them on. Both start off.
              </li>
              <li>
                <strong>Photos and files on your phone</strong> — the app opens only the photos or
                files you choose to upload.
              </li>
              <li>
                <strong>Payment details</strong> — when you buy a course or pay fees, the payment is
                handled by Razorpay (Android and web) or Apple (iPhone). We do not see or store your
                full card or bank details; we receive the order, amount, status and a payment
                reference.
              </li>
              <li>
                <strong>Device data</strong> — a notification token so we can send you notifications,
                and basic technical data in our server logs (such as IP address and app version) to
                keep the Services working and secure.
              </li>
            </ul>
            <p>
              We do not collect your location, contacts or call logs. The app shows no ads and does
              not track you across other apps or websites.
            </p>

            <h2>2. How we use your data</h2>
            <ul>
              <li>To create your account and sign you in, including by a code sent to your phone by SMS or WhatsApp.</li>
              <li>To provide lessons, live classes, tests, practice and community features.</li>
              <li>
                To give your academy reports on your progress, attendance and results, and to
                suggest topics to practise.
              </li>
              <li>To process purchases and show your fees and receipts.</li>
              <li>
                To send notifications, SMS and emails about your account, classes, tests and
                payments. We do not send unrelated marketing without your consent where the law
                requires it.
              </li>
              <li>To keep the Services secure, prevent misuse, and fix problems.</li>
              <li>To meet legal, tax and accounting duties.</li>
            </ul>

            <h2>3. AI features</h2>
            <p>
              Some features use artificial intelligence, if your academy turns them on: help marking
              written answers, making questions, writing study plans and summaries, and an AI tutor.
              For these, the relevant text or images (for example a student&apos;s answer and the
              question) are sent to AI service providers to produce a result. A teacher reviews AI
              marking before it counts.
            </p>

            <h2>4. Who we share data with</h2>
            <p>We do not sell your personal data. We share it only with:</p>
            <ul>
              <li>
                <strong>Your academy</strong> — its teachers and staff see the data needed to teach
                you and run the academy.
              </li>
              <li>
                <strong>Service providers who work for us</strong>, under contract and only to run
                the Services:
                <ul>
                  <li>cloud hosting and file storage (including Amazon Web Services and Cloudflare)</li>
                  <li>video storage and streaming (Cloudflare and Bunny)</li>
                  <li>live classes (LiveKit)</li>
                  <li>push notifications (Google Firebase)</li>
                  <li>SMS and WhatsApp sign-in codes (Message Central and Meta) and bot protection (hCaptcha)</li>
                  <li>email delivery (Amazon SES and Resend)</li>
                  <li>payments (Razorpay and Apple)</li>
                  <li>AI features (Anthropic, Google, OpenAI and Sarvam AI)</li>
                </ul>
              </li>
              <li>
                <strong>Authorities</strong> — when the law requires it, or to protect the rights,
                safety and security of our users, Edveo or others.
              </li>
            </ul>
            <p>
              Some of these providers may store or process data outside India.
            </p>

            <h2>5. How long we keep data</h2>
            <p>
              We keep your data while your account is active and your academy uses Edveo. When your
              account or academy is deleted, we delete or anonymise your personal data, except
              records we must keep by law (for example payment and tax records), which we keep for
              the period the law requires.
            </p>

            <h2>6. Security</h2>
            <p>
              Data is encrypted in transit (HTTPS). Access is limited to people who need it, and
              each academy&apos;s data is kept separate from other academies. Lesson videos are
              protected with watermarks and screen-recording blocks. No system is perfectly secure,
              but we work to protect your data and will tell you and the authorities about a breach
              as the law requires.
            </p>

            <h2>7. Children and students</h2>
            <p>
              The Edveo app is meant for people aged 13 and over. A student under 18 may use the
              Services only with the consent of a parent or guardian, usually given through the
              school or academy that enrols them. We do not knowingly collect data from children
              under 13 without such consent. If you believe a child is using Edveo without consent,
              contact us and we will delete the data.
            </p>

            <h2>8. Your rights and choices</h2>
            <ul>
              <li>See and correct your profile in the app or on the website.</li>
              <li>Turn notifications, camera and microphone on or off at any time.</li>
              <li>Ask us for a copy of your data, or to correct it.</li>
              <li>
                Delete your account in the app (Account → Delete account) or by email. See{" "}
                <Link href="/delete-account">Delete your account</Link> for the steps and what is
                kept.
              </li>
              <li>Withdraw consent you have given, which stops future use based on it.</li>
            </ul>
            <p>
              Because your academy controls its records, some requests may be passed to your academy
              to complete.
            </p>

            <h2>9. Changes to this policy</h2>
            <p>
              We may update this policy. We will post the new version here and change the
              &quot;Last updated&quot; date. For important changes, we will also tell you in the app
              or by email.
            </p>

            <h2>10. Contact and Grievance Officer</h2>
            <p>
              For questions about this policy, to use your rights, or to raise a complaint, contact
              our Grievance Officer. We will acknowledge your complaint and work to resolve it within
              the time set by Indian law.
            </p>
            <address className={styles.address}>
              <strong>Grievance Officer, {COMPANY_NAME}</strong>
              <br />
              Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </address>
            <p>
              For general product support, see our <Link href="/contact">Contact</Link> page.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
