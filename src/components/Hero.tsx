import React from 'react';
import Link from 'next/link';
import { heroDetails } from '@/data/hero';

const Hero: React.FC = () => {
    return (
        <section
            id="hero"
            className="relative flex items-center justify-center pb-0 pt-32 md:pt-40 px-5"
        >
            <div className="absolute left-0 top-0 bottom-0 -z-10 w-full">
                <div className="absolute inset-0 h-full w-full bg-hero-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]">
                </div>
            </div>

            <div className="absolute left-0 right-0 bottom-0 backdrop-blur-[2px] h-40 bg-gradient-to-b from-transparent via-[rgba(233,238,255,0.5)] to-[rgba(202,208,230,0.5)]">
            </div>

            <div className="text-center">
                <h1 className="text-4xl md:text-6xl md:leading-tight font-bold text-foreground max-w-lg md:max-w-2xl mx-auto">{heroDetails.heading}</h1>
                <p className="mt-4 text-foreground max-w-xl mx-auto">{heroDetails.subheading}</p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href={heroDetails.primaryCta.url} className="text-black bg-primary hover:bg-primary-accent px-8 py-3 rounded-full font-semibold transition-colors">
                        {heroDetails.primaryCta.text}
                    </Link>
                    <Link href={heroDetails.secondaryCta.url} target="_blank" className="text-foreground bg-white border border-gray-300 hover:bg-gray-50 px-8 py-3 rounded-full font-semibold transition-colors">
                        {heroDetails.secondaryCta.text}
                    </Link>
                </div>
                <p className="mt-5">
                    <a href={heroDetails.announcement.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline underline-offset-4 hover:text-gray-600">
                        {heroDetails.announcement.text} →
                    </a>
                </p>
                <div
                    className="relative mt-12 md:mt-16 mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-black shadow-2xl"
                    style={{ aspectRatio: '16 / 9' }}
                >
                    <iframe
                        src="https://www.youtube.com/embed/bTKEHkVSayI"
                        title="ExpenseLM product tour"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                        className="h-full w-full"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
