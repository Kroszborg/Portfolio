import { SectionProvider } from '@/components/section-provider';
import Section from '@/components/section';
import Frame from '@/components/frame';
import { Metadata } from 'next';
import Cursor from '@/components/ui/cursor';
import { EnhancedOverlay } from '@/components/EnhancedOverlay';
import ErrorBoundary from '@/components/error-boundary';


export default function Page() {
 return (
  <main
   id="main-content"
   className="h-full touch-none w-full relative overflow-hidden overscroll-none"
   style={{
    WebkitOverflowScrolling: 'auto',
   }}
   aria-label="Abhiman Panwar's Portfolio"
  >
   <ErrorBoundary>
    <SectionProvider>
     <Frame />
     <Section />
     <EnhancedOverlay />
     <Cursor />
    </SectionProvider>
   </ErrorBoundary>
  </main>
 );
}

export const metadata: Metadata = {
 metadataBase: new URL(
  process.env.NEXT_PUBLIC_WEBSITE_DOMAIN || 'https://example.com'
 ),
 title: 'Abhiman Panwar | Portfolio',
 description:
  "Learn about Abhiman Panwar's journey in web development and design, explore his projects where he shares insights and experiences from his work.",
 openGraph: {
  title: 'Abhiman Panwar | Portfolio',
  description:
   "Learn about Abhiman Panwar's journey in web development and design, explore his projects where he shares insights and experiences from his work.",
  images: [
   {
    url: '/thumbnail.png',
    width: 1200,
    height: 630,
    alt: 'Abhiman Panwar Portfolio Thumbnail',
   },
  ],
  locale: 'en_IND',
  type: 'website',
 },
 twitter: {
  card: 'summary_large_image',
  title: 'Abhiman Panwar | Portfolio',
  description:
   "Learn about Abhiman Panwar's journey in web development and design, explore his projects where he shares insights and experiences from his work.",
  images: ['/thumbnail.png'],
 },
};
