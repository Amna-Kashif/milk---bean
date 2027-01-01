import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How MILK & BEAN collects, uses and protects your information.", alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="November 2026"
      sections={[
        { h: "What we collect", p: ["When you contact us, subscribe to our newsletter or place an order request, we collect the details you provide: your name, email address, phone number, delivery address and any notes or messages you write."] },
        { h: "How we use it", p: ["We use your information to respond to your messages, to prepare and deliver order requests, and to send the newsletter if you have subscribed. We do not sell your personal information."] },
        { h: "Your cart", p: ["Your shopping cart is stored in your browser (local storage) on your device. It is not sent to us until you submit an order request."] },
        { h: "Payments", p: ["We do not collect payment card details on this website. Payment, where applicable, is arranged directly with you after we confirm your order."] },
        { h: "Storage and security", p: ["Information you submit is stored in a secured database. Access to it is limited to authorised staff."] },
        { h: "Your choices", p: ["You can unsubscribe from the newsletter at any time and ask us to access, correct or delete your information."] },
        { h: "Contact", p: [`Questions about this policy? Email ${site.contact.email}.`] },
      ]}
    />
  );
}
