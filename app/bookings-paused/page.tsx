import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Bookings paused · IGNITE! 27",
  description: "Bookings for IGNITE! 27 are on hold.",
  robots: { index: false },
};

export default function BookingsPausedPage() {
  return (
    <Section tone="light">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeader
            eyebrow="Bookings on hold"
            heading="The fire has gone out."
            lede="We're trying to re-ignite."
            as="h1"
          />
        </div>
      </Container>
    </Section>
  );
}
