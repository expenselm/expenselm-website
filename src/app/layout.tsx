import type { Metadata } from "next";
import { GoogleAnalytics } from '@next/third-parties/google';
import { Source_Sans_3, Manrope } from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteDetails } from '@/data/siteDetails';
import { getBlogPosts } from '@/lib/contentful';
import { IDropdownItem } from '@/types';

import "./globals.css";

// Pages are rebuilt at most once an hour, so new and edited Contentful posts appear without a deploy.
export const revalidate = 3600;

/** How many of the latest blog posts the Blog menu lists, under "View All Blog Posts". */
const BLOG_MENU_POSTS = 5;

const manrope = Manrope({ subsets: ['latin'] });
const sourceSans = Source_Sans_3({ subsets: ['latin'] });

export const metadata: Metadata = {
  // Makes the og/twitter image paths absolute (they resolved to localhost before).
  metadataBase: new URL(siteDetails.siteUrl),
  title: siteDetails.metadata.title,
  description: siteDetails.metadata.description,
  openGraph: {
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    url: siteDetails.siteUrl,
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 675,
        alt: siteDetails.siteName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    images: ['/images/twitter-image.jpg'],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const blogMenuItems: IDropdownItem[] = (await getBlogPosts())
    .slice(0, BLOG_MENU_POSTS)
    .map(post => ({ text: post.title, url: `/blog/${post.slug}` }));

  return (
    <html lang="en">
      <body
        className={`${manrope.className} ${sourceSans.className} antialiased`}
      >
        {siteDetails.googleAnalyticsId && <GoogleAnalytics gaId={siteDetails.googleAnalyticsId} />}
        <Header blogMenuItems={blogMenuItems} />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
