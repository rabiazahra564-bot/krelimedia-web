import ContactSection from "@/components/ContactSection";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Krelimedia. Drop us a message on WhatsApp or send an email — we respond fast, no fluff.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-hidden pt-24">
      <ContactSection />
    </main>
  );
}