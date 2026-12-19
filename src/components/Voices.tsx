import { Section, H2, Eyebrow, blue } from '@/src/components/ui/Section';
import { VideoCard } from '@/src/components/ui/VideoCard';

/* Captions are the videos' own YouTube titles (DeepThought channel). */
export const Voices = () => (
  <Section tone="cream" id="watch">
    <Eyebrow>Young CXO dialogues</Eyebrow>
    <H2>Children with <span className={blue}>business leaders</span>.</H2>
    <div className="mt-10 sm:mt-14 grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-6">
      <VideoCard id="Yaf15L1-HSM" caption="Young CTO Socratic Dialogue, 2021" />
      <VideoCard id="FmHp2V-ZNA8" caption="Young CMO Dialogue: branding and positioning" />
      <VideoCard id="jFrTLwcum48" caption="CRO dialogue: sales and emotional intelligence" />
    </div>
  </Section>
);
