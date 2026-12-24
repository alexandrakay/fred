import { ogCard, ogSize, ogContentType } from '@/lib/og';

export const alt = 'Student testimonials';
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({ title: 'What students', script: 'say.', kicker: 'Student Testimonials' });
}
