import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service", description: "The terms that apply when you use the MILK & BEAN website and place order requests.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="November 2026"
      sections={[
        { h: "Using this website", p: ["By using this website you agree to these terms. Please use the site lawfully and do not attempt to disrupt it or access areas you are not authorised to use."] },
        { h: "Order requests", p: ["Submitting an order on this website sends us an order request. It is not a confirmed purchase and no payment is taken online. We will contact you to confirm availability, price, delivery and payment."] },
        { h: "Prices and availability", p: ["Prices are shown in US dollars and may change. Products are subject to availability. We may decline or cancel an order request, for example if an item is unavailable."] },
        { h: "Delivery", p: ["Delivery fees and times are confirmed when we contact you. Free delivery applies to eligible orders over the stated amount."] },
        { h: "Intellectual property", p: ["The MILK & BEAN name, logo and original content are owned by us. Photography on this site is used under its respective free-use licences."] },
        { h: "Limitation of liability", p: ["To the extent permitted by law, we are not liable for indirect or consequential losses arising from your use of this website."] },
        { h: "Contact", p: [`Questions about these terms? Email ${site.contact.email}.`] },
      ]}
    />
  );
}
