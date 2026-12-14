import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageIntro } from "@/components/site/PageIntro";
import { EnquiryCTA } from "@/components/site/EnquiryCTA";
import { Button } from "@/components/ui/button";
import { SERVICE_PAGES, getDivision } from "@/lib/service-pages";
import { usePageMeta } from "@/hooks/use-page-meta";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  const { slug } = useParams();
  const page = SERVICE_PAGES.find((p) => p.slug === slug);
  usePageMeta(page?.metaTitle ?? "Page not found", page?.metaDescription ?? "");
  if (!page) return <NotFound />;
  const d = getDivision(page.divisionId);
  const others = SERVICE_PAGES.filter((p) => p.slug !== page.slug);
  return (
    <Layout>
      <PageIntro eyebrow={d.title} title={page.title} image={d.image}>{page.intro}</PageIntro>
      <section className="section-pad">
        <div className="container-wide grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-medium text-primary">What we provide</h2>
            <ul className="mt-6 grid gap-3">
              {page.offer.map((s) => <li key={s} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" />{s}</li>)}
            </ul>
            <p className="mt-6 text-muted-foreground">We work with clients across Kenya from our office at Kenbanco House, Haile Selassie Avenue, Nairobi.</p>
          </div>
          <div>
            <h2 className="text-3xl font-medium text-primary">How we work</h2>
            <ol className="mt-6 grid gap-4">
              {page.process.map((s, i) => <li key={s} className="flex gap-4 border-t border-border pt-4"><span className="font-serif text-accent">0{i + 1}</span>{s}</li>)}
            </ol>
            <Button asChild variant="navy" className="mt-8"><Link to={`/contact?service=${encodeURIComponent(d.title)}`}>Request a quote <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </div>
      </section>
      <section className="section-pad bg-surface">
        <div className="container-wide">
          <h2 className="text-2xl font-medium text-primary">Other services</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {others.map((o) => <Link key={o.slug} to={`/services/${o.slug}`} className="border-t border-border pt-4 hover:text-primary">{o.metaTitle} <ArrowRight className="inline h-4 w-4" /></Link>)}
          </div>
        </div>
      </section>
      <EnquiryCTA />
    </Layout>
  );
};
export default ServiceDetail;
