import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import JsonLd from "@/app/components/seo/JsonLd";
import { business } from "@/lib/business";
import { caseStudies, stats } from "@/lib/home-data";
import { createPageMetadata } from "@/lib/metadata";
import { localSeoLinks, localSeoPages, type LocalSeoPage } from "@/lib/local-seo-pages";
import { breadcrumbSchema, faqPageSchema, localBusinessSchema, serviceSchema } from "@/lib/schema";

export function getLocalSeoPage(slug: string): LocalSeoPage {
  const page = localSeoPages[slug];
  if (!page) throw new Error(`Unknown local SEO page: ${slug}`);
  return page;
}

export function localSeoMetadata(slug: string): Metadata {
  const page = getLocalSeoPage(slug);
  return createPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${page.slug}`,
    keywords: page.keywords,
    absoluteTitle: true,
  });
}

export default function LocalSeoLandingPage({ slug }: { slug: string }) {
  const page = getLocalSeoPage(slug);
  const path = `/${page.slug}`;
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: page.h1, path },
  ];
  const related = localSeoLinks.filter((l) => l.href !== path);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <JsonLd
        data={[
          localBusinessSchema(page.serviceType),
          serviceSchema({
            name: page.h1,
            description: page.metaDescription,
            serviceType: page.serviceType,
            path,
            areas: page.areas,
            offers: page.services.map((s) => s.title),
          }),
          breadcrumbSchema(breadcrumbs),
          faqPageSchema(page.faqs),
        ]}
      />
      <Header />

      <main>
        {/* Hero */}
        <section className="container mx-auto px-4 sm:px-6 pt-28 pb-12">
          <nav aria-label="Breadcrumb" className="text-sm text-zinc-500 mb-8">
            <Link href="/" className="hover:text-brand-green">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-zinc-300">{page.h1}</span>
          </nav>
          <p className="text-brand-green text-sm uppercase tracking-widest mb-4">{page.eyebrow}</p>
          <h1 className="font-syne text-3xl sm:text-5xl lg:text-6xl font-bold text-[#FF9000] mb-6 max-w-5xl leading-tight">
            {page.h1}
          </h1>
          <p className="text-zinc-400 text-lg max-w-3xl mb-8 leading-relaxed">{page.intro}</p>
          <div className="flex flex-wrap gap-4">
            <Link href={page.primaryCta.href} className="btn-glow">{page.primaryCta.label}</Link>
            <Link href={page.secondaryCta.href} className="btn-outline">{page.secondaryCta.label}</Link>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-2xl mt-12">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
                <p className="font-syne text-2xl sm:text-3xl font-bold text-white">{s.value}+</p>
                <p className="text-zinc-500 text-xs sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
          <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-6">{page.about.heading}</h2>
          {page.about.paragraphs.map((p) => (
            <p key={p.slice(0, 40)} className="text-zinc-400 max-w-4xl leading-relaxed mb-4">{p}</p>
          ))}
        </section>

        {/* Services */}
        <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
          <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-8">
            Services we offer as a {page.primaryKeyword}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {page.services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-brand-green/40 transition-colors"
              >
                <h3 className="font-syne text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{s.description}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
          <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-8">Why businesses choose Bizsun Creative</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {page.reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <h3 className="font-syne text-lg font-bold text-brand-green mb-2">{r.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        {page.process && (
          <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
            <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-8">How we work</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {page.process.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <span className="font-syne text-3xl font-bold text-[#FF9000]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-syne text-lg font-bold text-white mt-3 mb-2">{step.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Work */}
        <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
          <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-8">Selected work</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((p) => (
              <article key={p.title} className="rounded-2xl overflow-hidden border border-white/10">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={p.image}
                    alt={`${p.title} — ${p.category} by Bizsun Creative, Bangalore`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-syne text-lg font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-zinc-500 text-sm">{p.result}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Areas served */}
        <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
          <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-6">Areas we serve in Bangalore</h2>
          <p className="text-zinc-400 max-w-4xl leading-relaxed mb-6">
            From our office on Hosur Main Road near Electronic City, we work with businesses across Bengaluru, including:
          </p>
          <ul className="flex flex-wrap gap-3">
            {page.areas.map((a) => (
              <li key={a} className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300">{a}</li>
            ))}
          </ul>
        </section>

        {/* Office */}
        <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
          <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-6">Visit our office near Electronic City</h2>
          <address className="not-italic text-zinc-400 mb-4 max-w-3xl">{business.addressDisplay}</address>
          <ul className="space-y-2 text-zinc-300 mb-6">
            <li><strong className="text-white">Phone:</strong> <a href={`tel:${business.phone}`} className="text-brand-green">{business.phoneDisplay}</a></li>
            <li><strong className="text-white">Email:</strong> <a href={`mailto:${business.email}`} className="text-brand-green">{business.email}</a></li>
            <li><strong className="text-white">Hours:</strong> {business.openingHoursDisplay}</li>
          </ul>
          <div className="w-full h-[350px] rounded-2xl overflow-hidden border border-white/10 mb-4">
            <iframe
              src={business.mapsEmbedUrl}
              title={`Bizsun Creative office — ${page.primaryKeyword}`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <a href={business.mapsLinkUrl} target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex">Get Directions</a>
        </section>

        {/* FAQ */}
        <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10 max-w-4xl">
          <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-8">Frequently asked questions</h2>
          <div className="divide-y divide-white/10">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="cursor-pointer list-none font-semibold text-white flex justify-between gap-4">
                  <h3 className="text-base">{faq.question}</h3>
                  <span className="text-brand-green group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-zinc-400 mt-4 leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Related pages (internal linking) */}
        <section className="container mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
          <h2 className="font-syne text-xl sm:text-2xl font-bold mb-6">Explore more services in Bangalore</h2>
          <ul className="flex flex-wrap gap-3">
            {related.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:border-brand-green/40 hover:text-brand-green transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/digital-marketing-agency-bangalore" className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:border-brand-green/40 hover:text-brand-green transition-colors">
                Digital Marketing Agency in Bangalore
              </Link>
            </li>
          </ul>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 sm:px-6 py-16 border-t border-white/10 text-center">
          <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-4">{page.ctaHeading}</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Call <a href={`tel:${business.phone}`} className="text-brand-green">{business.phoneDisplay}</a> or send us your requirements — free consultation, no obligation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href={page.primaryCta.href} className="btn-glow">{page.primaryCta.label}</Link>
            <Link href="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
