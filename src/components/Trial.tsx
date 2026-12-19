import { ArrowRight } from 'lucide-react';
import { Section, H2, Eyebrow, gold, btn } from '@/src/components/ui/Section';

/* Interim: enquiries go to WhatsApp until the enquiry form is wired to the PDGMS CRM. */
const WHATSAPP =
  'https://wa.me/917207001400?text=' +
  encodeURIComponent("Hello, I'd like to book a free Sciensation trial dialogue for my child. Grade: ");

export const Trial = () => (
  <Section tone="navy" id="cta">
    <div className="text-center flex flex-col items-center">
      <Eyebrow dark>Free trial</Eyebrow>
      <H2 className="max-w-2xl">One free dialogue. <span className={gold}>See how your child thinks.</span></H2>
      <a href={WHATSAPP} target="_blank" rel="noreferrer" className={`${btn} mt-10`}>
        Book on WhatsApp
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  </Section>
);
