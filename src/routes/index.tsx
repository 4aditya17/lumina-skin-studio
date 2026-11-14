import { createFileRoute } from "@tanstack/react-router";
import { BookingProvider } from "@/components/lumina/booking-context";
import { BookingSection, MobileBookingBar, MobileBookingSheet } from "@/components/lumina/booking-section";
import { Faq } from "@/components/lumina/faq";
import { Footer } from "@/components/lumina/footer";
import { Header } from "@/components/lumina/header";
import { Hero } from "@/components/lumina/hero";
import { Results } from "@/components/lumina/results";
import { Treatments } from "@/components/lumina/treatments";
import { Trust } from "@/components/lumina/trust";
import { IMAGES } from "@/lib/booking";

const TITLE = "Lumina Skin & Aesthetic Studio — Dr. Kavya Nair, MD, FAAD | SoHo, NY";
const DESCRIPTION =
  "Evidence-based aesthetic dermatology in SoHo, New York. Transparent USD pricing, physician-led treatments and instant online booking with Dr. Kavya Nair.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: IMAGES.doctor },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: IMAGES.doctor },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <BookingProvider>
      <Header />
      <main>
        <Hero />
        <Treatments />
        <Results />
        <Trust />
        <BookingSection />
        <Faq />
      </main>
      <Footer />
      <MobileBookingBar />
      <MobileBookingSheet />
    </BookingProvider>
  );
}
