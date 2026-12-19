import type { Metadata } from "next";
import Link from "next/link";
import SiteNavbar from "../components/SiteNavbar";
import SiteFooter from "../components/SiteFooter";
import styles from "../legal/legal.module.css";
import { CONTACT_EMAIL } from "@/lib/contactEmail";

export const metadata: Metadata = {
  title: "Delete your account — Edveo",
  description:
    "How to delete your Edveo account and personal data, in the Edveo app or by email, and what is deleted or kept.",
};

const LAST_UPDATED = "19 December 2026";
const COMPANY_NAME = "Edveo Technologies Private Limited";
const MAIL_SUBJECT = encodeURIComponent("Delete my Edveo account");

export default function DeleteAccountPage() {
  return (
    <>
      <SiteNavbar />
      <main className={styles.page}>
        <div className={styles.container}>
          <header className={styles.header}>
            <p className={styles.eyebrow}>Your account</p>
            <h1 className={styles.title}>Delete your Edveo account</h1>
            <p className={styles.meta}>Last updated: {LAST_UPDATED}</p>
          </header>

          <div className={styles.body}>
            <p>
              This page explains how to delete your account in the <strong>Edveo</strong> app
              (Android and iOS) and on the Edveo website. The app is made by {COMPANY_NAME}.
            </p>

            <h2>1. Delete in the app</h2>
            <p>
              <strong>Students:</strong> open the app, go to <strong>Account</strong>, tap{" "}
              <strong>Delete account</strong>, then <strong>Request account deletion</strong>.
            </p>
            <p>
              <strong>Teachers and team members:</strong> go to <strong>More</strong>, then{" "}
              <strong>Account &amp; settings</strong>, tap <strong>Delete account</strong>, then{" "}
              <strong>Request account deletion</strong>.
            </p>
            <p>
              Your request goes to your academy (the institute or educator you study or work with),
              which deletes your account and personal details. You can withdraw the request from the
              same screen until it is done.
            </p>
            <p>
              <strong>Academy owners:</strong> your account is the academy itself. Go to{" "}
              <strong>More</strong>, then <strong>Account &amp; settings</strong>, tap{" "}
              <strong>Delete account</strong>, confirm with your password or an SMS code, and tap{" "}
              <strong>Delete my workspace</strong>. We email you the deletion date and a link to
              cancel. After a waiting period of 7 days, the workspace and its data are deleted.
            </p>

            <h2>2. Delete without the app</h2>
            <p>
              Email us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}?subject=${MAIL_SUBJECT}`}>{CONTACT_EMAIL}</a> with
              the subject &quot;Delete my Edveo account&quot;. Send it from the email address on
              your account, and include:
            </p>
            <ul>
              <li>Your name</li>
              <li>The phone number or email address you sign in with</li>
              <li>The name of your academy</li>
            </ul>
            <p>
              We may ask you to confirm the request before we act on it. We will email you when your
              account is deleted.
            </p>

            <h2>3. What is deleted</h2>
            <ul>
              <li>Your profile: name, phone number, email address and profile photo</li>
              <li>Photos and files you uploaded, chat messages and community posts</li>
              <li>Your notification settings and the device token used to send you notifications</li>
              <li>Your sign-in, so you can no longer use the account</li>
            </ul>

            <h2>4. What may be kept</h2>
            <ul>
              <li>
                <strong>Payment and invoice records</strong>, for as long as tax and accounting law
                requires.
              </li>
              <li>
                <strong>Test scores, attendance and progress</strong>, with your name and contact
                details removed, so your academy&apos;s overall reports stay correct.
              </li>
              <li>
                <strong>Records your academy must keep by law</strong> (for example a school&apos;s
                admission or fee register). Your academy controls these; contact them about them.
              </li>
            </ul>

            <h2>5. Questions</h2>
            <p>
              See our <Link href="/privacy-policy">Privacy Policy</Link> for how we handle your
              data, or write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
