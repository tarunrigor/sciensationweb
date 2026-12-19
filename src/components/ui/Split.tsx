import { Section, Statement, Eyebrow } from '@/src/components/ui/Section';
import { VideoCard } from '@/src/components/ui/VideoCard';

/* Text left, video right, every time. */
export const Split = ({ eyebrow, title, video, caption, tone = 'cream', children }: {
  eyebrow: string; title: React.ReactNode; video: string; caption: string; tone?: 'cream' | 'navy' | 'white'; children?: React.ReactNode;
}) => (
  <Section tone={tone}>
    <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
      <div>
        <Eyebrow dark={tone === 'navy'}>{eyebrow}</Eyebrow>
        <Statement>{title}</Statement>
        {children}
      </div>
      <VideoCard id={video} caption={caption} />
    </div>
  </Section>
);
