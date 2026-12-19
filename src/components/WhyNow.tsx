import { Split } from '@/src/components/ui/Split';
import { blue } from '@/src/components/ui/Section';

export const WhyNow = () => (
  <Split
    tone="white"
    eyebrow="For parents"
    title={<>Your child is gifted, learns very fast, thinks very deep. You want to give the right <span className={blue}>exposure</span> to your child.</>}
    video="FOTD083L89k" caption="A parent, in conversation with Tarun"
  />
);
